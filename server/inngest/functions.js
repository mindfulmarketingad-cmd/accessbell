// Inngest background functions: scheduled monitoring with fan-out.
import { Inngest } from 'inngest';
import { pagesDueForMonitoring, monitorPage, sendRegressionAlert, sendReadyDigests } from '../app/monitoring.js';
import { startOneTimeAudit, finishOneTimeAudit, failOneTimeAudit, storeDegradedOneTimeAudit } from '../app/one-time.js';
import { discoverOneTimeUrls, scanOneTimeUrls, aggregateOneTimeReport, ONE_TIME_SCAN_BATCH } from '../one-time-audit.js';
import { sendReportReadyEmail, sendDegradedAuditAlert } from '../app/email-sequences.js';
import { query } from '../app/db.js';
import { freePagesDue, scanFreePage } from '../shopify/free-scans.js';
import {
  funnelLiveStatus,
  upsellCandidates,
  scanSequenceCandidates,
  markScanFollowupSent,
  runScanFollowups,
  runUpsells,
  abandonedReminderSender,
  fetchSuppressedEmails,
} from '../app/funnel.js';
import { subscribedEmailsFromDb } from '../app/audit-pro-offer.js';
import { sendAbandonedCheckoutReminders } from '../app/one-time.js';
import { recheckLeadPage } from '../app/lead-recheck.js';
import {
  sendScanFollowup,
  sendScanRescan,
  sendAbandonedCheckoutReminder,
  sendAuditUpsell,
  sendPageReportUpsell,
} from '../app/email-sequences.js';

export const inngest = new Inngest({
  id: 'accessbell',
  // Hand the invocation back between steps before Vercel's 300s limit, so a
  // scan batch is not started with only a few seconds left.
  checkpointing: { maxRuntime: '20s' },
});

/**
 * One Browserless session at a time, shared by audits and monitoring.
 * The free plan allows two concurrent browsers. Background work uses one,
 * which leaves the other slot for a single-page scan and stops connectOverCDP
 * from returning 429.
 */
const browserConcurrency = { limit: 1, scope: 'env', key: '"browserless"' };

/**
 * Funnel agent, dry-run by default (FUNNEL_EMAIL_LIVE=1 to send for real).
 * Every function returns its full log so the run output in the Inngest
 * dashboard IS the review log David approves before go-live. No function
 * sends, marks, or mutates anything while dry-run is on.
 */
function noDatabase() {
  return !process.env.DATABASE_URL;
}

function logDryRun(entries) {
  for (const e of entries) console.log('[funnel dry-run]', JSON.stringify(e));
}

/**
 * Daily free-scan sequence (day 0, the requested results email, is sent by
 * /api/scan-lead): day 1 "top issue and how to fix it" for leads 20h-7d old,
 * day 3 "still failing?" 47-71h after day 1. Each lead's page is re-checked
 * (HTML audit) in its own step, so one slow site cannot time out the run.
 */
export const funnelScanFollowupFn = inngest.createFunction(
  { id: 'funnel-scan-followup', triggers: [{ cron: 'TZ=UTC 0 7 * * *' }] },
  async ({ step }) => {
    if (noDatabase()) return { skipped: 'DATABASE_URL is not set' };
    const { live } = funnelLiveStatus();
    const { followups, rescans } = await step.run('select-leads', () => scanSequenceCandidates());
    const log = [];
    let sent = 0;
    for (const lead of followups) {
      const r = await step.run(`day1-${lead.id}`, async () => {
        const check = live ? await recheckLeadPage(lead.url) : null;
        return runScanFollowups({
          candidates: [lead],
          sendScanFollowup: (a) => sendScanFollowup({ ...a, topIssue: check?.topIssue || null }),
          markFollowupSent: (_id, email) => markScanFollowupSent(email),
          live,
        });
      });
      sent += r.sent;
      log.push(...r.log);
    }
    for (const lead of rescans) {
      const r = await step.run(`day3-${lead.id}`, async () => {
        const check = live ? await recheckLeadPage(lead.url) : null;
        return runScanFollowups({
          candidates: [lead],
          sendScanFollowup: (a) => sendScanRescan({ ...a, recheck: check }),
          markFollowupSent: null,
          live,
          template: 'scanRescanEmail',
        });
      });
      sent += r.sent;
      log.push(...r.log);
    }
    const result = { live, checked: followups.length + rescans.length, sent, log };
    if (!live) logDryRun(result.log);
    return result;
  },
);

