// Google Ads conversion events (tag AW-18266125976, loaded by GoogleTag.astro +
// /js/gtag-config.js). Each conversion is sent at most once per transaction id,
// remembered in localStorage, so refreshes and revisits never double count.
// Google Ads also dedupes on transaction_id server-side.
//
// The same moments are also sent to Google Analytics 4 (G-9D58JPR6ZV) as named
// events, so GA4 can count them as key events: scan_submit, scan_complete,
// begin_checkout, trial_start and purchase (GA4 ecommerce, with transaction_id).
// Clicks on the money links (domain_audit_click, page_report_click,
// pro_trial_click, pricing_click) are sent site-wide by /js/gtag-config.js.
const SEND_TO = {
  purchase: 'AW-18266125976/fiRTCJn_mLIdEJjt-4VE',
  trial: 'AW-18266125976/3bS7CJz_mLIdEJjt-4VE',
  freeScan: 'AW-18266125976/n2yJCJ__mLIdEJjt-4VE',
};
const PENDING_KEY = 'ab_pending_checkout';
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* storage blocked */ } },
};

const GA4_ID = 'G-9D58JPR6ZV';
const gtagFn = () => window.gtag || function () { (window.dataLayer = window.dataLayer || []).push(arguments); };

/** One GA4 event. Never throws: analytics must not break a scan or a checkout. */
export function gaEvent(name, params = {}) {
  try {
    gtagFn()('event', name, { send_to: GA4_ID, ...params });
  } catch { /* analytics blocked */ }
}

/** What each product is called and costs in GA4 ecommerce events. */
const ITEMS = {
  domain_audit: { item_id: 'domain_audit', item_name: 'Domain Audit', price: 79 },
  page_report: { item_id: 'page_report', item_name: 'Page Report', price: 19 },
  monthly: { item_id: 'pro_monthly', item_name: 'Pro (monthly)', price: 29 },
  annual: { item_id: 'pro_annual', item_name: 'Pro (yearly)', price: 199 },
};
const itemFor = (info = {}) => ITEMS[info.kind === 'subscription' ? (info.plan === 'annual' ? 'annual' : 'monthly') : info.product];

function sendOnce(kind, id, params = {}) {
  if (!id) return false;
  const key = `ab_conv_${kind}_${id}`;
  if (store.get(key)) return false;
  store.set(key, String(Date.now()));
  gtagFn()('event', 'conversion', { send_to: SEND_TO[kind], transaction_id: String(id), ...params });
  return true;
}

/** Remember a checkout the visitor is about to start (called right before the Stripe redirect). */
export function rememberCheckout(info) {
  store.set(PENDING_KEY, JSON.stringify({ ...info, at: Date.now() }));
  const item = itemFor(info);
  gaEvent('begin_checkout', item ? { currency: 'USD', value: item.price, items: [{ ...item, quantity: 1 }] } : {});
}

/** The checkout started in this browser in the last 24 hours, if any. */
export function pendingCheckout() {
  try {
    const p = JSON.parse(store.get(PENDING_KEY) || 'null');
    if (p && Date.now() - p.at < 86400000) return p;
  } catch { /* ignore */ }
  store.del(PENDING_KEY);
  return null;
}
export const clearPendingCheckout = () => store.del(PENDING_KEY);

/** Purchase: Google Ads conversion plus a GA4 purchase event, both once per transaction id. */
export function trackPurchase(id, value, info) {
  const sent = sendOnce('purchase', id, { value, currency: 'USD' });
  if (sent) {
    const item = itemFor(info);
    gaEvent('purchase', { transaction_id: String(id), value, currency: 'USD', ...(item ? { items: [{ ...item, price: value, quantity: 1 }] } : {}) });
  }
  return sent;
}
/** Trial start: Google Ads conversion plus a GA4 trial_start event, once per account. */
export function trackTrial(id, value = 29, info) {
  const sent = sendOnce('trial', id, { value, currency: 'USD' });
  if (sent) gaEvent('trial_start', { value, currency: 'USD', plan: info?.plan === 'annual' ? 'annual' : 'monthly' });
  return sent;
}
/** One Free Scan conversion per browser session. */
export function trackFreeScan() {
  let sid;
  try {
    sid = sessionStorage.getItem('ab_scan_sid');
    if (!sid) { sid = `${Date.now()}-${Math.random().toString(36).slice(2)}`; sessionStorage.setItem('ab_scan_sid', sid); }
  } catch { sid = 'nostorage'; }
  return sendOnce('freeScan', sid);
}
