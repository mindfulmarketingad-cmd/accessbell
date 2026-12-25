// Stripe billing through a Payment Link.
//
// Flow: a signed-in owner clicks "Start free trial" and is sent to the
// Payment Link with client_reference_id = their account id. Stripe then calls
// /api/stripe-webhook, and we link the subscription to that account. The
// number of domains the account may monitor equals the subscription quantity.
import crypto from 'node:crypto';
import { config, ACTIVE_STATUSES, ADMIN_DOMAIN_QUOTA, SUBSCRIBER_MIN_DOMAINS } from './config.js';
import { one } from './db.js';
import { AppError } from './errors.js';
import { requireRole, isAdminUser, ensureUserSetup } from './accounts.js';
import { auth } from './auth-client.js';
import { handleOneTimePayment } from './one-time.js';
import { sendWelcomeSubscriberEmail } from './email-sequences.js';

const UNDEFINED_COLUMN = '42703';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ---------- Stripe API ----------

function formEncode(obj, prefix = '') {
  const parts = [];
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v && typeof v === 'object') parts.push(formEncode(v, key));
    else if (v !== undefined && v !== null) parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(v)}`);
  }
  return parts.filter(Boolean).join('&');
}

export async function stripe(method, path, body) {
  const key = config().stripeSecretKey;
  if (!key) throw new AppError(503, 'Billing is not configured yet. Please contact support.', 'billing_not_configured');
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body ? formEncode(body) : undefined,
    signal: AbortSignal.timeout(10_000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(`Stripe ${method} ${path} failed: ${res.status} ${data?.error?.code || ''}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// ---------- Customer-facing links ----------

/** Payment Link URL that ties the checkout to this account. `plan` is 'monthly' or 'annual'. */
export function checkoutUrl(ctx, plan = 'monthly') {
  requireRole(ctx, 'owner');
  const url = new URL(plan === 'annual' ? config().stripePaymentLinkAnnual : config().stripePaymentLink);
  url.searchParams.set('client_reference_id', ctx.account.id);
  if (ctx.user.email) url.searchParams.set('prefilled_email', ctx.user.email);
  return url.toString();
}

/** Stripe Customer Portal session for managing card, domains (quantity) and cancellation. */
export async function portalUrl(ctx, returnUrl) {
  requireRole(ctx, 'owner');
  if (!ctx.account.stripe_customer_id) throw new AppError(400, 'There is no subscription to manage yet.', 'no_customer');
  const session = await stripe('POST', '/billing_portal/sessions', {
    customer: ctx.account.stripe_customer_id,
    return_url: returnUrl,
  });
  return session.url;
}

// ---------- Webhook ----------

/**
 * Verify the Stripe-Signature header (HMAC-SHA256 over "timestamp.body").
 * Returns true only for a valid signature within the tolerance window.
 */
