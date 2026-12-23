# Indexing queue

Pages waiting for a manual Google Search Console request. Each growth run: resubmit `/sitemap.xml`, run URL Inspection → Request Indexing on that day's new page first, then spend the rest of the ~10/day quota on this backlog, oldest first. Mark each row `requested` with the date, or `indexed` once URL Inspection says "URL is on Google".

Statuses: `queued` → `requested` → `indexed` (or `error` with a note).

Last run (2026-12-23): no Search Console pull of sitemap or URL Inspection this run. Search Console performance for `/blog/ada-website-lawsuits-by-industry` was queried for Nov 25–Dec 22. Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-22): no Search Console pull of sitemap or URL Inspection this run. Search Console performance for `/blog/digital-accessibility-platforms` was queried for Nov 24–Dec 22. Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-21): sitemap resubmitted (API 204); Google re-downloaded it with 351 submitted URLs (was 478, after 128 noindexed platform standard-variant pages were removed). URL Inspection only; Request Indexing is not available through the API connector. `/blog/vpat-accessibility-conformance-report` = "URL is unknown to Google". `/tools/pdf-accessibility-checker` = "Submitted and indexed", last crawl 2026-11-25 (needs a manual recrawl request for the new title). Request these by hand in Search Console, newest first, then the backlog below.

Last run (2026-12-17): no Search Console pull this run. The figures below are the ones already recorded in `docs/growth-log.md`. Sitemap and URL Inspection were not run. Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-15): sitemap resubmitted (API 204). URL Inspection only; Request Indexing is not available through the API connector. `/resources/drupal-accessibility-checklist` = "URL is unknown to Google". `/comparisons/accessibe-vs-accessbell` = "Submitted and indexed", last crawl 2026-11-22 (needs a manual recrawl request for the new title). `/resources/wordpress-accessibility-checklist` (Dec 14) = "Discovered – currently not indexed". Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-14): sitemap resubmitted (API 204). URL Inspection only; Request Indexing is not available through the API connector. `/resources/wordpress-accessibility-checklist` = "URL is unknown to Google". `/blog/best-website-accessibility-testing-software` = "Submitted and indexed", last crawl 2026-11-17 (needs a manual recrawl request for the new title). Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-13): sitemap resubmitted (API 204). URL Inspection only; Request Indexing is not available through the API connector. `/blog/accessibility-overlay-lawsuits` = "URL is unknown to Google". `/blog/we-tested-10-accessibility-checker-tools` = "Submitted and indexed", last crawl 2026-09-29 (needs a manual recrawl request for the new title). Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-12): sitemap resubmitted (API 204). URL Inspection only; Request Indexing is not available through the API connector. `/resources/bigcommerce-accessibility-checklist` = "URL is unknown to Google". `/blog/ada-website-compliance-guide` = "Submitted and indexed", last crawl 2026-11-13 (needs a manual recrawl request for the new title). Request these by hand in Search Console, newest first, then the backlog below.

Previous run (2026-12-09): sitemap resubmitted (API 204). URL Inspection only; the API connector has no Request Indexing, so nothing was requested. `/resources/shopify-accessibility-checklist` = "URL is unknown to Google". `/blog/ada-lawsuit-what-to-do` = "Submitted and indexed", last crawl 2026-10-16 (needs a manual recrawl request for the new title). `/tools/ada-ramp-slope-calculator` = "Discovered – currently not indexed". Request these three by hand in Search Console, newest first.

Previous run (2026-11-26): sitemap resubmitted, 469 discovered pages. Confirmed indexed ("URL is on Google") on Nov 26 and removed from the table: `/blog/how-to-look-up-ada-lawsuits`, `/blog/ada-requirements-for-ramps`. `/tools/ada-ramp-slope-calculator` URL Inspection = "URL is unknown to Google"; Request Indexing returned "Quota Exceeded" (attempted 2026-11-26, kept queued, retry first next run). 0 Request Indexing succeeded, quota exceeded.

Previous run (2026-11-23): sitemap resubmitted, GSC showed 467 discovered pages (pre-refresh). Confirmed indexed ("URL is on Google") on Nov 23 and removed from the table: `/blog/ada-lawsuit-what-to-do`, `/blog/ada-website-lawsuits-by-industry`, `/blog/ada-lawsuits-2026`, `/blog/ada-lawsuit-process`. `/blog/how-to-look-up-ada-lawsuits` was "Discovered – currently not indexed"; Request Indexing succeeded Nov 23. 1 Request Indexing call used, no quota error.

Previous run (2026-11-20): sitemap resubmitted, 467 discovered; all 19 earlier backlog URLs confirmed indexed; Request Indexing hit "Quota Exceeded".