/** Daily: one abandoned-checkout reminder per stale pending purchase. */
export const funnelAbandonedCheckoutFn = inngest.createFunction(
  { id: 'funnel-abandoned-checkout', triggers: [{ cron: 'TZ=UTC 0 8 * * *' }] },
  async ({ step }) => {
    if (noDatabase()) return { skipped: 'DATABASE_URL is not set' };
    const { live } = funnelLiveStatus();
    const log = [];
    const result = await step.run('reminders', async () => {
      const sender = abandonedReminderSender({
        live,
        realSend: sendAbandonedCheckoutReminder,
        suppressedEmails: await fetchSuppressedEmails(),
        log,
      });
      const out = await sendAbandonedCheckoutReminders({ sendReminder: sender });
      return { live, checked: out.checked, sent: out.sent, log };
    });
    if (!live) logDryRun(result.log);
    return result;
  },
);

/** Daily: one post-purchase upsell per buyer (Page Report -> Audit, Audit -> included Pro month). */
export const funnelUpsellFn = inngest.createFunction(
  { id: 'funnel-upsell', triggers: [{ cron: 'TZ=UTC 0 9 * * *' }] },
  async ({ step }) => {
    if (noDatabase()) return { skipped: 'DATABASE_URL is not set' };
    const { live } = funnelLiveStatus();
    const result = await step.run('upsells', async () => {
      const purchases = await query(
        `select * from app.one_time_purchases
          where status = 'paid' and upsell_sent_at is null
          order by paid_at asc nulls last limit 100`,
      );
      const candidates = upsellCandidates({
        purchases,
        suppressedEmails: await fetchSuppressedEmails(),
        subscribedEmails: await subscribedEmailsFromDb(),
      });
      return runUpsells({
        candidates,
        sendPageUpsell: sendPageReportUpsell,
        sendAuditUpsell,
        markUpsellSent: (id) => query('update app.one_time_purchases set upsell_sent_at = now() where id = $1', [id]),
        live,
      });
    });
    if (!live) logDryRun(result.log);
    return result;
  },
);

/** Every day, queue a rescan for every monitored page of paying accounts. */
export const scheduleMonitoring = inngest.createFunction(
  { id: 'schedule-monitoring', triggers: [{ cron: 'TZ=UTC 0 6 * * *' }] },
  async ({ step }) => {
    const pages = await step.run('list-monitored-pages', () => pagesDueForMonitoring());
    for (let i = 0; i < pages.length; i += 500) {
      await step.sendEvent(
        `queue-scans-${i}`,
        pages.slice(i, i + 500).map((p) => ({ name: 'app/page.monitor', data: { pageId: p.id } })),
      );
    }
    return { queued: pages.length };
  },
);

/** Shopify Free plan: each store's home page gets a fresh score once a month. */
export const shopifyFreeScheduleFn = inngest.createFunction(
  { id: 'shopify-free-monthly', triggers: [{ cron: 'TZ=UTC 30 6 * * *' }] },
  async ({ step }) => {
    const pages = await step.run('list-free-pages', () => freePagesDue());
    for (let i = 0; i < pages.length; i += 500) {
      await step.sendEvent(`queue-free-${i}`, pages.slice(i, i + 500).map((p) => ({ name: 'app/shopify.free-scan', data: { pageId: p.id } })));
    }
    return { queued: pages.length };
  },
);

export const shopifyFreeScanFn = inngest.createFunction(
  { id: 'shopify-free-scan', triggers: [{ event: 'app/shopify.free-scan' }], concurrency: browserConcurrency, retries: 1 },
  async ({ event, step }) => step.run('scan', () => scanFreePage(event.data.pageId)),
);

/** Rescan one page. One at a time, so monitoring does not open a second Browserless session. */
export const monitorPageFn = inngest.createFunction(
  { id: 'monitor-page', triggers: [{ event: 'app/page.monitor' }], concurrency: browserConcurrency, retries: 2 },
  async ({ event, step }) => {
    const result = await step.run('scan', () => monitorPage(event.data.pageId));
    if (!result.skipped && result.regressions.length) {
      await step.run('alert', () => sendRegressionAlert(result));
    }
    return { skipped: result.skipped, regressions: result.regressions?.length || 0 };
  },
);

/** Send each site's regression digest once it has been quiet for a few minutes (one email per account and site). */
export const sendAlertDigestsFn = inngest.createFunction(
  { id: 'send-alert-digests', triggers: [{ cron: '*/10 * * * *' }], concurrency: { limit: 1 }, retries: 1 },
  async ({ step }) => step.run('send', () => sendReadyDigests()),
);

