// Free accessibility checker: submits a URL to /api/scan, runs the checklist
// animation, then lists the issues found. No sign-up is needed to run it.
// The most severe issues are shown in full (failing code and fix) as a
// teaser; the full detail for every issue is what a one-time report adds.
// The next step after a free scan is a one-time Domain Audit ($79) for the
// whole site. Pro is the ongoing option: daily monitoring and fixes the user
// approves, such as alt text, button names and the page language. Nothing is
// applied until they approve it. A Page Report ($19) covers this page only.
// All data is inserted as text, never HTML.
import { trackFreeScan, gaEvent } from './shared/ads-conversions.js';
import { countLabel, explainIssue, SEVERITY_HINT, verdictFor, wcagSummary } from './shared/plain-issue.js';
import { el } from './shared/report-view.js';
import { pagesScanned, scannedText, fillScanProof } from './shared/scan-stats.js';
import { OWNER_LABELS, ownerLabels } from './shared/owner-priority.js';

export { verdictFor };

const forms = document.querySelectorAll('[data-scan-form]');
const section = document.getElementById('scan-results');
const mount = section?.querySelector('[data-results]');
let busy = false;

function normalizeUrl(raw) {
  let v = (raw || '').trim();
  if (!v) return { error: 'Enter a website address to check.' };
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v = 'https://' + v;
  let u;
  try {
    u = new URL(v);
  } catch {
    return { error: 'That does not look like a valid web address. Try something like example.com.' };
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return { error: 'Only http and https addresses can be checked.' };
  // Any domain extension is fine: .com, .co.uk, .site, .org, .com.au and so on.
  u.hostname = u.hostname.replace(/\.$/, '');
  if (!u.hostname.includes('.')) return { error: 'Enter a full domain name, such as example.com or example.co.uk.' };
  return { url: u.toString() };
}

function setError(form, message) {
  const box = document.getElementById(form.getAttribute('aria-describedby'));
  const input = form.elements.url;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  if (box) {
    box.textContent = message || '';
    box.hidden = !message;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** POST an optional email to /api/scan-lead, which stores it in app.scan_leads and emails the results. */
async function sendScanLead(email, url) {
  const res = await fetch('/api/scan-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, url }),
    credentials: 'same-origin',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not save your email.');
  return data;
}

// What the scan checks, shown while it runs. The engine runs every rule at
// once; the checklist is paced so people can see what is being tested.
const TARGETS = {
  wcag22: { label: 'WCAG 2.2 Level AA', v22: true },
  wcag21: { label: 'WCAG 2.1 Level AA' },
  ada: { label: 'ADA (WCAG 2.1 Level AA)' },
  section508: { label: 'Section 508 (WCAG 2.0 Level AA)', v20: true },
  en301549: { label: 'EN 301 549 (WCAG 2.1 Level AA)' },
};

function scanSteps(standard) {
  const t = TARGETS[standard] || TARGETS.wcag22;
  return [
    ['Loading the page the way a visitor sees it', 'Includes scripts, so the real page is checked'],
    ['Images and alternative text', 'WCAG 1.1.1'],
    ['Text color contrast', 'WCAG 1.4.3'],
    ['Form fields, labels and autocomplete', t.v20 ? 'WCAG 1.3.1, 3.3.2, 4.1.2' : 'WCAG 1.3.1, 1.3.5, 3.3.2, 4.1.2'],
    ['Link and button names', 'WCAG 2.4.4, 4.1.2'],
    ['Headings, landmarks and skip links', 'WCAG 1.3.1, 2.4.1'],
    ['Page title and language', 'WCAG 2.4.2, 3.1.1, 3.1.2'],
    ['Keyboard access and focusable content', 'WCAG 2.1.1'],
    ['ARIA roles, states and properties', 'WCAG 4.1.2'],
    [t.v22 ? 'Zoom, text spacing and touch target size' : t.v20 ? 'Zoom and text resizing' : 'Zoom and text spacing', t.v22 ? 'WCAG 1.4.4, 1.4.12, 2.5.8' : t.v20 ? 'WCAG 1.4.4' : 'WCAG 1.4.4, 1.4.12'],
    ['Video, audio and moving content', 'WCAG 1.2.2, 1.4.2, 2.2.2'],
    ['Sorting what we found by how much it blocks visitors', 'Your results are almost ready'],
  ];
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Animated checklist while the scan runs. Returns { finish, stop }. */
function showLoading(url, standard) {
  section.hidden = false;
  section.setAttribute('aria-busy', 'true');
  const steps = scanSteps(standard);
  const host = (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  })();
  const bar = el('span', { class: 'scan-bar-fill' });
  const items = steps.map(([title, note]) =>
    el('li', { class: 'scan-step' }, [
      el('span', { class: 'scan-step-icon', 'aria-hidden': 'true' }),
      el('span', { class: 'scan-step-text' }, [el('strong', { text: title }), el('small', { text: note })]),
      el('span', { class: 'visually-hidden', 'data-state': '', text: 'waiting' }),
    ]),
  );
  const count = el('span', { class: 'scan-count', text: `0 of ${steps.length} checks` });
  mount.replaceChildren(
    el('div', { class: 'results-card scan-panel' }, [
      el('div', { class: 'scan-head' }, [
        el('span', { class: 'spinner', 'aria-hidden': 'true' }),
        el('div', {}, [el('h2', { class: 'scan-title', text: `Scanning ${host}` }), el('p', { text: `Testing against ${(TARGETS[standard] || TARGETS.wcag22).label}` })]),
        count,
      ]),
      el('div', { class: 'scan-bar', 'aria-hidden': 'true' }, [bar]),
      el('ol', { class: 'scan-steps', 'aria-label': 'What we are checking' }, items),
      el('p', { class: 'visually-hidden', role: 'status' }, [`Scanning ${host}. This usually takes 10 to 30 seconds.`]),
    ]),
  );
  section.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });

  let done = 0;
  let stopped = false;
  const setState = (i, state) => {
    const li = items[i];
    if (!li) return;
    li.dataset.state = state;
    li.lastChild.textContent = state === 'done' ? 'checked' : state === 'active' ? 'checking' : 'waiting';
  };
  const progress = () => {
    bar.style.setProperty('width', `${Math.round((done / steps.length) * 100)}%`);
    count.textContent = `${done} of ${steps.length} checks`;
  };
  setState(0, 'active');
  // Tick through the checklist, holding on the last step until results arrive.
  const timer = setInterval(() => {
    if (stopped || done >= steps.length - 1) return;
    setState(done, 'done');
    done++;
    setState(done, 'active');
    progress();
  }, 1300);

  return {
    panel: mount.firstChild,
    /** Tick through every check but the last, which keeps spinning. */
    async toLastStep() {
      clearInterval(timer);
      const fast = reducedMotion() ? 0 : 90;
      while (done < steps.length - 1) {
        setState(done, 'done');
        done++;
        setState(done, 'active');
        progress();
        if (fast) await wait(fast);
      }
      if (!reducedMotion()) await wait(400);
    },
    stop() {
      stopped = true;
      clearInterval(timer);
    },
  };
}

function showFailure(message) {
  section.setAttribute('aria-busy', 'false');
  const heading = el('h2', { tabindex: '-1', text: 'We could not check that page' });
  mount.replaceChildren(el('div', { class: 'results-card' }, [el('div', { class: 'results-body' }, [heading, el('p', { text: message })])]));
  heading.focus({ preventScroll: true });
}

const plural = (n, word) => `${n.toLocaleString()} ${word}${n === 1 ? '' : 's'}`;
const SEVERITIES = [
  ['critical', 'Critical'],
  ['serious', 'Serious'],
  ['moderate', 'Moderate'],
  ['minor', 'Minor'],
];

/**
 * Trial signup link with the scanned domain carried through, so signup is
 * prefilled and the first monitored scan runs for this site. Keeps any
 * ?plan= picked earlier on this page's URL.
 */
export function trialHref(host) {
  const q = new URLSearchParams();
  if (host) q.set('domain', host.replace(/^www\./, ''));
  const plan = new URLSearchParams(location.search).get('plan');
  if (plan === 'annual' || plan === 'monthly') q.set('plan', plan);
  const qs = q.toString();
  return `/app/signup${qs ? `?${qs}` : ''}`;
}

/** Existing Domain Audit checkout. The form on that page prefills ?url=. */
function auditHref(url) {
  return `/solutions/domain-audit?url=${encodeURIComponent(url)}`;
}

function pageReportHref(url) {
  return `/solutions/page-report?url=${encodeURIComponent(url)}`;
}

const IMPACT_LABEL = { critical: 'Critical', serious: 'Serious', moderate: 'Moderate', minor: 'Minor' };
const URGENT = new Set(['critical', 'serious']);
const pageStarted = Date.now();

function ownerTags(issue, pageUrl) {
  return ownerLabels(issue, pageUrl).map((id) => {
    const meta = OWNER_LABELS[id];
    return el('span', { class: `tag tag-owner tag-owner-${id}`, title: meta.hint, text: meta.text });
  });
}

function scoreBlock(score) {
  if (!Number.isInteger(score)) return null;
  const band = score >= 90 ? 'high' : score >= 60 ? 'mid' : 'low';
  const ring = el('div', {
    class: 'score-ring scan-score-ring',
    'data-band': band,
    role: 'img',
    'aria-label': `Accessibility score ${score} out of 100`,
  }, [el('span', { 'aria-hidden': 'true', text: String(score) })]);
  ring.style.setProperty('--pct', String(score));
  return el('div', { class: 'scan-score' }, [
    ring,
    el('div', {}, [
      el('p', { class: 'scan-score-kicker', text: 'Accessibility Score' }),
      el('p', { class: 'scan-score-note', text: 'Out of 100, from the automated checks on this page. It is not a legal compliance score.' }),
    ]),
  ]);
}

/** The homepage hides dollar amounts. Prices stay on /pricing and the checkout pages. */
const showPrices = () => location.pathname !== '/';

/** Four next steps, side by side, right after the issue summary. */
function nextStepsStrip(trial, url, host, page) {
  const card = (mod, label, title, detail, action) =>
    el('li', { class: `scan-next-step${mod ? ` ${mod}` : ''}` }, [
      el('span', { class: 'scan-scope-label', text: label }),
      el('strong', { text: title }),
      el('span', { class: 'scan-next-step-detail', text: detail }),
      action,
    ]);
  return el('section', { class: 'scan-next-steps', 'aria-labelledby': 'scan-next-steps-title', 'data-cta-location': 'scan_next_steps' }, [
    el('h3', { id: 'scan-next-steps-title', text: 'Next steps' }),
    el('p', { class: 'scan-next-steps-lead', text: `This free scan is a 1-page preview of ${page}. Compare what each next step covers.` }),
    el('ul', { class: 'scan-next-steps-grid' }, [
      card('scan-next-step-current', 'Current', 'Free 1-Page Preview', `The results on this page for ${page}. No account.`, null),
      card(
        '',
        'One page',
        showPrices() ? '$19 Page Report' : 'Page Report',
        'Single-page PDF with every issue and the fix code. Does not renew.',
        el('a', { class: 'btn btn-outline btn-sm', href: pageReportHref(url), text: showPrices() ? 'Get the Page Report — $19' : 'Get the Page Report' }),
      ),
      card(
        'scan-next-step-primary',
        'Whole site, once',
        showPrices() ? '$79 Domain Audit' : 'Domain Audit',
        `Up to 500 pages on ${host}, one time, with a prioritized fix list. The scanned domain is filled in at checkout.`,
        el('a', { class: 'btn btn-accent btn-sm', href: auditHref(url), text: showPrices() ? `Audit ${host} — $79` : `Audit ${host}` }),
      ),
      card(
        '',
        'Keep checking',
        'Pro 3-Day Free Trial',
        showPrices() ? 'Continuous monitoring of up to 500 URLs, then $29/mo or $199/yr. Cancel before the trial ends and you will not be charged.' : 'Continuous monitoring after a 3-day free trial. Cancel before the trial ends and you will not be charged.',
        el('a', { class: 'btn btn-outline btn-sm', href: trial, text: 'Start 3-day free trial' }),
      ),
    ]),
  ]);
}

/** Domain Audit first, Pro second, Page Report as a smaller third option. */
function pathSplit(trial, url, { compact = false, help = false } = {}) {
  const offers = el('div', { class: 'scan-offers' }, [
    el('div', { class: compact ? 'scan-paths scan-paths-compact' : 'scan-paths' }, [
      el('div', { class: 'scan-path scan-path-primary' }, [
        el('span', { class: 'scan-scope-label', text: 'Main next step' }),
        el('h3', { text: showPrices() ? 'Domain Audit — $79 one-time' : 'Domain Audit' }),
        compact
          ? null
          : el('p', { text: 'One-time full-site scan of up to 500 pages, with a prioritized fix list and report. No subscription.' }),
        el('a', { class: 'btn btn-accent', href: auditHref(url), text: showPrices() ? 'Get the Domain Audit — $79 one-time' : 'Get the Domain Audit' }),
      ]),
      el('div', { class: 'scan-path' }, [
        el('span', { class: 'scan-scope-label', text: 'Keep it fixed' }),
        el('h3', { text: 'Pro monitoring' }),
        compact
          ? null
          : el('p', { text: showPrices() ? 'Ongoing scans of up to 500 URLs, email alerts, and fixes you approve, such as alt text, button names and the page language. Nothing is applied until you approve it. This is not an overlay. 3-day free trial, then $29 per domain per month or $199 per year.' : 'Ongoing scans of up to 500 URLs, email alerts, and fixes you approve, such as alt text, button names and the page language. Nothing is applied until you approve it. This is not an overlay. 3-day free trial, then a monthly or yearly plan.' }),
        el('a', { class: 'btn btn-outline', href: trial, text: 'Start 3-day free trial' }),
      ]),
    ]),
    el('p', { class: 'scan-offer-tertiary' }, [
      'One page only? A ',
      el('a', { href: pageReportHref(url), text: showPrices() ? 'Page Report is $19' : 'Page Report' }),
      ' for this page. No account, and it does not renew.',
    ]),
    help ? helpPath(url) : null,
  ]);
  return offers;
}

/** A note to the existing contact form. AccessBell does not staff a remediation team. */
function helpPath(url) {
  const note = el('p', { class: 'scan-help-note', role: 'status', hidden: true });
  const form = el('form', { class: 'scan-help-form' }, [
    el('label', { for: 'scan-help-email', text: 'Email' }),
    el('input', {
      id: 'scan-help-email',
      name: 'email',
      type: 'email',
      autocomplete: 'email',
      required: true,
      maxlength: 254,
      placeholder: 'you@example.com',
    }),
    el('button', { type: 'submit', class: 'btn btn-outline', text: "I'd rather have help" }),
    el('p', { class: 'scan-lead-consent' }, ['Sending this agrees we may reply about a quote or a partner introduction, as described in the ', el('a', { href: '/privacy', text: 'Privacy Policy' }), '.']),
    note,
  ]);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const email = (form.elements.email.value || '').trim();
    if (!email.includes('@')) {
      note.textContent = 'Enter a valid email address.';
      note.hidden = false;
      form.elements.email.focus();
      return;
    }
    button.disabled = true;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Website owner',
          email,
          company: '',
          site: url,
          topic: 'help',
          plan: '',
          domains: '',
          message: `I would rather have help with the accessibility issues on ${url}. Please reply about a quote or a partner introduction. I understand AccessBell does not staff a remediation team and this is not legal help.`,
          website: '',
          consent: true,
          elapsedMs: Date.now() - pageStarted,
        }),
        credentials: 'same-origin',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not send that note.');
      note.textContent = 'Sent. We will reply within one business day. This is not a promise of remediation or a legal outcome.';
      button.remove();
      form.elements.email.setAttribute('readonly', '');
    } catch (err) {
      note.textContent = err.message || 'Could not send that note. You can also use the contact page.';
      button.disabled = false;
    } finally {
      note.hidden = false;
    }
  });
  return el('div', { class: 'scan-help-block' }, [
    el('h3', { text: "I'd rather have help" }),
    el('p', { text: 'AccessBell does not staff a remediation team and does not guarantee a legal outcome. Leave your email and we will reply about a quote or whether a partner introduction is available.' }),
    form,
    el('p', { class: 'scan-path-alt' }, ['Or ', el('a', { href: `/contact?topic=help&site=${encodeURIComponent(url)}`, text: 'use the contact form' }), '.']),
  ]);
}

