// Buyer report page (/report?token=...): fetches the one-time report and
// renders it. No account is required; the emailed token is the access
// control. All report data is inserted as text, never HTML.
import { pendingCheckout, clearPendingCheckout, trackPurchase } from './shared/ads-conversions.js';
import { OWNER_LABELS, ownerLabels } from './shared/owner-priority.js';

const mount = document.getElementById('report-mount');
const token = new URLSearchParams(location.search).get('token') || '';

const text = (tag, content, cls) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.textContent = content;
  return n;
};
const link = (href, content, cls) => {
  const a = document.createElement('a');
  a.href = href;
  if (cls) a.className = cls;
  a.textContent = content;
  return a;
};

/**
 * After a paid report, offer to keep this exact site monitored. The trial link
 * carries ?domain= so signup is prefilled and the first monitored scan runs
 * for the site in this report (same flow as the free scan's trial link).
 */
export function monitorTrialHref(hostname) {
  const host = String(hostname || '').trim().toLowerCase().replace(/^www\./, '');
  return host ? `/app/signup?domain=${encodeURIComponent(host)}` : '/app/signup';
}

function monitorOffer(hostname) {
  const host = String(hostname || '').replace(/^www\./, '');
  const box = document.createElement('section');
  box.className = 'report-monitor-offer';
  box.setAttribute('aria-labelledby', 'report-monitor-heading');
  const h = text('h3', host ? `Keep ${host} fixed after this report` : 'Keep this site fixed after this report');
  h.id = 'report-monitor-heading';
  box.append(h);
  box.append(text('p', 'This report is a snapshot. Pro rescans the site on a schedule, emails you when new issues appear, gives guided fix suggestions for each one, and keeps a dated record of what was fixed and when.'));
  const btns = document.createElement('div');
  btns.className = 'scan-cta-actions';
  btns.append(link(monitorTrialHref(hostname), host ? `Start 3-day free trial for ${host}` : 'Start 3-day free trial', 'btn btn-accent btn-sm'));
  btns.append(link('/pricing', 'Compare plans', 'btn btn-outline btn-sm'));
  box.append(btns);
  box.append(text('p', 'Then $29 per domain per month or $199 per year. A card is added at checkout, there is no charge until the trial ends, and the first charge has a 14-day money-back guarantee.', 'scan-cta-note'));
  return box;
}

function auditProOffer(data) {
  const host = String(data.hostname || '').replace(/^www\./, '');
  const offer = data.proOffer || { eligible: true };
  const box = document.createElement('section');
  box.className = 'report-monitor-offer report-pro-offer';
  box.setAttribute('aria-labelledby', 'report-pro-offer-heading');
  const claimedNow = new URLSearchParams(location.search).get('claimed') === '1';
  if (offer.claimed || claimedNow) {
    const h = text('h3', 'Your first month of AccessBell Pro is claimed');
    h.id = 'report-pro-offer-heading';
    box.append(h);
    box.append(text('p', host ? `Open your dashboard to add ${host} and keep it monitored. The first 30 days are included, then $29/mo. Cancel anytime.` : 'Open your dashboard to add this domain and keep it monitored. The first 30 days are included, then $29/mo. Cancel anytime.'));
    const btns = document.createElement('div');
    btns.className = 'scan-cta-actions';
    btns.append(link('/app', 'Open your dashboard', 'btn btn-accent btn-sm'));
    box.append(btns);
    return box;
  }
  if (offer.subscribed) {
    const h = text('h3', host ? `${host} can stay monitored on Pro` : 'This site can stay monitored on Pro');
    h.id = 'report-pro-offer-heading';
    box.append(h);
    box.append(text('p', 'This email already has AccessBell Pro. Open your dashboard to add the domain from this audit and keep rescanning it after you fix the issues.'));
    const btns = document.createElement('div');
    btns.className = 'scan-cta-actions';
    btns.append(link('/app', 'Open your dashboard', 'btn btn-accent btn-sm'));
    box.append(btns);
    return box;
  }
  const h = text('h3', 'Your first month of AccessBell Pro is included');
  h.id = 'report-pro-offer-heading';
  box.append(h);
  box.append(text('p', host
    ? `This Domain Audit is a snapshot. Claim the included first month to keep ${host} monitored while you fix the issues: 30 days free, then $29/mo, cancel anytime.`
    : 'This Domain Audit is a snapshot. Claim the included first month to keep this domain monitored while you fix the issues: 30 days free, then $29/mo, cancel anytime.'));
  const btns = document.createElement('div');
  btns.className = 'scan-cta-actions';
  const claim = document.createElement('button');
  claim.type = 'button';
  claim.className = 'btn btn-accent btn-sm';
  claim.textContent = 'Claim your first month of Pro';
  const err = text('p', '', 'scan-cta-note');
  err.hidden = true;
  claim.addEventListener('click', async () => {
    claim.disabled = true;
    err.hidden = true;
    try {
      const res = await fetch('/api/audit-pro-claim', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token: token.toLowerCase() }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.checkoutUrl) {
        location.href = body.checkoutUrl;
        return;
      }
      err.textContent = body.error || 'Checkout could not be started. Please try again.';
      err.hidden = false;
    } catch {
      err.textContent = 'Checkout could not be started. Please try again.';
      err.hidden = false;
    }
    claim.disabled = false;
  });
  btns.append(claim);
  btns.append(link('/pricing', 'Compare plans', 'btn btn-outline btn-sm'));
  box.append(btns);
  box.append(text('p', 'A card is added at checkout. There is no charge for 30 days, and you can cancel anytime before then.', 'scan-cta-note'));
  box.append(err);
  if (offer.eligible === false && offer.reason === 'not-configured') {
    claim.disabled = true;
    err.textContent = 'This offer is not available yet. Email hello@accessbell.co if you need help.';
    err.hidden = false;
  }
  return box;
}

