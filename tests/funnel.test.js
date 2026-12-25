// Funnel agent: dry-run gating, exclusion rules, and one-send-per-trigger
// dedupe. These tests never touch the database, Resend, or Stripe: every
// runner takes its dependencies injected.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  funnelLive,
  isExcludedHostname,
  scanFollowupCandidates,
  isAbandonedCheckout,
  upsellCandidates,
  runScanFollowups,
  runUpsells,
  abandonedReminderSender,
} from '../server/app/funnel.js';
import { pageReportUpsellEmail, auditUpsellEmail } from '../server/app/email-sequences.js';

test('dry-run is the default; only FUNNEL_EMAIL_LIVE=1 enables live sends', () => {
  assert.equal(funnelLive({}), false);
  assert.equal(funnelLive({ FUNNEL_EMAIL_LIVE: '0' }), false);
  assert.equal(funnelLive({ FUNNEL_EMAIL_LIVE: 'yes' }), false);
  assert.equal(funnelLive({ FUNNEL_EMAIL_LIVE: '1' }), true);
});

test("David's own and employer hostnames are always excluded", () => {
  assert.equal(isExcludedHostname('ramenearyou.com'), true);
  assert.equal(isExcludedHostname('www.ramenearyou.com'), true);
  assert.equal(isExcludedHostname('RAMENEARYOU.COM'), true);
  assert.equal(isExcludedHostname('shopsigvaris.com'), true);
  assert.equal(isExcludedHostname('www.shopsigvaris.com'), true);
  assert.equal(isExcludedHostname('example.com'), false);
  assert.equal(isExcludedHostname(''), false);
});

const baseLead = { id: 1, email: 'Buyer@Example.com', hostname: 'example.com', url: 'https://example.com/', followup_sent_at: null };

test('scan follow-up candidates drop sent, paid, suppressed, excluded, and email-less leads', () => {
  const leads = [
    baseLead,
    { ...baseLead, id: 2, followup_sent_at: '2026-10-29T00:00:00Z' },
    { ...baseLead, id: 3, email: 'paid@example.com' },
    { ...baseLead, id: 4, email: 'bounced@example.com' },
    { ...baseLead, id: 5, hostname: 'ramenearyou.com' },
    { ...baseLead, id: 6, hostname: 'shopsigvaris.com' },
    { ...baseLead, id: 7, email: '' },
    { ...baseLead, id: 8, email: null },
  ];
  const out = scanFollowupCandidates({
    leads,
    paidEmails: ['PAID@example.com'],
    suppressedEmails: ['bounced@example.com'],
  });
  assert.deepEqual(out.map((l) => l.id), [1]);
});

test('scan follow-up dry-run logs but never sends or marks', async () => {
  let sends = 0;
  let marks = 0;
  const res = await runScanFollowups({
    candidates: [baseLead],
    sendScanFollowup: async () => { sends++; return { ok: true }; },
    markFollowupSent: async () => { marks++; },
    live: false,
  });
  assert.equal(sends, 0);
  assert.equal(marks, 0);
  assert.equal(res.sent, 0);
  assert.deepEqual(res.log, [{
    to: 'buyer@example.com',
    template: 'scanFollowupEmail',
    trigger: 'scan_leads:1',
    hostname: 'example.com',
    action: 'dry-run',
  }]);
});

test('scan follow-up live sends once, marks once, and a re-run skips the marked lead', async () => {
  let sends = 0;
  const marked = new Set();
  const run = (candidates) => runScanFollowups({
    candidates,
    sendScanFollowup: async () => { sends++; return { ok: true }; },
    markFollowupSent: async (id) => { marked.add(id); },
    live: true,
  });
  const first = await run([baseLead]);
  assert.equal(first.sent, 1);
  assert.equal(sends, 1);
  assert.ok(marked.has(1));
  const second = await run(scanFollowupCandidates({
    leads: [{ ...baseLead, followup_sent_at: '2026-10-30T00:00:00Z' }],
    paidEmails: [],
    suppressedEmails: [],
  }));
  assert.equal(second.sent, 0);
  assert.equal(sends, 1);
});