/** A scan someone started from the dashboard ("Start Scan" or "Re-scan domain") for many pages. */
export const scanPageFn = inngest.createFunction(
  { id: 'scan-page', triggers: [{ event: 'app/page.scan' }], concurrency: browserConcurrency, retries: 1 },
  async ({ event, step }) => {
    const result = await step.run('scan', () => monitorPage(event.data.pageId, { trigger: 'manual', userId: event.data.userId || null }));
    if (!result.skipped && result.regressions.length) {
      await step.run('alert', () => sendRegressionAlert(result));
    }
    return { skipped: result.skipped };
  },
);

/**
 * Build a one-time Domain Audit: discover up to 500 pages, scan them in
 * batches, store the aggregated report and email the buyer the report link.
 * Only the run that moves the purchase from pending to building proceeds, so
 * a duplicate event (webhook retry plus report-page nudge) cannot double-run
 * the crawl or double-send the ready email.
 *
 * If the browser failed and the HTML checker was used instead, the report is
 * stored as failed and the buyer is not emailed. An alert goes to the owner.
 */
export const oneTimeAuditFn = inngest.createFunction(
  { id: 'one-time-domain-audit', triggers: [{ event: 'app/one-time.audit' }], concurrency: browserConcurrency, retries: 1 },
  async ({ event, step }) => {
    const started = await step.run('start', () => startOneTimeAudit(event.data.token));
    if (started.skipped) return started;
    const purchase = started.purchase;
    try {
      const discovered = await step.run('discover', () => discoverOneTimeUrls(purchase.url));
      // A run that started before discovery returned { urls } still has a bare list.
      const urls = Array.isArray(discovered) ? discovered : discovered.urls;
      const browserDiscoveryError = Array.isArray(discovered) ? null : discovered.browserDiscoveryError;
      let pageResults = [];
      // Two pages per step, on one reused connection. A larger batch plus the
      // 429 backoff (5s, 15s, 30s) would outlast the 300s function limit, and
      // a longer session would be closed by Browserless's two-minute cap.
      for (let i = 0; i < urls.length; i += ONE_TIME_SCAN_BATCH) {
        const batch = await step.run(`scan-batch-${i}`, () => scanOneTimeUrls(urls.slice(i, i + ONE_TIME_SCAN_BATCH)));
        pageResults = pageResults.concat(batch);
      }
      const report = await step.run('aggregate', () =>
        aggregateOneTimeReport({
          hostname: purchase.hostname,
          url: purchase.url,
          pageResults,
          browserDiscoveryError,
        }),
      );
      if (report.degraded) {
        await step.run('alert-degraded', async () => {
          const res = await sendDegradedAuditAlert({
            hostname: purchase.hostname,
            url: purchase.url,
            token: purchase.token,
            product: purchase.product,
            reason: report.browserFallback?.reason || browserDiscoveryError || 'browser unavailable',
            pagesScanned: report.pagesScanned,
            pagesFellBack: report.browserFallback?.pages || 0,
            idempotencyKey: `degraded-audit/${purchase.token}/${report.scannedAt}`,
          });
          if (!res.ok && res.reason !== 'not-configured') throw new Error(`degraded audit alert failed: ${res.reason || 'error'}`);
          if (!res.ok) console.error('degraded audit alert not sent: not-configured');
          return { ok: res.ok, reason: res.reason || null };
        });
        await step.run('store-degraded', () => storeDegradedOneTimeAudit(purchase.token, report));
        return { degraded: true, pages: report.pagesScanned, issues: report.summary?.issues || 0 };
      }
      const stored = await step.run('store', () => finishOneTimeAudit(purchase.token, report));
      if (stored.ready) {
        await step.run('email', () =>
          sendReportReadyEmail({
            to: purchase.email,
            hostname: purchase.hostname,
            reportUrl: `https://www.accessbell.co/report?token=${purchase.token}`,
            summary: report.summary && { ...report.summary, pagesScanned: report.pagesScanned },
          }),
        );
      }
      return { pages: report.pagesScanned, issues: report.summary.issues };
    } catch (err) {
      await step.run('fail', () => failOneTimeAudit(purchase.token));
      throw err;
    }
  },
);

export const functions = [
  shopifyFreeScheduleFn,
  shopifyFreeScanFn,
  scheduleMonitoring,
  monitorPageFn,
  sendAlertDigestsFn,
  scanPageFn,
  oneTimeAuditFn,
  funnelScanFollowupFn,
  funnelAbandonedCheckoutFn,
  funnelUpsellFn,
];
