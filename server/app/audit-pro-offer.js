// $79 Domain Audit -> first month of AccessBell Pro included.
//
// Paid Domain Audit buyers can start a Stripe Checkout subscription for Pro
// ($29/mo) with a 30-day trial. Eligibility is the paid audit token: unpaid,
// refunded, page-report, already-claimed, and already-subscribed buyers are
// refused. The standard 3-day Payment Link checkout is unchanged.
import { config, ACTIVE_STATUSES } from './config.js';
import { one, query } from './db.js';
import { validToken } from './one-time.js';
import { stripe, accessBellProductIds, subscriptionMatchesProducts } from './billing.js';

export const AUDIT_PRO_OFFER = 'audit_pro_month';
export const AUDIT_PRO_TRIAL_DAYS = 30;
const UNDEFINED_COLUMN = '42703';
const UNDEFINED_TABLE = '42P01';

const PRICE_CACHE_MS = 10 * 60 * 1000;
let priceCache = null;

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

/** Public offer state for the report page. Never includes the buyer email. */
export function offerState({ purchase, subscribed = false } = {}) {
  if (!purchase || purchase.product !== 'domain_audit' || purchase.status !== 'paid') {
    return { eligible: false, claimed: false, subscribed: false, reason: 'not-audit' };
  }
  if (purchase.pro_offer_claimed_at) {
    return { eligible: false, claimed: true, subscribed: Boolean(subscribed), reason: 'claimed' };
  }
  if (subscribed) {
    return { eligible: false, claimed: false, subscribed: true, reason: 'subscribed' };
  }
  if (purchase.delivery !== 'ready') {
    return { eligible: false, claimed: false, subscribed: false, reason: 'not-ready' };
  }
  return { eligible: true, claimed: false, subscribed: false, reason: null };
}

/**
 * Claim rules, independent of I/O so tests can pin them down.
 * `purchase` is the one-time row; `subscribed` is whether that email already
 * has an active or trialing AccessBell Pro subscription.
 */
export function claimEligibility({ purchase, subscribed = false } = {}) {
  if (!purchase) return { ok: false, status: 404, error: 'Report not found.', reason: 'not-found' };
  if (purchase.product !== 'domain_audit') {
    return { ok: false, status: 400, error: 'This offer is only for a paid Domain Audit.', reason: 'not-audit' };
  }
  if (purchase.status !== 'paid') {
    return { ok: false, status: 400, error: 'This Domain Audit has not been paid for.', reason: 'unpaid' };
  }
  if (purchase.delivery !== 'ready') {
    return { ok: false, status: 409, error: 'This Domain Audit is not ready yet.', reason: 'not-ready' };
  }
  if (purchase.pro_offer_claimed_at) {
    return { ok: false, status: 409, error: 'This first-month offer has already been claimed.', reason: 'claimed' };
  }
  if (subscribed) {
    return { ok: false, status: 409, error: 'This email already has AccessBell Pro.', reason: 'subscribed' };
  }
  return { ok: true, status: 200, reason: null };
}