// What an unresolved issue can cost. Every figure is published and linked; there is no
// reliable public "average" settlement, so these are ranges and counts, not a prediction.
const RISK_STATS = [
  { value: '$5,000–$20,000', text: 'What ADA website lawsuits commonly settle for, before your own legal fees', source: 'Accessible.org', href: 'https://accessible.org/ada-website-compliance-lawsuit-settlement-amounts/' },
  { value: '$4,000+', text: 'Minimum damages per violation in California under the Unruh Civil Rights Act', source: 'Cal. Civ. Code § 52', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=52.' },
  { value: '5,006', text: 'Federal ADA Title III lawsuits filed in the first half of 2026', source: 'Seyfarth Shaw', href: 'https://www.adatitleiii.com/2026/09/2026-mid-year-report-ada-title-iii-federal-lawsuit-numbers-are-climbing/' },
  { value: '64%', text: 'Of companies sued in the first half of 2025 had annual revenue under $25 million', source: 'UsableNet', href: 'https://blog.usablenet.com/2025-midyear-accessibility-lawsuit-report-key-legal-trends' },
];

/** Shown when the page has critical or serious issues: what leaving them unfixed can cost. */
function riskPanel(urgent, url, trial) {
  if (!urgent) return null;
  return el('section', { class: 'scan-risk', 'aria-labelledby': 'scan-risk-title' }, [
    el('span', { class: 'scan-risk-kicker', text: 'Lawsuit risk' }),
    el('h3', { id: 'scan-risk-title', text: `${plural(urgent, 'issue')} on this page can show up in an ADA complaint` }),
    el('p', { text: 'Missing labels, buttons with no name, and pictures with no description come up often. What leaving them unfixed can cost:' }),
    el(
      'ul',
      { class: 'scan-risk-stats' },
      RISK_STATS.map((s) =>
        el('li', {}, [
          el('strong', { text: showPrices() ? s.value : s.value.replace(/\$[\d,]+(?:–\$[\d,]+)?\+?/g, 'See source') }),
          el('span', { text: showPrices() ? s.text : s.text.replace('under $25 million', 'under 25 million dollars') }),
          el('a', { class: 'scan-risk-source', href: s.href, rel: 'noopener noreferrer', target: '_blank' }, [`Source: ${s.source}`, el('span', { class: 'visually-hidden', text: ' (opens in a new tab)' })]),
        ]),
      ),
    ),
    el('div', { class: 'scan-risk-actions' }, [
      el('a', { href: auditHref(url), text: showPrices() ? 'Get a Domain Audit of the whole site — $79 one-time' : 'Get a Domain Audit of the whole site' }),
      el('a', { href: trial, text: 'Keep it fixed with Pro' }),
      el('a', { href: '/blog/ada-lawsuit-payouts', text: 'See what real ADA cases cost' }),
    ]),
    el('p', { class: 'scan-risk-note', text: 'Figures come from public sources and vary widely by case and state. They are not a prediction for your site and not legal advice.' }),
  ]);
}

/** Plain summary first, then the count and WCAG line. Technical title only when it adds jargon. */
function issueMain(issue) {
  const plain = explainIssue(issue);
  const wcag = wcagSummary(issue.wcag);
  const line = wcag.short ? `${countLabel(issue.count)} · ${wcag.short}` : countLabel(issue.count);
  const extra = wcag.full && wcag.full !== wcag.short;
  return {
    plain,
    node: el('div', { class: 'scan-result-main' }, [
      el('strong', { text: plain.name }),
      el('p', { class: 'scan-result-why', text: plain.why }),
      el('span', { class: 'scan-result-meta', title: extra ? wcag.full : undefined }, [
        line,
        extra ? el('span', { class: 'visually-hidden', text: ` Full list: ${wcag.full}.` }) : null,
      ]),
      plain.technical ? el('span', { class: 'scan-result-tech', text: plain.technical }) : null,
    ]),
  };
}

function failingCode(samples) {
  if (!samples || !samples.length) return null;
  return el('div', { class: 'scan-teaser-code-wrap' }, [
    el('p', { class: 'scan-teaser-code-label', text: 'Code that failed' }),
    el('pre', { class: 'scan-teaser-code' }, [el('code', { text: samples.join('\n') })]),
  ]);
}

/** The results list, then a prompt to start the trial for fixes and monitoring. */
function showResults(r, url, form, emailLead = null) {
  section.setAttribute('aria-busy', 'false');
  // The free scan tests one URL. Show which one: the domain plus any path.
  const { host, page } = (() => {
    try {
      const u = new URL(r.finalUrl || url);
      const path = u.pathname.replace(/\/+$/, '');
      return { host: u.hostname, page: u.hostname + path };
    } catch {
      return { host: url, page: url };
    }
  })();
  const total = r.summary?.issues || 0;
  const list = r.issues || [];
  const trial = trialHref(host);
  const v = verdictFor(r.summary);
  const owner = r.summary?.owner || {};
  const secondary = [
    `${(r.summary?.critical || 0).toLocaleString()} critical`,
    `${(owner.lawsuitCommon || 0).toLocaleString()} lawsuit-common`,
  ];
  if (owner.blocksCheckout) secondary.push(`${owner.blocksCheckout.toLocaleString()} blocking checkout`);
  const biggest = list.reduce((n, i) => Math.max(n, i.count || 0), 0);
  const proofCount = el('span', { class: 'scan-proof-count', hidden: true });
  pagesScanned().then((n) => {
    if (n) {
      proofCount.textContent = scannedText(n) + ' · ';
      proofCount.hidden = false;
    }
  });
  const tiles = total
    ? el(
        'ul',
        { class: 'scan-result-sev', 'aria-label': 'How serious the issues are. Critical blocks some visitors, serious means hard to use, moderate gets in the way, and minor is a small snag.' },
        SEVERITIES.map(([key, name]) =>
          el('li', { 'data-sev': key }, [el('strong', { text: String(r.summary[key] || 0) }), el('span', { text: name }), el('small', { text: SEVERITY_HINT[key] })]),
        ),
      )
    : null;
  const verdict = el('div', { class: `scan-verdict scan-verdict-${v.tone}` }, [
    scoreBlock(r.score),
    el('p', { class: 'scan-score-secondary', text: secondary.join(' · ') }),
    el('p', { class: 'scan-verdict-text' }, [el('strong', { text: v.text })]),
    tiles,
    el('p', { class: 'scan-proof' }, [proofCount, `A Domain Audit covers up to 500 pages on ${host} once, with a prioritized fix list. Pro then keeps it fixed with scheduled scans and fixes you approve, such as alt text and button names. Nothing is applied until you approve it. This is not an overlay.`]),
    biggest > 1
      ? el('p', { class: 'scan-pattern', text: `The same pattern shows up ${biggest.toLocaleString()} times on this page. A Domain Audit groups that pattern across the site, so one template fix can clear every page that uses it.` })
      : el('p', { class: 'scan-pattern', text: 'When the same component fails on many pages, a Domain Audit groups it. One template fix can clear every page that shares it.' }),
  ]);
  const label = r.standard?.label || 'WCAG';
  const heading = el('h2', { id: 'scan-result-title', tabindex: '-1', text: total ? `${plural(total, 'issue')} on ${page}` : `No automatic issues on ${page}` });
  const kinds = `${list.length.toLocaleString('en-US')} ${list.length === 1 ? 'kind of problem' : 'kinds of problems'}`;
  const lead = total ? `${kinds}, checked against ${label}.` : `Checked against ${label}. Automatic checks do not cover the whole standard.`;
  // One clean page says nothing about the rest of the domain.
  const again = el('button', { type: 'button', class: 'btn btn-outline btn-sm', text: 'Scan another URL' });
  again.addEventListener('click', () => {
    const input = (form || forms[0])?.elements.url;
    if (!input) return;
    input.value = '';
    input.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
    input.focus({ preventScroll: true });
  });
  const scope = el('div', { class: 'scan-scope' }, [
    el('p', { class: 'scan-scope-title' }, [el('strong', { text: 'You checked 1 page, not the whole site.' })]),
    el('div', { class: 'scan-scope-compare scan-scope-compare-3' }, [
      el('div', { class: 'scan-scope-col' }, [
        el('span', { class: 'scan-scope-label', text: 'Free scan' }),
        el('strong', { text: '1 page' }),
        el('span', { text: `Only ${page}` }),
      ]),
      el('div', { class: 'scan-scope-col scan-scope-audit' }, [
        el('span', { class: 'scan-scope-label', text: 'Domain Audit' }),
        el('strong', { text: 'The whole site, once' }),
        el('span', { text: showPrices() ? `$79 one-time for up to 500 pages on ${host}, with a prioritized fix list` : `Up to 500 pages on ${host}, with a prioritized fix list` }),
      ]),
      el('div', { class: 'scan-scope-col' }, [
        el('span', { class: 'scan-scope-label', text: 'Keep it fixed' }),
        el('strong', { text: 'Pro monitoring' }),
        el('span', { text: `Those pages on ${host}, checked every day` }),
      ]),
    ]),
    el('p', { text: 'Checkout, forms, and other pages can have problems this page does not. The Domain Audit checks them once and returns a prioritized fix list. Pro checks them every day, and you can apply the fixes you approve.' }),
    el('div', { class: 'scan-scope-actions' }, [
      el('a', { class: 'btn btn-accent', href: auditHref(url), text: showPrices() ? 'Get the Domain Audit — $79 one-time' : 'Get the Domain Audit' }),
      el('a', { class: 'btn btn-outline', href: trial, text: 'Keep it fixed with Pro' }),
      again,
    ]),
    el('p', { class: 'scan-cta-note' }, [
      showPrices()
        ? 'The Domain Audit is $79 once. Pro is a 3-day free trial, then $29 per domain per month or $199 per year. Cancel before the trial ends and you will not be charged. '
        : 'The Domain Audit is a one-time full-site scan. Pro is a 3-day free trial, then a monthly or yearly plan. Cancel before the trial ends and you will not be charged. ',
      el('a', { href: auditHref(url), text: `Get the Domain Audit for ${host}` }),
      '.',
    ]),
  ]);
  const rows = list.length
    ? el(
        'ol',
        { class: 'scan-result-list' },
        list.map((i) => {
          const main = issueMain(i);
          return el('li', { 'data-sev': i.impact }, [
            main.node,
            el('div', { class: 'scan-result-side' }, [
              el('span', { class: `tag tag-${i.impact}`, text: IMPACT_LABEL[i.impact] || i.impact }),
              ...ownerTags(i, r.finalUrl || url),
              // The most urgent problems get a direct route to a plan that fixes them.
              URGENT.has(i.impact)
                ? el('a', { class: 'scan-fix-link', href: auditHref(url) }, ['Get the Domain Audit', el('span', { class: 'visually-hidden', text: showPrices() ? `: ${main.plain.name}. One-time $79 full-site scan of ${host} with a prioritized fix list.` : `: ${main.plain.name}. One-time full-site scan of ${host} with a prioritized fix list.` })])
                : null,
            ]),
          ]);
        }),
      )
    : null;
  const moreCount = (r.summary.rulesFailed || 0) - list.length;
  const more = moreCount > 0 ? el('p', { class: 'scan-result-more', text: `Plus ${moreCount} more ${moreCount === 1 ? 'kind of problem' : 'kinds of problems'} not shown in this list.` }) : null;
  const issues = rows ? el('div', { class: 'scan-issues' }, [el('h3', { text: 'What we found' }), rows, more]) : null;
  // Teaser: the most severe issues in full, failing code and fix included.
  // Everything else stays names-only; the full detail is what the reports sell.
  const teaser = (r.teaser || []).length
    ? el('section', { class: 'scan-teaser', 'aria-labelledby': 'scan-teaser-title' }, [
        el('span', { class: 'scan-teaser-kicker', text: 'The biggest problems' }),
        el('h3', { id: 'scan-teaser-title', text: 'What is wrong, and how to fix it' }),
        el('p', { text: 'The most serious issues, with the code and a fix. A Domain Audit lists the rest of the site the same way. Pro then lets you apply fixes you approve, such as alt text and button names.' }),
        el(
          'ol',
          { class: 'scan-teaser-list' },
          r.teaser.map((i) =>
            el('li', { 'data-sev': i.impact }, [
              issueMain(i).node,
              el('span', { class: 'scan-teaser-tags' }, [
                el('span', { class: `tag tag-${i.impact}`, text: IMPACT_LABEL[i.impact] || i.impact }),
                ...ownerTags(i, r.finalUrl || url),
              ]),
              failingCode(i.samples),
              i.fix ? el('p', { class: 'scan-teaser-fix' }, [el('strong', { text: 'What to change: ' }), el('span', { text: i.fix })]) : null,
              i.helpUrl ? el('a', { href: i.helpUrl, rel: 'noopener noreferrer', target: '_blank', text: 'Read the guidance' }) : null,
            ]),
          ),
        ),
        el('div', { class: 'scan-teaser-actions' }, [
          el('a', { class: 'btn btn-accent', href: auditHref(url), text: showPrices() ? 'Get the Domain Audit — $79 one-time' : 'Get the Domain Audit' }),
          el('a', { class: 'btn btn-outline', href: trial, text: 'Keep it fixed with Pro' }),
        ]),
        el('p', { class: 'scan-offer-tertiary' }, [
          el('a', { href: pageReportHref(url), text: showPrices() ? 'Page Report — $19 for this page' : 'Page Report for this page' }),
          ' · ',
          el('a', { href: `/contact?topic=help&site=${encodeURIComponent(url)}`, text: "I'd rather have help" }),
        ]),
      ])
    : null;
  // Email capture shown with the results, never a gate in front of them.
  // Submitting stores the address (app.scan_leads) and emails a summary of
  // these results right away; follow-ups carry a one-click unsubscribe.
  const leadNote = el('p', { class: 'scan-lead-note', role: 'status', hidden: true });
  const leadForm = el('form', { class: 'scan-lead scan-lead-prominent', 'aria-labelledby': 'scan-lead-title' }, [
    el('h3', { id: 'scan-lead-title', text: 'Email me these results' }),
    el('p', { text: 'A copy of this summary, with links to the fixes. Free, and no account needed.' }),
    el('label', { for: 'scan-lead-email', text: 'Email' }),
    el('input', { id: 'scan-lead-email', name: 'email', type: 'email', autocomplete: 'email', required: true, maxlength: 254, placeholder: 'you@example.com', 'aria-describedby': 'scan-lead-consent' }),
    el('button', { type: 'submit', class: 'btn btn-outline btn-sm', text: 'Email me my results' }),
    el('p', { id: 'scan-lead-consent', class: 'scan-lead-consent', text: "We'll email your results and occasional follow-ups; unsubscribe anytime." }),
    leadNote,
  ]);
  const input0 = leadForm.elements.email;
  const leadDone = (email, data) => {
    leadNote.textContent = data.emailed === false ? `Saved. Your results email to ${email} is on its way shortly.` : `Sent. Check ${email} for your results.`;
    leadForm.querySelector('button[type="submit"]')?.remove();
    input0.setAttribute('readonly', '');
    leadNote.hidden = false;
  };
  // The visitor already gave an email on the scan form: show its status instead of asking again.
  if (emailLead?.email) {
    input0.value = emailLead.email;
    const preButton = leadForm.querySelector('button[type="submit"]');
    if (preButton) preButton.disabled = true;
    leadNote.textContent = `Emailing your results to ${emailLead.email}…`;
    leadNote.hidden = false;
    emailLead.promise.then((out) => {
      if (out.ok) leadDone(emailLead.email, out.data);
      else {
        leadNote.textContent = out.error || 'Could not save your email. Please try again.';
        leadNote.hidden = false;
        if (preButton) preButton.disabled = false;
      }
    });
  }
  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = leadForm.querySelector('button[type="submit"]');
    const input = leadForm.elements.email;
    const email = (input.value || '').trim();
    if (!EMAIL_RE.test(email)) {
      leadNote.textContent = 'Enter a valid email address.';
      leadNote.hidden = false;
      input.focus();
      return;
    }
    button.disabled = true;
    gaEvent('scan_email_capture', { capture_location: 'scan_results' });
    try {
      const data = await sendScanLead(email, url);
      leadDone(email, data);
    } catch (err) {
      leadNote.textContent = err.message || 'Could not save your email. Please try again.';
      button.disabled = false;
      leadNote.hidden = false;
    }
  });
  const cta = el('div', { class: 'scan-cta' }, [
    el('h3', { text: total ? 'Get a Domain Audit of the whole site' : 'Check the rest of the site with a Domain Audit' }),
    el('ul', {}, [
      el('li', { text: 'One-time full-site scan of up to 500 pages, with a prioritized fix list and report' }),
      el('li', { text: 'Issues grouped by rule, so one template fix can clear many pages' }),
      el('li', { text: 'A PDF evidence pack and a dated good-faith summary' }),
      el('li', { text: 'To keep it fixed, Pro monitors the domain and applies fixes you approve. Nothing is applied until you approve it. This is not an overlay.' }),
    ]),
    pathSplit(trial, url, { compact: true, help: true }),
    el('p', { class: 'scan-cta-note' }, [showPrices() ? 'Domain Audit is $79 one-time. Pro is a 3-day free trial, then $29/mo or $199/year per domain. Cancel anytime. 14-day money-back guarantee on the first Pro charge. Already subscribed? ' : 'The Domain Audit is a one-time full-site scan. Pro is a 3-day free trial, then a monthly or yearly plan. Cancel anytime. 14-day money-back guarantee on the first Pro charge. Already subscribed? ', el('a', { href: '/app/login', text: 'Log in to your dashboard' }), '.']),
  ]);
  mount.replaceChildren(
    el('div', { class: 'results-card scan-result', role: 'region', 'aria-labelledby': 'scan-result-title' }, [
      el('div', { class: 'scan-result-head' }, [el('span', { class: 'scan-result-kicker', text: 'Free scan results' }), heading, el('p', { text: lead })]),
      verdict,
      nextStepsStrip(trial, url, host, page),
      scope,
      riskPanel((r.summary?.critical || 0) + (r.summary?.serious || 0), url, trial),
      leadForm,
      issues,
      teaser,
      cta,
    ]),
  );
  heading.focus({ preventScroll: true });
  mount.firstChild.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