export function verifyStripeSignature(rawBody, header, secret, { toleranceSec = 300, now = Date.now() } = {}) {
  if (!header || !secret) return false;
  const parts = Object.create(null);
  const v1 = [];
  for (const item of header.split(',')) {
    const [k, v] = item.split('=');
    if (k === 'v1' && v) v1.push(v);
    else if (k && v) parts[k] = v;
  }
  const t = Number(parts.t);
  if (!Number.isFinite(t) || !v1.length) return false;
  if (Math.abs(now / 1000 - t) > toleranceSec) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${t}.${rawBody}`, 'utf8').digest();
  return v1.some((sig) => {
    const given = Buffer.from(sig, 'hex');
    return given.length === expected.length && crypto.timingSafeEqual(given, expected);
  });
}

const toDate = (sec) => (sec ? new Date(sec * 1000).toISOString() : null);

/** Write a Stripe subscription's current state onto an account. */
export async function applySubscription(accountId, sub) {
  const items = sub.items?.data || [];
  const quantity = items.reduce((n, i) => n + (Number(i.quantity) || 0), 0) || Number(sub.quantity) || 1;
  const periodEnd = sub.current_period_end || items[0]?.current_period_end || null;
  const customer = typeof sub.customer === 'string' ? sub.customer : sub.customer?.id;
  const row = await one(
    `update app.accounts
        set stripe_customer_id = $2,
            stripe_subscription_id = $3,
            subscription_status = $4,
            domain_quota = $5,
            trial_ends_at = $6,
            current_period_end = $7
      where id = $1
      returning id, subscription_status, domain_quota`,
    [accountId, customer, sub.id, sub.status, quantity, toDate(sub.trial_end), toDate(periodEnd)],
  );
  const interval = items[0]?.price?.recurring?.interval || items[0]?.plan?.interval;
  if (interval === 'month' || interval === 'year') {
    try {
      await one('update app.accounts set billing_interval = $2 where id = $1', [accountId, interval]);
    } catch (err) {
      // Migration 0007 not run yet: the subscription itself is already saved.
      if (err.code !== UNDEFINED_COLUMN) throw err;
    }
  }
  return row;
}

async function accountForCheckout(session) {
  const ref = session.client_reference_id;
  if (ref && UUID.test(ref)) {
    const row = await one('select id from app.accounts where id = $1', [ref]);
    if (row) return row.id;
  }
  // No email-based matching here: sign-up does not prove email ownership, so
  // linking by email could hand a subscription to whoever registered that
  // address first. Unmatched buyers are invited (new email) or claim their
  // subscription on a verified email-link sign-in (claimSubscriptionForUser).
  return null;
}

// ---------- AccessBell products ----------

const PRODUCT_CACHE_MS = 10 * 60 * 1000;
let productCache = null;

/**
 * Stripe product ids sold by AccessBell's Pro Payment Links (monthly and
 * annual), read from Stripe with the app's own key. The Stripe account also
 * sells other businesses' products; only these grant AccessBell access.
 * Throws when Stripe cannot be read, so callers fail closed.
 */
export async function accessBellProductIds({ stripeApi = stripe, now = Date.now() } = {}) {
  if (productCache && now - productCache.at < PRODUCT_CACHE_MS) return productCache.ids;
  const c = config();
  const wanted = new Set([c.stripePaymentLink, c.stripePaymentLinkAnnual].filter(Boolean));
  const links = [];
  let after = '';
  for (let page = 0; page < 5; page++) {
    const res = await stripeApi('GET', `/payment_links?limit=100${after ? `&starting_after=${encodeURIComponent(after)}` : ''}`);
    for (const l of res?.data || []) if (wanted.has(l.url)) links.push(l.id);
    if (!res?.has_more || !res.data?.length) break;
    after = res.data[res.data.length - 1].id;
  }
  const ids = new Set();
  for (const id of links) {
    const items = await stripeApi('GET', `/payment_links/${encodeURIComponent(id)}/line_items?limit=20`);
    for (const it of items?.data || []) {
      const product = typeof it.price?.product === 'string' ? it.price.product : it.price?.product?.id;
      if (product) ids.add(product);
    }
  }
  if (!ids.size) throw new Error('AccessBell Payment Link products not found in Stripe');
  productCache = { at: now, ids };
  return ids;
}

/** True when every item on the subscription is an AccessBell Pro product. */
export function subscriptionMatchesProducts(sub, productIds) {
  const items = sub?.items?.data || [];
  if (!items.length) return false;
  return items.every((i) => {
    const p = i.price?.product ?? i.plan?.product;
    return productIds.has(typeof p === 'string' ? p : p?.id);
  });
}

export async function isAccessBellSubscription(sub, opts) {
  return subscriptionMatchesProducts(sub, await accessBellProductIds(opts));
}

/** Email the welcome to the checkout email (or the account owner). Never throws. */
export async function welcomeOnce(accountId, session, sendWelcome = sendWelcomeSubscriberEmail) {
  try {
    let to = session?.customer_details?.email || session?.customer_email || '';
    if (!to) {
      const row = await one(
        `select p.email from app.account_members m join app.profiles p on p.user_id = m.user_id
          where m.account_id = $1 and m.role = 'owner' order by m.created_at asc limit 1`,
        [accountId],
      );
      to = row?.email || '';
    }
    if (!to) return { ok: false, reason: 'no-email' };
    const res = await sendWelcome({ to: String(to).trim().toLowerCase(), key: accountId });
    if (!res?.ok) console.error('welcome email not sent', accountId, res?.reason);
    return res;
  } catch (err) {
    // The subscription is already saved; a failed welcome must not fail the webhook.
    console.error('welcome email failed', accountId, err && err.message);
    return { ok: false, reason: 'error' };
  }
}

const EXISTS = new Set(['email_exists', 'user_already_exists']);

/** Invite a buyer who has no login yet and return their new account id, or null. */
export async function accountFromInvite(email, { invite = (e, r) => auth.invite(e, r) } = {}) {
  const to = String(email || '').trim().toLowerCase();
  if (!to || !config().supabaseServiceKey) return null;
  try {
    const user = await invite(to, `${config().appUrl}/app/auth/callback`);
    const u = user?.user || user;
    if (!u?.id) return null;
    await ensureUserSetup({ id: u.id, email: u.email || to });
    const row = await one(`select account_id from app.account_members where user_id = $1 and role = 'owner' order by created_at asc limit 1`, [u.id]);
    return row?.account_id || null;
  } catch (err) {
    // Already has a login but never opened the dashboard: their subscription
    // is linked on their next sign-in (claimSubscriptionForUser).
    if (!EXISTS.has(err?.code)) console.error('checkout invite failed', err?.code || err?.message);
    return null;
  }
}

/**
 * Link a Stripe subscription found by the owner's email to their account, for
 * buyers whose checkout could not be matched to an account at payment time.
 * Call ONLY after the email is proven (email-link sign-in: recovery, invite,
 * magic link, signup confirmation); see emailVerifiedSession. Only AccessBell
 * Pro products are linked. Does nothing when already linked. Never throws.
 */
export async function claimSubscriptionForUser(user, { stripeApi = stripe } = {}) {
  try {
    const email = String(user?.email || '').trim().toLowerCase();
    if (!email || !config().stripeSecretKey) return 'skipped';
    const acct = await one(
      `select a.id, a.stripe_subscription_id from app.account_members m join app.accounts a on a.id = m.account_id
        where m.user_id = $1 and m.role = 'owner' order by m.created_at asc limit 1`,
      [user.id],
    );
    if (!acct || acct.stripe_subscription_id) return 'not-needed';
    const customers = await stripeApi('GET', `/customers?email=${encodeURIComponent(email)}&limit=10`);
    for (const c of customers?.data || []) {
      const subs = await stripeApi('GET', `/subscriptions?customer=${encodeURIComponent(c.id)}&status=all&limit=10`);
      const productIds = await accessBellProductIds({ stripeApi });
      const sub = (subs?.data || []).find((s) => ACTIVE_STATUSES.has(s.status) && subscriptionMatchesProducts(s, productIds));
      if (!sub) continue;
      const taken = await one('select id from app.accounts where stripe_subscription_id = $1 and id <> $2', [sub.id, acct.id]);
      if (taken) return 'already-linked-elsewhere';
      await applySubscription(acct.id, sub);
      await welcomeOnce(acct.id, { customer_email: email });
      return 'linked';
    }
    return 'none-found';
  } catch (err) {
    console.error('subscription claim failed', err?.message);
    return 'error';
  }
}

const VERIFIED_AMR = new Set(['otp', 'magiclink', 'recovery', 'invite', 'email/signup', 'email_change']);

/**
 * True when a Supabase access token came from an email link (the person
 * proved they control the address), read from the token's amr claim. The
 * token must already be validated (auth.getUser) by the caller.
 */
export function emailVerifiedSession(accessToken) {
  try {
    const payload = JSON.parse(Buffer.from(String(accessToken).split('.')[1], 'base64url').toString('utf8'));
    return (payload.amr || []).some((a) => VERIFIED_AMR.has(a?.method));
  } catch {
    return false;
  }
}

async function markOfferClaim(session) {
  try {
    const { markAuditProOfferClaimed } = await import('./audit-pro-offer.js');
    await markAuditProOfferClaimed(session);
  } catch (err) {
    console.error('audit pro offer claim mark failed', err?.message);
  }
}

async function accountForSubscription(sub) {
  const row = await one(
    'select id from app.accounts where stripe_subscription_id = $1 limit 1',
    [sub.id],
  );
  return row?.id || null;
}

/**
 * Handle one verified Stripe event. Always re-reads the subscription from
 * Stripe, so events arriving out of order cannot leave stale state behind.
 * Returns a short description for logging.
 */
export async function handleStripeEvent(
  event,
  {
    fetchSubscription = (id) => stripe('GET', `/subscriptions/${encodeURIComponent(id)}`),
    sendWelcome = sendWelcomeSubscriberEmail,
    isAccessBell = (sub) => isAccessBellSubscription(sub),
  } = {},
) {
  const seen = await one('select 1 from app.stripe_events where id = $1', [event.id]);
  if (seen) return 'duplicate';
  const result = await processStripeEvent(event, fetchSubscription, sendWelcome, isAccessBell);
  // Recorded only after success, so a failed attempt is retried by Stripe.
  // Processing is idempotent, so a rare concurrent duplicate is harmless.
  await one('insert into app.stripe_events (id, type) values ($1, $2) on conflict do nothing', [event.id, event.type]);
  return result;
}

async function processStripeEvent(event, fetchSubscription, sendWelcome, isAccessBell) {
  const obj = event.data?.object || {};

  // One-time purchases (Page Report, Domain Audit) never touch subscription
  // state: they are matched to a purchase row by client_reference_id token.
  if (event.type === 'checkout.session.completed' && obj.mode === 'payment') {
    return handleOneTimePayment(obj);
  }

  if (event.type === 'checkout.session.completed') {
    if (obj.mode !== 'subscription' || !obj.subscription) return 'ignored: not a subscription checkout';
    const subId = typeof obj.subscription === 'string' ? obj.subscription : obj.subscription.id;
    const subscription = await fetchSubscription(subId);
    // Same Stripe account sells other products: only AccessBell Pro counts.
    if (!(await isAccessBell(subscription))) return 'ignored: not an AccessBell subscription';
    let accountId = await accountForCheckout(obj);
    // Paid through the Payment Link without an AccessBell login: create one
    // with Supabase's invite (the buyer gets a set-password email).
    if (!accountId) accountId = await accountFromInvite(obj.customer_details?.email || obj.customer_email);
    if (!accountId) {
      await markOfferClaim(obj);
      return 'unmatched checkout';
    }
    // First subscription on this account? Checked before linking, so a retried
    // event (or a later resubscribe) never sends the welcome a second time.
    const prior = await one('select stripe_subscription_id from app.accounts where id = $1', [accountId]);
    await applySubscription(accountId, subscription);
    if (!prior?.stripe_subscription_id) await welcomeOnce(accountId, obj, sendWelcome);
    await markOfferClaim(obj);
    return 'linked';
  }

  if (event.type.startsWith('customer.subscription.')) {
    const accountId = await accountForSubscription(obj);
    if (!accountId) return 'unmatched subscription';
    let sub = obj;
    try {
      sub = await fetchSubscription(obj.id);
    } catch (err) {
      if (err.status !== 404) throw err;
    }
    if (!(await isAccessBell(sub))) return 'ignored: not an AccessBell subscription';
    await applySubscription(accountId, sub);
    return 'updated';
  }

  return 'ignored';
}

/** Domains used vs. allowed, for the dashboard. Admins (ADMIN_EMAILS) see a
 *  quota without ever needing a real subscription. */
export async function billingSummary(ctx) {
  const row = await one('select count(*)::int as used from app.domains where account_id = $1', [ctx.account.id]);
  const admin = isAdminUser(ctx.user);
  const alreadyActive = ACTIVE_STATUSES.has(ctx.account.subscription_status);
  return {
    status: admin && !alreadyActive ? 'active' : ctx.account.subscription_status,
    domainQuota: admin ? Math.max(ctx.account.domain_quota, ADMIN_DOMAIN_QUOTA) : Math.max(ctx.account.domain_quota, ctx.subscriber ? SUBSCRIBER_MIN_DOMAINS : 0),
    domainsUsed: row.used,
    trialEndsAt: ctx.account.trial_ends_at,
    currentPeriodEnd: ctx.account.current_period_end,
    interval: ctx.account.billing_interval === 'year' ? 'year' : 'month',
    hasCustomer: Boolean(ctx.account.stripe_customer_id),
  };
}