test('abandoned-checkout predicate: pending, unreminded, older than 24h only', () => {
  const now = new Date('2026-10-30T12:00:00Z');
  assert.equal(isAbandonedCheckout({ status: 'pending', reminder_sent_at: null, created_at: '2026-10-29T11:00:00Z' }, now), true);
  assert.equal(isAbandonedCheckout({ status: 'pending', reminder_sent_at: null, created_at: '2026-10-30T11:00:00Z' }, now), false);
  assert.equal(isAbandonedCheckout({ status: 'pending', reminder_sent_at: '2026-10-30T00:00:00Z', created_at: '2026-10-28T00:00:00Z' }, now), false);
  assert.equal(isAbandonedCheckout({ status: 'paid', reminder_sent_at: null, created_at: '2026-10-28T00:00:00Z' }, now), false);
});

test('abandoned reminder wrapper: dry-run logs with purchase id, excluded and suppressed never send', async () => {
  const log = [];
  let realSends = 0;
  const drySender = abandonedReminderSender({
    live: false,
    realSend: async () => { realSends++; return { ok: true }; },
    suppressedEmails: ['bounced@example.com'],
    log,
  });
  const a = await drySender({ to: 'buyer@example.com', product: 'page_report', hostname: 'example.com', checkoutUrl: 'https://x', purchaseId: 'abc' });
  assert.equal(a.ok, false);
  assert.equal(realSends, 0);
  assert.deepEqual(log, [{
    to: 'buyer@example.com',
    template: 'abandonedCheckoutEmail',
    trigger: 'one_time_purchases:abc',
    hostname: 'example.com',
    action: 'dry-run',
  }]);
  const b = await drySender({ to: 'me@ramenearyou.com', product: 'page_report', hostname: 'ramenearyou.com', checkoutUrl: 'https://x', purchaseId: 'def' });
  assert.equal(b.ok, false);
  assert.equal(log[1].action, 'skipped');
  assert.equal(log[1].reason, 'excluded-hostname');
  const c = await drySender({ to: 'bounced@example.com', product: 'page_report', hostname: 'example.com', checkoutUrl: 'https://x', purchaseId: 'ghi' });
  assert.equal(c.ok, false);
  assert.equal(log[2].reason, 'suppressed');

  const liveLog = [];
  const liveSender = abandonedReminderSender({
    live: true,
    realSend: async () => { realSends++; return { ok: true }; },
    suppressedEmails: [],
    log: liveLog,
  });
  const d = await liveSender({ to: 'me@ramenearyou.com', product: 'page_report', hostname: 'ramenearyou.com', checkoutUrl: 'https://x', purchaseId: 'def' });
  assert.equal(d.ok, false);
  assert.equal(realSends, 0);
  assert.equal(liveLog[0].action, 'skipped');
});

test('upsell candidates: per-product delay, paid only, one per purchase', () => {
  const now = new Date('2026-10-30T12:00:00Z');
  const rows = [
    { id: 'p1', product: 'page_report', status: 'paid', paid_at: '2026-10-27T11:00:00Z', upsell_sent_at: null },
    { id: 'p2', product: 'page_report', status: 'paid', paid_at: '2026-10-29T11:00:00Z', upsell_sent_at: null },
    { id: 'a1', product: 'domain_audit', status: 'paid', paid_at: '2026-10-23T11:00:00Z', upsell_sent_at: null },
    { id: 'a2', product: 'domain_audit', status: 'paid', paid_at: '2026-10-28T11:00:00Z', upsell_sent_at: null },
    { id: 's1', product: 'page_report', status: 'paid', paid_at: '2026-10-20T11:00:00Z', upsell_sent_at: '2026-10-25T00:00:00Z' },
    { id: 'u1', product: 'page_report', status: 'pending', paid_at: null, upsell_sent_at: null },
  ];
  const out = upsellCandidates({ purchases: rows, now });
  assert.deepEqual(out.map((r) => [r.id, r.upsellKind]), [
    ['p1', 'page_report_upsell'],
    ['a1', 'domain_audit_upsell'],
  ]);
});

