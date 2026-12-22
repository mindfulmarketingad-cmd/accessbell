// Google tag (gtag.js) configuration, loaded as a file because the site's
// Content-Security-Policy does not allow inline scripts.
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', 'AW-18266125976'); // Google Ads
gtag('config', 'G-9D58JPR6ZV'); // Google Analytics 4

// GA4 events for clicks on the links that lead to money pages, so GA4 can
// count them as key events: domain_audit_click, page_report_click,
// pro_trial_click and pricing_click. cta_location names the part of the page
// the link sits in (header, footer, a section id, or the scan results).
(function () {
  var EVENTS = [
    [/^\/solutions\/domain-audit\/?$/, 'domain_audit_click'],
    [/^\/solutions\/page-report\/?$/, 'page_report_click'],
    [/^\/app\/signup\/?$/, 'pro_trial_click'],
    [/^\/pricing\/?$/, 'pricing_click'],
  ];
  function where(a) {
    if (a.closest('[data-cta-location="scan_next_steps"]')) return 'scan_next_steps';
    if (a.closest('#scan-results, .scan-result')) return 'scan_results';
    var area = a.closest('[data-cta-location], header, footer, nav, aside, section[id], section, article');
    if (!area) return 'page';
    if (area.dataset && area.dataset.ctaLocation) return area.dataset.ctaLocation;
    var tag = area.tagName.toLowerCase();
    return area.id ? tag + '#' + area.id : (area.className && typeof area.className === 'string' ? tag + '.' + area.className.split(' ')[0] : tag);
  }
  document.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      for (var i = 0; i < EVENTS.length; i++) {
        if (EVENTS[i][0].test(url.pathname)) {
          gtag('event', EVENTS[i][1], {
            send_to: 'G-9D58JPR6ZV',
            link_url: url.pathname + url.search,
            link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100),
            cta_location: where(a),
            plan: url.searchParams.get('plan') || undefined,
          });
          return;
        }
      }
    } catch (err) { /* analytics must never break a click */ }
  }, true);
})();