function showTokenForm(message) {
  mount.replaceChildren();
  const card = document.createElement('div');
  card.className = 'results-card';
  card.append(text('h2', 'Open your report'));
  if (message) card.append(text('p', message));
  card.append(text('p', 'Your report link was emailed to you after checkout. Paste the token from that email here, or open the link from the email directly.'));
  const form = document.createElement('form');
  form.className = 'scan-lead';
  const label = document.createElement('label');
  label.setAttribute('for', 'report-token');
  label.textContent = 'Report token';
  const input = document.createElement('input');
  input.id = 'report-token';
  input.name = 'token';
  input.type = 'text';
  input.required = true;
  input.maxLength = 32;
  input.placeholder = 'Paste your 32-character token';
  if (token) input.value = token;
  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'btn btn-accent btn-sm';
  button.textContent = 'Open report';
  form.append(label, input, button);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = (input.value || '').trim();
    if (/^[a-f0-9]{32}$/i.test(t)) location.search = `?token=${t.toLowerCase()}`;
  });
  card.append(form);
  mount.append(card);
}

function showLoadFailed() {
  mount.replaceChildren();
  const card = document.createElement('div');
  card.className = 'results-card';
  card.append(text('h2', 'Your report is safe, it just did not load'));
  card.append(text('p', 'Your report has not expired or been removed. The page could not reach our server. Check your connection and try again. If it keeps failing, email hello@accessbell.co with this link and we will send you the report as a PDF.'));
  const again = document.createElement('button');
  again.type = 'button';
  again.className = 'btn btn-accent btn-sm';
  again.textContent = 'Try again';
  again.addEventListener('click', () => location.reload());
  card.append(again);
  mount.append(card);
}

function showPending(product, hostname, delivery) {
  mount.replaceChildren();
  const card = document.createElement('div');
  card.className = 'results-card';
  if (delivery === 'failed') {
    card.append(text('h2', product === 'domain_audit' ? 'Your Domain Audit needs another pass' : 'Your report needs another pass'));
    card.append(text('p', `The browser scan for ${hostname} did not finish, so this report was not marked ready. We have been notified and will rebuild it. Check again in a little while, or email hello@accessbell.co if you need it sooner.`));
  } else {
    card.append(text('h2', product === 'domain_audit' ? 'Your Domain Audit is being prepared' : 'Your report is being prepared'));
    card.append(
      text(
        'p',
        product === 'domain_audit'
          ? `We are crawling up to 500 pages on ${hostname} and testing each one. We will email you the report link as soon as it is ready. This page will show the report then, too.`
          : 'Your report is being built. Please refresh this page in a moment.',
      ),
    );
    card.append(text('p', `Status: ${delivery}.`));
  }
  const again = document.createElement('button');
  again.type = 'button';
  again.className = 'btn btn-outline btn-sm';
  again.textContent = 'Check again';
  again.addEventListener('click', () => location.reload());
  card.append(again);
  mount.append(card);
}