test('upsell run: dry-run logs both kinds and marks nothing; live marks once', async () => {
  const candidates = [
    { id: 'p1', product: 'page_report', email: 'page@example.com', hostname: 'example.com', token: 'a'.repeat(32), upsellKind: 'page_report_upsell' },
    { id: 'a1', product: 'domain_audit', email: 'audit@example.com', hostname: 'example.org', token: 'b'.repeat(32), upsellKind: 'domain_audit_upsell' },
  ];
  let pageSends = 0;
  let auditSends = 0;
  let marks = 0;
  const dry = await runUpsells({
    candidates,
    sendPageUpsell: async () => { pageSends++; return { ok: true }; },
    sendAuditUpsell: async () => { auditSends++; return { ok: true }; },
    markUpsellSent: async () => { marks++; },
    live: false,
  });
  assert.equal(pageSends, 0);
  assert.equal(auditSends, 0);
  assert.equal(marks, 0);
  assert.deepEqual(dry.log.map((e) => [e.template, e.action]), [
    ['pageReportUpsellEmail', 'dry-run'],
    ['auditUpsellEmail', 'dry-run'],
  ]);
  const live = await runUpsells({
    candidates,
    sendPageUpsell: async () => { pageSends++; return { ok: true }; },
    sendAuditUpsell: async () => { auditSends++; return { ok: true }; },
    markUpsellSent: async () => { marks++; },
    live: true,
  });
  assert.equal(live.sent, 2);
  assert.equal(pageSends, 1);
  assert.equal(auditSends, 1);
  assert.equal(marks, 2);
});

test('upsell templates carry an opt-out line and the right offer', () => {
  const page = pageReportUpsellEmail({ hostname: 'example.com', reportUrl: 'https://www.accessbell.co/report?token=x' });
  assert.match(page.text, /\$79/);
  assert.match(page.text, /opt out/);
  assert.match(page.text, /Domain Audit/);
  const audit = auditUpsellEmail({
    hostname: 'example.org',
    reportUrl: 'https://www.accessbell.co/report?token=y',
    claimUrl: 'https://www.accessbell.co/api/audit-pro-claim?token=y',
  });
  assert.match(audit.text, /\$29/);
  assert.match(audit.text, /30 days free/);
  assert.match(audit.text, /\/api\/audit-pro-claim\?token=y/);
  assert.match(audit.text, /opt out/);
});

test('domain audit follow-up waits 7 days after delivery and skips claimed or subscribed buyers', () => {
  const now = new Date('2026-10-30T12:00:00Z');
  const rows = [
    { id: 'ready', product: 'domain_audit', status: 'paid', delivery: 'ready', paid_at: '2026-10-20T11:00:00Z', delivered_at: '2026-10-23T11:00:00Z', email: 'a@example.com', upsell_sent_at: null },
    { id: 'soon', product: 'domain_audit', status: 'paid', delivery: 'ready', paid_at: '2026-10-20T11:00:00Z', delivered_at: '2026-10-28T11:00:00Z', email: 'b@example.com', upsell_sent_at: null },
    { id: 'building', product: 'domain_audit', status: 'paid', delivery: 'building', paid_at: '2026-10-20T11:00:00Z', delivered_at: null, email: 'c@example.com', upsell_sent_at: null },
    { id: 'claimed', product: 'domain_audit', status: 'paid', delivery: 'ready', paid_at: '2026-10-20T11:00:00Z', delivered_at: '2026-10-20T11:00:00Z', email: 'd@example.com', pro_offer_claimed_at: '2026-10-21T00:00:00Z', upsell_sent_at: null },
    { id: 'pro', product: 'domain_audit', status: 'paid', delivery: 'ready', paid_at: '2026-10-20T11:00:00Z', delivered_at: '2026-10-20T11:00:00Z', email: 'Pro@Example.com', upsell_sent_at: null },
  ];
  const out = upsellCandidates({ purchases: rows, subscribedEmails: ['pro@example.com'], now });
  assert.deepEqual(out.map((r) => r.id), ['ready']);
});

