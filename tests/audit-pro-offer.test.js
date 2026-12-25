// Domain Audit first-month Pro offer: claim rules, checkout params, and
// follow-up skips. These tests never touch Stripe or the database.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIT_PRO_OFFER,
  AUDIT_PRO_TRIAL_DAYS,
  offerState,
  claimEligibility,
  auditProCheckoutParams,
  startAuditProClaim,
  markAuditProOfferClaimed,
  claimUrl,
} from '../server/app/audit-pro-offer.js';
import { auditUpsellEmail, reportReadyEmail } from '../server/app/email-sequences.js';

const TOKEN = 'ab'.repeat(16);
const paidAudit = {
  token: TOKEN,
  email: 'Buyer@Example.com',
  product: 'domain_audit',
  hostname: 'example.com',
  status: 'paid',
  delivery: 'ready',
  pro_offer_claimed_at: null,
};

test('only a delivered, unclaimed, unsubscribed Domain Audit can claim the offer', () => {
  assert.equal(claimEligibility({ purchase: paidAudit }).ok, true);
  assert.equal(claimEligibility({ purchase: null }).status, 404);
  assert.equal(claimEligibility({ purchase: { ...paidAudit, product: 'page_report' } }).reason, 'not-audit');
  assert.equal(claimEligibility({ purchase: { ...paidAudit, status: 'pending' } }).reason, 'unpaid');
  assert.equal(claimEligibility({ purchase: { ...paidAudit, delivery: 'building' } }).reason, 'not-ready');
  assert.equal(claimEligibility({ purchase: { ...paidAudit, pro_offer_claimed_at: '2026-12-01T00:00:00Z' } }).reason, 'claimed');
  assert.equal(claimEligibility({ purchase: paidAudit, subscribed: true }).reason, 'subscribed');
});

test('report offer state hides a claimed or subscribed audit and never needs the email', () => {
  assert.deepEqual(offerState({ purchase: paidAudit }), { eligible: true, claimed: false, subscribed: false, reason: null });
  assert.equal(offerState({ purchase: { ...paidAudit, pro_offer_claimed_at: '2026-12-01' } }).claimed, true);
  assert.equal(offerState({ purchase: paidAudit, subscribed: true }).subscribed, true);
  assert.equal(offerState({ purchase: { ...paidAudit, product: 'page_report' } }).eligible, false);
});

test('checkout params start a 30-day Pro trial and carry the audit token', () => {
  const params = auditProCheckoutParams({
    purchase: paidAudit,
    priceId: 'price_monthly',
    appUrl: 'https://www.accessbell.co',
  });
  assert.equal(params.mode, 'subscription');
  assert.equal(params.line_items[0].price, 'price_monthly');
  assert.equal(params.line_items[0].quantity, 1);
  assert.equal(params.subscription_data.trial_period_days, AUDIT_PRO_TRIAL_DAYS);
  assert.equal(params.subscription_data.trial_period_days, 30);
  assert.equal(params.customer_email, 'buyer@example.com');
  assert.equal(params.metadata.offer, AUDIT_PRO_OFFER);
  assert.equal(params.metadata.audit_token, TOKEN);
  assert.equal(params.metadata.hostname, 'example.com');
  assert.equal(params.subscription_data.metadata.audit_token, TOKEN);
  assert.equal(params.client_reference_id, TOKEN);
  assert.match(params.success_url, /claimed=1/);
  const linked = auditProCheckoutParams({
    purchase: paidAudit,
    priceId: 'price_monthly',
    accountId: '11111111-1111-4111-8111-111111111111',
    appUrl: 'https://www.accessbell.co',
  });
  assert.equal(linked.client_reference_id, '11111111-1111-4111-8111-111111111111');
});

test('claim starts checkout only for an eligible paid audit', async () => {
  const created = [];
  const ok = await startAuditProClaim(TOKEN, {
    dbOne: async (sql) => {
      if (sql.includes('from app.one_time_purchases')) return paidAudit;
      return null;
    },
    checkSubscribed: async () => false,
    priceId: 'price_monthly',
    createSession: async (params) => {
      created.push(params);
      return { url: 'https://checkout.stripe.com/c/pay/cs_test' };
    },
  });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.checkoutUrl, 'https://checkout.stripe.com/c/pay/cs_test');
  assert.equal(created[0].subscription_data.trial_period_days, 30);
  assert.equal(created[0].customer_email, 'buyer@example.com');

  const claimed = await startAuditProClaim(TOKEN, {
    dbOne: async (sql) => (sql.includes('from app.one_time_purchases') ? { ...paidAudit, pro_offer_claimed_at: '2026-12-01' } : null),
    checkSubscribed: async () => false,
    priceId: 'price_monthly',
    createSession: async () => {
      throw new Error('should not create a session');
    },
  });
  assert.equal(claimed.status, 409);
  assert.equal(claimed.body.reason, 'claimed');

  const page = await startAuditProClaim(TOKEN, {
    dbOne: async (sql) => (sql.includes('from app.one_time_purchases') ? { ...paidAudit, product: 'page_report' } : null),
    checkSubscribed: async () => false,
    priceId: 'price_monthly',
    createSession: async () => ({ url: 'https://checkout.stripe.com/x' }),
  });
  assert.equal(page.status, 400);
});

test('webhook marks the audit claimed from checkout metadata', async () => {
  const calls = [];
  const res = await markAuditProOfferClaimed(
    { id: 'cs_123', metadata: { offer: AUDIT_PRO_OFFER, audit_token: TOKEN } },
    {
      dbOne: async (sql, params) => {
        calls.push({ sql, params });
        return { token: TOKEN };
      },
    },
  );
  assert.equal(res.marked, true);
  assert.equal(calls[0].params[0], TOKEN);
  assert.equal(calls[0].params[1], 'cs_123');
  const ignored = await markAuditProOfferClaimed({ id: 'cs_x', metadata: { offer: 'other' } }, { dbOne: async () => ({}) });
  assert.equal(ignored.marked, false);
});

test('delivery email and 7-day follow-up mention the included first month', () => {
  process.env.FUNNEL_MAILING_ADDRESS ||= '1 Test St, Testville';
  const ready = reportReadyEmail({ hostname: 'example.com', reportUrl: `https://www.accessbell.co/report?token=${TOKEN}` });
  assert.match(ready.text, /first month of AccessBell Pro is included/);
  assert.match(ready.text, /30 days free/);
  const follow = auditUpsellEmail({
    to: 'buyer@example.com',
    hostname: 'example.com',
    reportUrl: `https://www.accessbell.co/report?token=${TOKEN}`,
    claimUrl: claimUrl(TOKEN),
  });
  assert.match(follow.subject, /first month of AccessBell Pro/);
  assert.match(follow.text, /\/api\/audit-pro-claim\?token=/);
  assert.match(follow.text, /cancel anytime/);
  assert.doesNotMatch(follow.text, /3-day free trial/);
});