function showReport(data) {
  const report = data.report;
  const s = report.summary || {};
  const card = document.createElement('div');
  card.className = 'results-card scan-result';
  const title = data.product === 'domain_audit' ? `Domain Audit: ${data.hostname}` : `Page Report: ${data.hostname}`;
  card.append(text('h2', title));
  card.append(text('p', `Tested against ${report.standard || 'WCAG 2.2 AA'}${report.scannedAt ? ` on ${report.scannedAt.slice(0, 10)}` : ''}.`));
  if (report.pagesScanned !== undefined) card.append(text('p', `Pages scanned: ${report.pagesScanned}${report.pagesFailed ? ` (${report.pagesFailed} failed to load)` : ''}.`));
  const tiles = document.createElement('ul');
  tiles.className = 'scan-result-sev';
  for (const [key, name] of [['critical', 'Critical'], ['serious', 'Serious'], ['moderate', 'Moderate'], ['minor', 'Minor']]) {
    const li = document.createElement('li');
    li.dataset.sev = key;
    const strong = document.createElement('strong');
    strong.textContent = String(s[key] || 0);
    const span = document.createElement('span');
    span.textContent = name;
    li.append(strong, span);
    tiles.append(li);
  }
  card.append(tiles);
  if (report.score !== undefined) card.append(text('p', `Score: ${report.score} / 100. Automated testing covers part of the standard, so review the manual checks too.`));
  const list = document.createElement('ol');
  list.className = 'scan-result-list';
  for (const issue of report.issues || []) {
    const li = document.createElement('li');
    li.dataset.sev = issue.impact;
    const main = document.createElement('div');
    main.className = 'scan-result-main';
    const strong = document.createElement('strong');
    strong.textContent = issue.title;
    const tags = document.createElement('span');
    tags.className = 'scan-teaser-tags';
    for (const id of ownerLabels(issue, issue.url || report.url || data.url || '')) {
      const tag = document.createElement('span');
      tag.className = `tag tag-owner tag-owner-${id}`;
      tag.title = OWNER_LABELS[id].hint;
      tag.textContent = OWNER_LABELS[id].text;
      tags.append(tag);
    }
    const meta = document.createElement('span');
    meta.className = 'scan-result-meta';
    const parts = [];
    if (issue.count) parts.push(`${issue.count} element${issue.count === 1 ? '' : 's'}`);
    if (issue.pagesAffected) parts.push(`${issue.pagesAffected} page${issue.pagesAffected === 1 ? '' : 's'}`);
    if (issue.wcag && issue.wcag.length) parts.push(`WCAG ${issue.wcag.map((c) => `${c.sc} ${c.name}`).join(', ')}`);
    meta.textContent = parts.join(' · ');
    main.append(strong, tags, meta);
    li.append(main);
    if (issue.fix) {
      const fix = document.createElement('p');
      fix.className = 'scan-teaser-fix';
      const b = document.createElement('strong');
      b.textContent = 'Fix: ';
      const span = document.createElement('span');
      span.textContent = issue.fix;
      fix.append(b, span);
      li.append(fix);
    }
    if (issue.samples && issue.samples.length) {
      const pre = document.createElement('pre');
      pre.className = 'scan-teaser-code';
      const code = document.createElement('code');
      code.textContent = issue.samples.join('\n');
      pre.append(code);
      li.append(pre);
    }
    if (issue.helpUrl) {
      const a = link(issue.helpUrl, 'Read the guidance');
      a.rel = 'noopener noreferrer';
      a.target = '_blank';
      li.append(a);
    }
    list.append(li);
  }
  card.append(list);
  const actions = document.createElement('div');
  actions.className = 'scan-teaser-actions';
  if (data.pdfUrl) {
    const form = document.createElement('form');
    form.className = 'scan-help-form';
    const checkLabel = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.name = 'whiteLabel';
    checkLabel.append(check, document.createTextNode(' White-label this PDF'));
    const nameLabel = document.createElement('label');
    nameLabel.htmlFor = 'report-agency';
    nameLabel.textContent = 'Agency or client name';
    const name = document.createElement('input');
    name.id = 'report-agency';
    name.name = 'agency';
    name.type = 'text';
    name.maxLength = 80;
    name.placeholder = 'Northwind Studio';
    name.autocomplete = 'organization';
    const download = document.createElement('a');
    download.className = 'btn btn-accent btn-sm';
    download.textContent = 'Download the PDF report';
    download.href = data.pdfUrl;
    const hint = document.createElement('p');
    hint.className = 'scan-cta-note';
    hint.textContent = 'White-label replaces the AccessBell wordmark in the PDF title with this name. There is no logo upload. The findings and the compliance note stay the same.';
    download.addEventListener('click', (e) => {
      if (!check.checked) return;
      const agency = name.value.trim();
      if (agency.length < 2) {
        e.preventDefault();
        hint.textContent = 'Enter an agency or client name of at least 2 characters, or turn white-label off.';
        name.focus();
        return;
      }
      const u = new URL(data.pdfUrl, location.origin);
      u.searchParams.set('whiteLabel', '1');
      u.searchParams.set('agency', agency.slice(0, 80));
      download.href = `${u.pathname}${u.search}`;
    });
    form.append(checkLabel, nameLabel, name, download, hint);
    actions.append(form);
  }
  const printBtn = document.createElement('button');
  printBtn.type = 'button';
  printBtn.className = 'btn btn-outline btn-sm';
  printBtn.textContent = 'Print or save this page as PDF';
  printBtn.addEventListener('click', () => window.print());
  actions.append(printBtn);
  card.append(actions);
  card.append(data.product === 'domain_audit' ? auditProOffer(data) : monitorOffer(data.hostname));
  card.append(text('p', 'This report records automated findings. Some checks need a person, and no tool can guarantee legal compliance on its own. See our disclaimer.', 'scan-cta-note'));
  // The mount still holds "Loading your report…". Replace it, or the page looks stuck.
  mount.replaceChildren();
  mount.append(card);
}