| URL | added | status | requested on | notes |
| --- | --- | --- | --- | --- |
| https://www.accessbell.co/blog/new-york-ada-website-lawsuits | 2026-12-23 | queued | | New page (Dec 23 growth run). Complements /state-accessibility-laws/new-york. |
| https://www.accessbell.co/blog/ada-website-lawsuits-by-industry | 2026-12-23 | queued | | Updated (Dec 23 growth run): retitled for ecommerce and fintech queries, Title III WCAG table, 3 FAQs. Page: 333 impr, 4 clicks, pos 18.0, 1.2% CTR (Nov 25 to Dec 22). Request a recrawl manually. |
| https://www.accessbell.co/blog/userway-alternative | 2026-12-22 | queued | | New page (Dec 22 growth run). Old URL had redirected to /comparisons/userway-vs-accessbell. |
| https://www.accessbell.co/blog/digital-accessibility-platforms | 2026-12-22 | queued | | Updated (Dec 22 growth run): retitled for monitoring and pricing, comparison table, 2 FAQs. Page: 193 impr, 0 clicks, pos 19.8 (Nov 24 to Dec 22). Request a recrawl manually. |
| https://www.accessbell.co/comparisons/userway-vs-accessbell | 2026-12-22 | queued | | Updated (Dec 22 growth run): inbound link to /blog/userway-alternative. |
| https://www.accessbell.co/blog/5-accessibe-alternatives | 2026-12-22 | queued | | Updated (Dec 22 growth run): inbound link to /blog/userway-alternative. |
| https://www.accessbell.co/blog/accessibility-overlay-lawsuits | 2026-12-22 | queued | | Updated (Dec 22 growth run): inbound link to /blog/userway-alternative. |
| https://www.accessbell.co/blog/vpat-accessibility-conformance-report | 2026-12-21 | queued | | New page (Dec 21 growth run). |
| https://www.accessbell.co/tools/pdf-accessibility-checker | 2026-12-21 | queued | | Updated (Dec 21 growth run): retitled for pdf accessibility checker (95 impr, pos 85.2), how-to-check section, 1 FAQ. Page: 290 impr, 0 clicks, pos 66.1 (Nov 22 to Dec 20). Request a recrawl manually. |
| https://www.accessbell.co/resources/webflow-accessibility-checklist | 2026-12-17 | queued | | New page (Dec 17 growth run). |
| https://www.accessbell.co/platforms/drupal | 2026-12-17 | queued | | Updated (Dec 17 growth run): retitled for "drupal accessibility" (76 impr, pos 53.0) and "drupal accessibility audit" (15 impr, pos 70–78). Page: 368 impr, 0 clicks, pos 64.2 (Nov 15–Dec 12, recorded in the Dec 15 log, not a fresh pull). Request a recrawl manually. |
| https://www.accessbell.co/resources/drupal-accessibility-checklist | 2026-12-15 | queued | | New page (Dec 15 growth run). |
| https://www.accessbell.co/comparisons/accessibe-vs-accessbell | 2026-12-15 | queued | | Updated (Dec 15 growth run): retitled for "accessibe pricing" / "accessibe alternatives", pricing and alternatives sections, 2 FAQs. Page: 392 impr, 0 clicks, pos 55.7 (Nov 15–Dec 12). Request a recrawl manually. |
| https://www.accessbell.co/resources/wordpress-accessibility-checklist | 2026-12-14 | queued | | New page (Dec 14 growth run). |
| https://www.accessbell.co/blog/best-website-accessibility-testing-software | 2026-12-14 | queued | | Updated (Dec 14 growth run): retitled for "web accessibility software" (40 impr, pos 52.0), types and cost sections, 2 FAQs. Page: 314 impr, 0 clicks, pos 40.2 (Nov 14–Dec 11). Request a recrawl manually. |
| https://www.accessbell.co/blog/accessibility-overlay-lawsuits | 2026-12-13 | queued | | New page (Dec 13 growth run). |
| https://www.accessbell.co/blog/we-tested-10-accessibility-checker-tools | 2026-12-13 | queued | | Updated (Dec 13 growth run): retitled for "accessibility testing tools" (113 impr, pos 51.7), tool-types and how-to-choose sections, 2 FAQs. Page: 539 impr, 1 click, pos 48.4 (Nov 13–Dec 10). Request a recrawl manually. |
| https://www.accessbell.co/resources/bigcommerce-accessibility-checklist | 2026-12-12 | queued | | New page (Dec 12 growth run). |
| https://www.accessbell.co/blog/ada-website-compliance-guide | 2026-12-12 | queued | | Updated (Dec 12 growth run): retitled for "ada compliance for websites" (116 impr, pos 77.5), requirements table, Domain Audit step, 4 FAQs. Page: 473 impr, 0 clicks, pos 78.9 (Nov 12–Dec 9). Request a recrawl manually. |
| https://www.accessbell.co/resources/woocommerce-accessibility-checklist | 2026-12-11 | queued | | New page (Dec 11 growth run). |
| https://www.accessbell.co/blog/best-ada-compliance-software-for-small-businesses | 2026-12-11 | queued | | Updated (Dec 11 growth run): title, meta, rule-checking section, how-to-choose checklist, accessiBe order, FAQs. 862 impr, 0 clicks, pos 56.1 (Nov 11–Dec 10). Request a recrawl manually. |
| https://www.accessbell.co/blog/website-accessibility-audit-cost | 2026-12-10 | queued | | New page (Dec 10 growth run). |
| https://www.accessbell.co/wcag/1-4-3-contrast-minimum | 2026-12-10 | queued | | Updated (Dec 10 growth run): new title, meta, quick-answer table, FAQs. 118 impr, pos 10.0, 0 clicks (Nov 12–Dec 9). Request a recrawl manually. |
| https://www.accessbell.co/resources/shopify-accessibility-checklist | 2026-12-09 | queued | | New page (Dec 9 growth run). Dec 9: URL Inspection = "URL is unknown to Google"; Request Indexing not available via API, request manually. |
| https://www.accessbell.co/blog/ada-lawsuit-what-to-do | 2026-12-09 | queued | | Updated (Dec 9 growth run): retitled for "ada compliance lawsuit" (33 impr, pos 14.6, Nov 8–Dec 6). Dec 9: "Submitted and indexed", last crawl 2026-10-16. Request a recrawl manually. |
| https://www.accessbell.co/tools/ada-ramp-slope-calculator | 2026-11-26 | queued | | New page (Nov 26 growth run). Supports /blog/ada-requirements-for-ramps (pos 11.1, 58 impr, 1 click, Oct 28–Nov 24). Nov 26: URL Inspection = "URL is unknown to Google"; Request Indexing returned "Quota Exceeded". Attempted 2026-11-26. Dec 9: "Discovered – currently not indexed". Retry first next run. |