/** Stripe Checkout Session fields for the 30-day included month. */
export function auditProCheckoutParams({ purchase, priceId, accountId = '', appUrl = config().appUrl }) {
  const token = purchase.token;
  const hostname = purchase.hostname || '';
  const reportUrl = `${appUrl}/report?token=${token}`;
  const params = {
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${reportUrl}&claimed=1`,
    cancel_url: reportUrl,
    // Existing owners keep the usual account-id match. New buyers carry the
    // audit token; the webhook then invites them by the checkout email.
    client_reference_id: accountId || token,
    payment_method_collection: 'always',
    subscription_data: {
      trial_period_days: AUDIT_PRO_TRIAL_DAYS,
      metadata: {
        offer: AUDIT_PRO_OFFER,
        audit_token: token,
        hostname,
      },
    },
    metadata: {
      offer: AUDIT_PRO_OFFER,
      audit_token: token,
      hostname,
    },
  };
  const email = normalizeEmail(purchase.email);
  if (email) params.customer_email = email;
  return params;
}

export function claimUrl(token, appUrl = config().appUrl) {
  return `${appUrl}/api/audit-pro-claim?token=${encodeURIComponent(token)}`;
}

/**
 * Monthly Pro price id. Prefer STRIPE_PRICE_PRO_MONTHLY; otherwise read the
 * monthly Payment Link so a new env var is not required.
 */
export async function monthlyProPriceId({ stripeApi = stripe, now = Date.now() } = {}) {
  const fromEnv = String(process.env.STRIPE_PRICE_PRO_MONTHLY || '').trim();
  if (fromEnv) return fromEnv;
  if (priceCache && now - priceCache.at < PRICE_CACHE_MS) return priceCache.id;
  const wanted = config().stripePaymentLink;
  let after = '';
  let linkId = '';
  for (let page = 0; page < 5; page++) {
    const res = await stripeApi('GET', `/payment_links?limit=100${after ? `&starting_after=${encodeURIComponent(after)}` : ''}`);
    for (const link of res?.data || []) {
      if (link.url === wanted) linkId = link.id;
    }
    if (linkId || !res?.has_more || !res.data?.length) break;
    after = res.data[res.data.length - 1].id;
  }
  if (!linkId) throw new Error('AccessBell monthly Payment Link not found in Stripe');
  const items = await stripeApi('GET', `/payment_links/${encodeURIComponent(linkId)}/line_items?limit=20`);
  const price = (items?.data || []).map((it) => it.price).find((p) => p && p.recurring?.interval === 'month');
  const id = typeof price === 'string' ? price : price?.id;
  if (!id) throw new Error('AccessBell monthly Pro price not found on the Payment Link');
  priceCache = { at: now, id };
  return id;
}

/** True when this email already has AccessBell Pro in our database. */
export async function emailHasActiveProInDb(email, { dbOne = one } = {}) {
  const to = normalizeEmail(email);
  if (!to) return false;
  try {
    const row = await dbOne(
      `select 1 as ok
         from app.profiles p
         join app.account_members m on m.user_id = p.user_id
         join app.accounts a on a.id = m.account_id
        where lower(p.email) = $1
          and a.subscription_status in ('trialing', 'active')
        limit 1`,
      [to],
    );
    return Boolean(row);
  } catch (err) {
    if (err?.code === UNDEFINED_TABLE || err?.code === UNDEFINED_COLUMN) return false;
    throw err;
  }
}

/** True when Stripe already has an active AccessBell Pro subscription for this email. */
export async function emailHasActiveProInStripe(email, { stripeApi = stripe } = {}) {
  const to = normalizeEmail(email);
  if (!to || !config().stripeSecretKey) return false;
  const customers = await stripeApi('GET', `/customers?email=${encodeURIComponent(to)}&limit=10`);
  const productIds = await accessBellProductIds({ stripeApi });
  for (const customer of customers?.data || []) {
    const subs = await stripeApi('GET', `/subscriptions?customer=${encodeURIComponent(customer.id)}&status=all&limit=10`);
    const hit = (subs?.data || []).find((s) => ACTIVE_STATUSES.has(s.status) && subscriptionMatchesProducts(s, productIds));
    if (hit) return true;
  }
  return false;
}

export async function emailHasActivePro(email, opts = {}) {
  if (await emailHasActiveProInDb(email, opts)) return true;
  try {
    return await emailHasActiveProInStripe(email, opts);
  } catch (err) {
    console.error('audit pro offer subscription check failed', err?.message);
    // Fail closed on claim: a Stripe outage must not hand out a second trial.
    if (opts.failClosed) throw err;
    return false;
  }
}

export async function subscribedEmailsFromDb({ dbQuery = query } = {}) {
  try {
    const rows = await dbQuery(
      `select distinct lower(p.email) as email
         from app.profiles p
         join app.account_members m on m.user_id = p.user_id
         join app.accounts a on a.id = m.account_id
        where a.subscription_status in ('trialing', 'active')`,
    );
    return rows.map((r) => r.email);
  } catch (err) {
    if (err?.code === UNDEFINED_TABLE || err?.code === UNDEFINED_COLUMN) return [];
    throw err;
  }
}

async function loadPaidPurchase(token, dbOne = one) {
  if (!validToken(token)) return null;
  try {
    return await dbOne('select * from app.one_time_purchases where token = $1', [token]);
  } catch (err) {
    if (err?.code === UNDEFINED_COLUMN) {
      return dbOne(
        `select id, token, email, product, url, hostname, amount_cents, status, delivery, report, paid_at, created_at
           from app.one_time_purchases where token = $1`,
        [token],
      );
    }
    throw err;
  }
}

/** Offer flags for GET /api/one-time-report. Missing migration columns hide the offer. */
export async function reportOfferState(purchase, opts = {}) {
  if (!purchase || purchase.product !== 'domain_audit') return null;
  if (!Object.prototype.hasOwnProperty.call(purchase, 'pro_offer_claimed_at')) {
    return { eligible: false, claimed: false, subscribed: false, reason: 'not-configured' };
  }
  let subscribed = false;
  try {
    subscribed = await emailHasActivePro(purchase.email, opts);
  } catch {
    subscribed = false;
  }
  return offerState({ purchase, subscribed });
}

/**
 * Start the verified 30-day checkout. Dependencies are injectable for tests.
 */
export async function startAuditProClaim(
  token,
  {
    dbOne = one,
    checkSubscribed = (email) => emailHasActivePro(email, { failClosed: true }),
    priceId = monthlyProPriceId,
    createSession,
} = {},
) {
  const create = createSession || ((params) => stripe('POST', '/checkout/sessions', params));
  const purchase = await loadPaidPurchase(String(token || '').trim().toLowerCase(), dbOne);
  let subscribed = false;
  if (purchase?.email) {
    try {
      subscribed = await checkSubscribed(purchase.email);
    } catch {
      return { status: 503, body: { error: 'Checkout could not be started. Please try again.' } };
    }
  }
  const gate = claimEligibility({ purchase, subscribed });
  if (!gate.ok) return { status: gate.status, body: { error: gate.error, reason: gate.reason } };
  if (!createSession && !config().stripeSecretKey) {
    return { status: 503, body: { error: 'Checkout is not configured yet. Please contact support.' } };
  }
  try {
    const id = typeof priceId === 'function' ? await priceId() : priceId;
    if (!id) return { status: 503, body: { error: 'Checkout is not configured yet. Please contact support.' } };
    let accountId = '';
    try {
      const owner = await dbOne(
        `select a.id
           from app.profiles p
           join app.account_members m on m.user_id = p.user_id
           join app.accounts a on a.id = m.account_id
          where lower(p.email) = $1 and m.role = 'owner'
          order by m.created_at asc limit 1`,
        [normalizeEmail(purchase.email)],
      );
      accountId = owner?.id || '';
    } catch (err) {
      if (err?.code !== UNDEFINED_TABLE && err?.code !== UNDEFINED_COLUMN) throw err;
    }
    const session = await create(auditProCheckoutParams({ purchase, priceId: id, accountId }));
    if (!session?.url) return { status: 502, body: { error: 'Checkout could not be started. Please try again.' } };
    return { status: 200, body: { checkoutUrl: session.url } };
  } catch (err) {
    if (err?.code === UNDEFINED_COLUMN || err?.code === UNDEFINED_TABLE) {
      return { status: 503, body: { error: 'This offer is not configured yet. Please contact support.' } };
    }
    console.error('audit pro claim failed', err?.message);
    return { status: 502, body: { error: 'Checkout could not be started. Please try again.' } };
  }
}

/** Record a completed offer checkout. Safe to call twice. Never throws into the webhook. */
export async function markAuditProOfferClaimed(session, { dbOne = one } = {}) {
  try {
    const meta = session?.metadata || {};
    const token = meta.audit_token || (validToken(session?.client_reference_id) ? session.client_reference_id : '');
    if (meta.offer !== AUDIT_PRO_OFFER || !validToken(token)) return { marked: false, reason: 'not-offer' };
    const row = await dbOne(
      `update app.one_time_purchases
          set pro_offer_claimed_at = coalesce(pro_offer_claimed_at, now()),
              pro_offer_checkout_session_id = coalesce(pro_offer_checkout_session_id, $2)
        where token = $1 and product = 'domain_audit' and status = 'paid'
        returning token, pro_offer_claimed_at`,
      [token, session.id || null],
    );
    return { marked: Boolean(row), reason: row ? null : 'unmatched' };
  } catch (err) {
    if (err?.code === UNDEFINED_COLUMN || err?.code === UNDEFINED_TABLE) return { marked: false, reason: 'not-configured' };
    console.error('audit pro offer claim mark failed', err?.message);
    return { marked: false, reason: 'error' };
  }
}

/** Test helper: drop the cached monthly price. */
export function resetMonthlyProPriceCache() {
  priceCache = null;
}