// Google Ads Purchase: Stripe sends buyers back to /report (no token in the URL),
// so confirm the checkout started in this browser is paid, then send it once.
const PRICES = { domain_audit: 79, page_report: 19 };
function sendPurchase(t, product) {
  trackPurchase(`ot-${t}`, PRICES[product] || 0, { kind: 'one_time', product });
  clearPendingCheckout();
}
async function trackPendingPurchase() {
  const p = pendingCheckout();
  if (!p || p.kind !== 'one_time' || !/^[a-f0-9]{32}$/i.test(p.token || '')) return;
  for (let i = 0; i < 6; i += 1) {
    try {
      const r = await fetch(`/api/one-time-report?token=${p.token.toLowerCase()}`, { credentials: 'same-origin' });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.status === 'paid') return sendPurchase(p.token.toLowerCase(), d.product || p.product);
    } catch { /* retry */ }
    await new Promise((ok) => setTimeout(ok, 5000)); // the webhook may land a few seconds after the redirect
  }
}

async function main() {
  if (!/^[a-f0-9]{32}$/i.test(token)) {
    showTokenForm('');
    trackPendingPurchase();
    return;
  }
  mount.replaceChildren(text('p', 'Loading your report…'));
  let res;
  for (let attempt = 0; attempt < 3 && !res; attempt += 1) {
    try {
      res = await fetch(`/api/one-time-report?token=${token.toLowerCase()}`, { credentials: 'same-origin', signal: AbortSignal.timeout(30000) });
      if (res.status >= 500) res = null; // transient server error: retry
    } catch {
      res = null;
    }
    if (!res && attempt < 2) await new Promise((ok) => setTimeout(ok, 1500 * (attempt + 1)));
  }
  if (!res) {
    showLoadFailed();
    return;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    showTokenForm('That report link was not recognized. Check the token from your email and try again.');
    return;
  }
  const pend = pendingCheckout();
  if (data.status === 'paid' && pend?.kind === 'one_time' && pend.token?.toLowerCase() === token.toLowerCase()) sendPurchase(token.toLowerCase(), data.product);
  if (data.status !== 'paid') {
    showTokenForm('This report has not been paid for yet. Finish checkout from the email link, then open the report again.');
    return;
  }
  if (data.delivery !== 'ready' || !data.report) {
    showPending(data.product, data.hostname, data.delivery);
    return;
  }
  showReport(data);
}

main();