// ---------- Free-scan sequence: day 1 and day 3 ----------
import { scanRescanCandidates, isExcludedLead } from '../server/app/funnel.js';
import { scanFollowupEmail, scanRescanEmail } from '../server/app/email-sequences.js';

const NOW = new Date('2026-11-10T07:00:00Z');
const hoursAgo = (h) => new Date(NOW - h * 3600000).toISOString();

test('customer, outreach-opted-out and account holders never get the scan sequence', () => {
  assert.equal(isExcludedLead({ hostname: 'foxwoodengraving.com', email: 'a@b.com' }), true);
  assert.equal(isExcludedLead({ hostname: 'www.jonathangross.law', email: 'a@b.com' }), true);
  assert.equal(isExcludedLead({ hostname: 'other.com', email: 'joanna@foxwoodengraving.com' }), true);
  const leads = [
    { ...baseLead, id: 1, created_at: hoursAgo(30) },
    { ...baseLead, id: 2, email: 'owner@shop.com', created_at: hoursAgo(30) },
    { ...baseLead, id: 3, email: 'x@y.com', hostname: 'customer.com', created_at: hoursAgo(30) },
  ];
  const out = scanFollowupCandidates({ leads, paidEmails: [], suppressedEmails: [], customerEmails: ['OWNER@shop.com'], customerHostnames: ['www.customer.com'], now: NOW });
  assert.deepEqual(out.map((l) => l.id), [1]);
});

test('day 1 waits 20 hours and never mails leads older than 7 days (no backlog blast)', () => {
  const leads = [
    { ...baseLead, id: 1, created_at: hoursAgo(5) },
    { ...baseLead, id: 2, created_at: hoursAgo(30) },
    { ...baseLead, id: 3, created_at: hoursAgo(24 * 8) },
  ];
  const out = scanFollowupCandidates({ leads, paidEmails: [], suppressedEmails: [], now: NOW });
  assert.deepEqual(out.map((l) => l.id), [2]);
});

test('day 3 goes out once: only in the 47-71h window after day 1, and never when suppressed', () => {
  const leads = [
    { ...baseLead, id: 1, followup_sent_at: null },
    { ...baseLead, id: 2, followup_sent_at: hoursAgo(24) },
    { ...baseLead, id: 3, followup_sent_at: hoursAgo(48) },
    { ...baseLead, id: 4, followup_sent_at: hoursAgo(72) },
    { ...baseLead, id: 5, email: 'gone@example.com', followup_sent_at: hoursAgo(48) },
  ];
  const out = scanRescanCandidates({ leads, paidEmails: [], suppressedEmails: ['gone@example.com'], now: NOW });
  assert.deepEqual(out.map((l) => l.id), [3]);
});

test('day 1 and day 3 emails link to signup with the domain, carry the footer, and never promise compliance', () => {
  process.env.FUNNEL_MAILING_ADDRESS ||= '1 Test St, Testville';
  const d1 = scanFollowupEmail({ to: 'a@example.com', hostname: 'example.com', url: 'https://example.com/', issues: 3, critical: 1, serious: 1, topIssue: { title: 'Images must have alternative text', impact: 'critical', count: 2, wcag: [{ sc: '1.1.1', name: 'Non-text Content' }], fix: 'Add an alt attribute.' } });
  const d3 = scanRescanEmail({ to: 'a@example.com', hostname: 'example.com', url: 'https://example.com/', issues: 3, recheck: { issues: 2, critical: 1, serious: 0 } });
  const d3clean = scanRescanEmail({ to: 'a@example.com', hostname: 'example.com', url: 'https://example.com/', recheck: { issues: 0 } });
  for (const e of [d1, d3, d3clean]) {
    assert.match(e.text, /\/app\/signup\?domain=example\.com/);
    assert.match(e.text, /unsubscribe/i);
    assert.doesNotMatch(e.text, /AI-assisted/i);
    assert.doesNotMatch(e.text, /you are (now )?compliant|guarantee(d)? compliance/i);
  }
  assert.match(d1.text, /How to fix it: Add an alt attribute\./);
  assert.match(d3.text, /still has 2 automated issues/);
});