fillScanProof();

for (const form of forms) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy || !mount) return;
    const parsed = normalizeUrl(form.elements.url.value);
    if (parsed.error) {
      setError(form, parsed.error);
      form.elements.url.focus();
      return;
    }
    setError(form, null);
    // Optional "Email me the results" field. Blank: nothing changes. Filled but
    // invalid: point it out before scanning so the address is not silently lost.
    const emailInput = form.elements.email;
    const leadEmail = (emailInput?.value || '').trim();
    if (leadEmail && (!EMAIL_RE.test(leadEmail) || leadEmail.length > 254)) {
      setError(form, 'That email address does not look right. Fix it, or clear it to scan without an email.');
      emailInput.focus();
      return;
    }
    busy = true;
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    const scan = showLoading(parsed.url, form.elements.standard.value);
    gaEvent('scan_submit', { scan_standard: form.elements.standard.value, form_id: form.id || '' });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: parsed.url, standard: form.elements.standard.value, source: location.pathname }),
        credentials: 'same-origin',
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'The scan could not be completed. Please try again.');
      await scan.toLastStep();
      let lead = null;
      if (leadEmail) {
        gaEvent('scan_email_capture', { capture_location: 'scan_form' });
        lead = { email: leadEmail, promise: null };
        lead.promise = sendScanLead(leadEmail, parsed.url).then(
          (d) => ({ ok: true, data: d }),
          (err) => ({ ok: false, error: err.message }),
        );
      }
      showResults(data, parsed.url, form, lead);
      trackFreeScan();
      gaEvent('scan_complete', { scan_standard: form.elements.standard.value, critical_serious: (data.summary?.critical || 0) + (data.summary?.serious || 0) });
    } catch (err) {
      scan.stop();
      showFailure(err.name === 'AbortError' ? 'The page took too long to respond. Please try again later.' : err.message);
    } finally {
      clearTimeout(timer);
      busy = false;
      button.disabled = false;
    }
  });
}
