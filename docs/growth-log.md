# Growth log

A running record of shipped pages and conversion changes. One page and one site improvement per entry.

## 2026-12-09

**New page:** `/resources/shopify-accessibility-checklist` — Shopify Accessibility Checklist. A key-facts box (last updated December 9, 2026) quotes Shopify's own sources: the Help Center article "Accessibility for themes" (following its guidelines alone does not guarantee a fully accessible store; 4.5:1 body and button text, 3:1 for 24px+ text and for input borders and icons, 16px minimum body text, no justified text, links not by color alone and in the same tab, no autoplay), Shopify.dev's theme accessibility best practices (skip link, `aria-expanded` menus, cart drawers that hold and return focus, sale and regular prices told apart in screen-reader text, variant price changes announced with `aria-live`, 44 by 44 pixel touch targets), the Theme Store requirements (average Lighthouse accessibility score of 90 on benchmark content; 24 by 24 CSS pixel targets), Shopify's accessibility statement (merchants have complete control over their theme code) and the Shopify Checkout conformance report (VPAT 2.5, WCAG edition, March 2026), whose 13 "Partially Supports" Level A and AA rows are listed in a table that links to each criterion page, and whose legal disclaimer says merchants are responsible for ADA and EAA compliance. A 22-item tickable checklist (stored in the browser only), 5 FAQs (FAQPage schema), and the CTA order free scan → $79 Domain Audit → 3-day Pro trial ($29 per domain per month or $199 per year) → $19 Page Report. It is listed on the `/resources` hub, in `/sitemap.xml`, `/sitemap` and `/llms.txt`, and linked from `/platforms/shopify`, `/platforms/shopify/accessibility-checker`, `/resources/shopify-checkout-accessibility-study`, `/resources/wcag-2-2-checklist-for-online-stores` and `/blog/ada-lawsuit-what-to-do`. It links back to the hub (breadcrumb and related links).

**Site improvement:** GA4 events for the funnel. Until now only Google Ads conversions were sent (purchase, trial, free scan), so GA4 (G-9D58JPR6ZV) could not show where visitors drop off. Now `src/scripts/shared/ads-conversions.js` sends GA4 events with `send_to: G-9D58JPR6ZV`: `scan_submit` (scan form submitted, with the standard), `scan_complete` (results shown, with the critical + serious count), `begin_checkout` (right before the Stripe redirect, with the product, price and GA4 `items`), `trial_start` (once per account, when the trial shows up as subscribed) and `purchase` (GA4 ecommerce, once per transaction id, with value and item: Domain Audit $79, Page Report $19, Pro monthly or yearly). `/js/gtag-config.js` (loaded on every page) adds one delegated click listener that sends `domain_audit_click`, `page_report_click`, `pro_trial_click` and `pricing_click` for links to `/solutions/domain-audit`, `/solutions/page-report`, `/app/signup` and `/pricing`, with `link_url`, `link_text`, `cta_location` (scan results, header, footer, or the section id) and `plan`. Nothing is sent to Google Ads twice; the Ads conversions are unchanged. Analytics calls are wrapped so they cannot break a scan, a click or a checkout.

**Updated page:** `/blog/ada-lawsuit-what-to-do` — retitled "ADA Compliance Lawsuit? What To Do Next, Step by Step" (title tag and H1; the old one was "Got an ADA Lawsuit in 2026? …"), new meta description with "ADA compliance lawsuit", the keyword in the first sentence, and a new H2 "What an ADA Compliance Lawsuit Asks the Court For" (injunctive relief under 42 U.S.C. § 12188(a), attorney fees under § 12205, Unruh's $4,000 minimum per violation under Cal. Civ. Code § 52, linked to `/blog/ada-lawsuit-payouts`). Step 5 now offers the $79 Domain Audit as a dated, site-wide baseline for counsel and the $19 Page Report for the page named in the complaint. New FAQ on whether business insurance covers an ADA compliance lawsuit. The closing CTA adds the Domain Audit and the Shopify checklist. updatedDate and history set to December 9, 2026.

**Why:** Revenue is a handful of one-time reports and Pro trials, and nobody could see which pages and buttons produce them. GA4 events make the scan → audit/trial → checkout → purchase funnel measurable per page so the next runs can double down on what converts. Shopify stores are the largest e-commerce platform audience and e-commerce is the most-sued sector the site already reports on; Shopify's own checkout VPAT is a citable, primary source no competitor page summarizes in a checklist.

**GSC supported (Nov 8–Dec 6, 2026):** `/blog/ada-lawsuit-what-to-do` had 189 impressions, 0 clicks, average position 22.8; its top queries were "ada compliance lawsuit" (33 impressions, position 14.6), "ada lawsuit" (30, 22.7), "ada claims" (7, 14.4) and "ada compliance insurance" (5, 21.8). The title did not contain "ADA compliance lawsuit", and the page did not answer the insurance question in an FAQ.

**GA4 key events:** marked in GA4 property 556804215 (AccessBell.co, stream G-9D58JPR6ZV) on Dec 9: `scan_submit` (once per event), `domain_audit_click` (once per session), `pro_trial_click` (once per session), `begin_checkout` (once per event) and `trial_start` (once per event). `purchase` was already a key event.

**Deploy:** the push built only a preview (`dpl_5QysS6ze7vUCKeL2W7bcaxZWGfvQ`, target null), so production was built from the same commit with a Git-source production deployment (`dpl_5S4KsrBS44PK8KvWMN8sKHkLH3kY`, READY, aliased to www.accessbell.co and accessbell.co). Check the project's production branch setting in Vercel; pushes to `claude/busy-fermi-17jtrv` are not promoting on their own.

**Indexing:** sitemap resubmitted (204). URL Inspection: `/resources/shopify-accessibility-checklist` = "URL is unknown to Google"; `/blog/ada-lawsuit-what-to-do` = "Submitted and indexed", last crawled Oct 16, 2026; `/tools/ada-ramp-slope-calculator` = "Discovered – currently not indexed". The Search Console connector can inspect but has no Request Indexing call, so all three stay queued for a manual request. See `docs/indexing-queue.md`.

## 2026-11-26

**New page:** `/tools/ada-ramp-slope-calculator` — ADA Ramp Slope Calculator. A key-facts box (last updated November 26, 2026) quotes the 2010 ADA Standards: 1:12 maximum running slope (405.2; the Access Board ramp guide writes that as 8.33 percent), 1:48 maximum cross slope (405.3), 30-inch maximum rise per run (405.6), 36-inch minimum clear width (405.5), 60-inch minimum landing length (405.7.3), and handrails on both sides when a run rises more than 6 inches (405.8 and 505.2). The calculator stays in the browser. Enter a rise for the minimum run at 1:12, an optional run length to check against 1:12, 1:20 and Table 405.2, and an optional cross slope to check against 1:48. It counts runs and 60-inch landings from the 30-inch limit, and it says whether handrails are required. Results are announced in an aria-live region. Curb ramps are called out as section 406, not this calculator. Sources are ADA.gov's 2010 Standards and the Access Board chapter 4, ramp guide and section 505. The free scan, the 3-day Pro trial ($29 per domain per month or $199 per year, card at checkout, no charge until the trial ends), the $19 Page Report and the $79 Domain Audit are on the page. `/blog/ada-requirements-for-ramps` (the ramp-length section, updated November 26, 2026) links to it with the anchor "ADA ramp slope calculator", and the new page links back. `/blog/ada-lawsuit-process` links to it from the physical-barrier sentence. It is listed on the `/tools` hub, the `/resources` hub and in `/sitemap.xml`.

**Site improvement:** Every WCAG criterion page now has a free scan form after the article ("Check your own site in 30 seconds"). Results open on the same page, below the form, and the line under it states the 3-day Pro trial terms and the $19 and $79 reports. The in-article "check your site" link and the sidebar "Free scan" link stay on that form. The sidebar leads with the Domain Audit, the price, the trial terms, and the Page Report. Before, those links sent readers to the homepage scan, and the sidebar did not name the trial price or the one-time reports.

**Why:** People reading a WCAG criterion, including `/wcag/2-5-7-dragging-movements` (position 29.4, 26 impressions in this window), are ready to test a page. Sending them to the homepage to scan drops them out of the article. Scanning in place puts the result, and the trial and report offers that follow it, on the page they are already reading.

**GSC supported:** `/blog/ada-requirements-for-ramps` is at position 11.1 with 58 impressions and 1 click (Oct 28–Nov 24). It has not been supported by a growth run. The calculator does the arithmetic that page explains, and it links back so the two pages do not compete for the same query.

**Backlink angle:** A sourced calculator contractors, architects and facility managers can cite: rise times 12, a run no taller than 30 inches, a 60-inch landing, and handrails above 6 inches, each tied to the 2010 ADA Standards section number and to ADA.gov and the Access Board.

**Indexing:** sitemap resubmitted, 469 discovered pages. Confirmed indexed ("URL is on Google") on Nov 26 and removed from the queue: `/blog/how-to-look-up-ada-lawsuits`, `/blog/ada-requirements-for-ramps`. `/tools/ada-ramp-slope-calculator` URL Inspection = "URL is unknown to Google"; Request Indexing returned "Quota Exceeded" (attempted 2026-11-26, kept queued, retry first next run). 0 Request Indexing succeeded, quota exceeded. See `docs/indexing-queue.md`.

## 2026-11-23

**New page:** `/blog/how-to-look-up-ada-lawsuits` — How To Look Up ADA Lawsuits Against a Business or a Plaintiff. A key-facts box (last updated November 23, 2026) gives the federal nature of suit code for non-employment ADA cases (446, "Americans with Disabilities - Other"; 445 is employment) from the U.S. Courts JS 44 code descriptions, PACER's fees ($0.10 per page, $3 cap per document, search results charged even with no matches, no bill under $30 a quarter, opinions always free) from the PACER pricing page, the RECAP Archive's "tens of millions" of shared PACER documents from Free Law Project, and UsableNet's 1,427 repeat-defendant suits in 2025 (45% of federal cases). A sources-compared table (RECAP, PACER Case Locator, the court on the summons, state court systems) and a five-step search walk through the case number, RECAP, PACER with the 446 filter, the plaintiff's law firm and state court. A "what to record for each case" table, a "what a search cannot tell you" list (demand letters, settlement terms, your own barriers), 5 FAQs (FAQPage schema), and the CTA order free scan → $79 Domain Audit → 3-day Pro trial → $19 Page Report. `/blog/ada-lawsuit-what-to-do` Step 6 ("Look Up the Plaintiff's Other Lawsuits") now links to it with a descriptive anchor, and it is in that post's related list (updatedDate November 23, 2026); `/blog/ada-lawsuit-process` Stage 1 links to it. The new page links back to both, plus `/blog/ada-lawsuit-mootness`, `/blog/ada-demand-letter` and `/blog/ada-website-lawsuits-by-industry`. It is listed on the `/blog` hub and in `/sitemap.xml` automatically.

**Site improvement:** The free scan results send buyers to `/solutions/domain-audit?url=…`, where the domain was prefilled but the purchase form sat below the demo video and three sections. Now, when the page opens with `?url=`, the hero shows "Your free scan checked one page of {site}. The Domain Audit tests up to 500 pages of the same site…", the hero button reads "Audit {site} — $79", and clicking it jumps to the form and puts focus in the email field (the only empty field). Visitors without `?url=` see the page unchanged. No price appears on the homepage or shared header.

**Why:** The Domain Audit is the main offer, and the scan-result click is the highest-intent moment. Naming the scanned site and taking the buyer straight to the one remaining field removes a scroll and a "did it keep my domain?" doubt.

**GSC supported:** `/blog/ada-lawsuit-what-to-do` is at position 28.6 with 122 impressions and 2 clicks (Oct 25–Nov 21), the highest-impression ranking page not yet supported by a growth run. The new page goes deeper on its Step 6 only (finding the plaintiff's other cases), so it does not compete for "what to do after an ADA lawsuit".

**Backlink angle:** A practical, sourced how-to for court records that defense lawyers, business associations and journalists can cite: the 446 code, PACER's real fee rules and the free RECAP route in one table.

**Indexing:** sitemap resubmitted (467 discovered, pre-refresh); `/blog/how-to-look-up-ada-lawsuits` was "Discovered – currently not indexed", Request Indexing done Nov 23; `/blog/ada-lawsuit-what-to-do`, `/blog/ada-website-lawsuits-by-industry`, `/blog/ada-lawsuits-2026` and `/blog/ada-lawsuit-process` confirmed indexed ("URL is on Google") and removed from the queue. 1 request used, no quota error; 1 URL queued (requested). See `docs/indexing-queue.md`.

## 2026-11-20

**New page:** `/blog/ada-website-lawsuits-by-industry` — Which Industries Get Sued for ADA Website Lawsuits? 2025–2026 Data. A key-facts box (last updated November 20, 2026) and a two-year table give UsableNet's industry split: e-commerce 70% of 2025 digital accessibility lawsuits and 79% in the first half of 2026, food service 21% and 14%, healthcare and fitness and wellness 2% each in 2025. It also reports company size (64% of 2025 suits under $25M revenue; 68% under $50M, 22% $50M–$1B, 10% over $1B in H1 2026), the top-500 e-commerce retailers sued (36% in 2025, 20% by mid-2026), 1,427 repeat-defendant suits (45% of federal cases) and 1,416 suits against sites already using a widget. Every figure links to the UsableNet 2025 Year-End or 2026 Midyear PDF; the public-accommodation categories cite 42 U.S.C. § 12181(7). A "what to check first" table links each sector to its industry page. The free scan, the 3-day Pro trial ($29 per domain per month or $199 per year, card at checkout, no charge until the trial ends), the $19 Page Report and the $79 Domain Audit are on the page. `/blog/ada-lawsuits-2026` (small-business paragraph, related posts, updated date) and `/blog/ada-lawsuit-what-to-do` ("How To Avoid the Next ADA Lawsuit") link to it; it links back to both and to `/blog/ada-demand-letter`.

**Site improvement:** Every blog article now has a free scan form right after the article body ("Check your own site in 30 seconds"). Results open on the same page, below the form, and the line under it states the 3-day Pro trial terms and the $19 and $79 reports. The sidebar "Free scan" link now jumps to that form. Before, every scan link on a blog post sent readers to the homepage.

**Why:** High-impression blog posts (the ADA lawsuit articles get most of the site's impressions) send almost no one to the product. A reader who has to leave the article to scan usually does not. Scanning in place puts the scan result, and the trial and report offers that follow it, in front of readers where they already are.

**GSC supported:** `/blog/ada-lawsuits-2026` is at position 9.0 with 46 impressions (Oct 22–Nov 18). The new page covers the "which industries / which businesses get sued" angle that page only touches in one sentence, without repeating its by-state numbers or cases.

**Backlink angle:** A sourced, two-year table of ADA website lawsuits by industry with company-size, repeat-defendant and widget figures in one place, each linked to the UsableNet PDFs, that journalists, agencies and trade associations can quote.

**Indexing:** sitemap resubmitted ("Success", 467 discovered, last read Nov 20); all 19 previous backlog URLs confirmed indexed and removed from the queue; /blog/ada-website-lawsuits-by-industry unknown to Google, Request Indexing failed (Quota Exceeded), retry first next run; /blog/ada-lawsuits-2026 not inspected (quota). 0 requests succeeded, 2 URLs queued. See `docs/indexing-queue.md`.

## 2026-11-19

**New page:** `/blog/ada-lawsuit-mootness` — ADA Lawsuit Mootness: Can Fixing Your Website End the Case? It explains why a private Title III claim can become moot (42 U.S.C. § 12188(a)(1) gives private plaintiffs only the "preventive relief" of § 2000a-3(a)), quotes the Supreme Court's "absolutely clear" test (Laidlaw, 2000), "cannot automatically moot a case" and "formidable burden" (Already v. Nike, 2013) and the 2024 restatement in FBI v. Fikre, and walks through *Jones v. Moscot.com* (S.D.N.Y., dismissed as moot March 5, 2026). It lists what mootness does not end: state-law damages (Unruh, at least $4,000 per violation), refiling in state court under 28 U.S.C. § 1367(c)(3), DOJ damages and civil penalties under § 12188(b), and the next plaintiff. It also covers fees (Buckhannon rejects the catalyst theory under the ADA) and Acheson Hotels v. Laufer. A key-facts box sits near the top, followed by an evidence table, a "not legal advice" notice, the free scan, the 3-day Pro trial ($29 per domain per month or $199 per year, card at checkout, no charge until the trial ends, 14-day money-back on the first charge), the $19 Page Report and the $79 Domain Audit. `/blog/ada-lawsuit-process` (FAQ and the Discovery stage) and `/blog/ada-lawsuit-what-to-do` now link to it, and it links back to both.

**Site improvement:** The paid report page (`/report`, after a $19 Page Report or $79 Domain Audit) now ends with "Keep {site} fixed after this report." The button, "Start 3-day free trial for {site}," opens signup with `?domain=` filled in, so the trial starts with the site the buyer just paid to audit. Trial terms appear next to it. The old buttons were "Save this report to your dashboard," which went to signup with no domain, and "Keep it monitored with Pro — $29/mo," which went to the pricing page.

**Why:** Report buyers have already paid to find issues on one specific site, so they are the most likely trial starters. Before this change they had to re-enter the domain or go through pricing first, and the trial terms were not shown.

**GSC supported:** `/blog/ada-lawsuit-process` is at position 10.6 with 96 impressions and 5 clicks (Oct 21–Nov 17). The new page answers that page's "Does fixing my website end an ADA lawsuit?" FAQ in depth.

**Backlink angle:** A one-page, sourced explainer of the mootness test for website ADA cases, with verbatim Supreme Court lines, the statutes, a 2026 website dismissal, and a table of what mootness does and does not end. Defense lawyers, insurers and journalists can cite it.

**Indexing:** sitemap resubmitted (467 discovered); Request Indexing quota already exceeded, 0 requested, 19 URLs queued. See `docs/indexing-queue.md`.

## 2026-11-13

**New page:** `/resources/wix-accessibility-checklist` — Wix accessibility checklist. It quotes Wix’s statement that the Accessibility Wizard cannot guarantee compliance with local accessibility laws, the WCAG 2.2 basis of the wizard’s tasks, and the Level AA ratios the wizard prints. The shareable table is Wix’s own list of what the wizard does not support, including checkout, the side cart, Velo, the CMS, password-protected pages, and third-party apps. It also quotes the AI alt-text limit (not guaranteed accurate; SVG and GIF are excluded), the warning that old Wix Forms are not accessible, and ADA.gov’s March 18, 2022 position on goods and services offered on the web. The ticks stay in the browser. The free scan, the 3-day Pro trial ($29 per domain per month or $199 per year), the $19 Page Report, and the $79 Domain Audit are on the page.

**Site improvement:** The Page Report and Domain Audit purchase forms now state the choice in full. The $19 page purchase and the $79 domain purchase name each other. Pro is a 3-day free trial, then $29 per domain per month or $199 per year, a card is added at checkout, there is no charge until the trial ends, and the first charge has a 14-day money-back guarantee. The same terms are in the FAQ and in the “how it works” section on both pages. The old line said only “Start a 3-day free trial of Pro,” with no price.

**Why:** Those forms are where someone is about to pay. The trial was a link with no price and no card terms, so a reader who wanted monitoring could not compare $19 once, $79 once, and $29 a month without leaving the page.

**Backlink angle:** A table of the pages and apps Wix says the Accessibility Wizard does not support, set next to Wix’s own line that a finished wizard run does not guarantee compliance, the Level AA contrast ratios the wizard prints, and the ADA.gov web position.

## 2026-11-12

**New page:** `/resources/squarespace-accessibility-checklist` — Squarespace accessibility checklist. It quotes Squarespace’s accessibility page (a customized site is not always accessible, and the customer is responsible for compliance), the October 1, 2026 alt-text article (image blocks and auto layouts have no alt text unless you add it; product images fall back to the product name, up to 200 characters; page featured images use the file name), the September 23, 2026 inclusive-design guide (one Heading 1, no fake headings, and a focus outline you cannot recolor or thicken), and the July 15, 2025 VPAT guide (completing a VPAT does not guarantee accessibility). It maps those fields to WCAG 2.2, notes that the 2010 ADA Standards Squarespace links are the facility standards, and quotes ADA.gov’s March 18, 2022 position on goods and services offered on the web. The ticks stay in the browser. The free scan, the 3-day Pro trial ($29 per domain per month or $199 per year), the $19 Page Report, and the $79 Domain Audit are on the page.

**Site improvement:** The line under the scan form on platform, industry, state, and standard checker pages now states the 3-day Pro trial, then $29 per domain per month or $199 per year, that a card is added at checkout and there is no charge until the trial ends, the 14-day money-back guarantee on the first charge, and the $19 Page Report and $79 Domain Audit. It used to say “3-day free trial. Cancel anytime,” with no price and no one-time report.

**Why:** Those forms are where someone who searched for a Squarespace, Shopify, restaurant, or ADA checker is about to scan. The price and the one-time reports were not on that line, so the trial looked open-ended.

**Backlink angle:** A table of the alt-text fallback Squarespace documents for each image type, plus verbatim lines that a customized site is not always accessible, that the customer is responsible, and that a completed VPAT does not guarantee access, set next to the ADA.gov web position and the WCAG criteria those editor fields affect.

## 2026-11-11

**New page:** `/resources/wcag-2-2-checklist-for-online-stores` — WCAG 2.2 checklist for online store owners. It lists the nine success criteria WCAG 2.2 added, quotes the W3C publication date (5 October 2023) and the six Level A and AA “what to do” lines, and maps those six onto a product page, a cart, and checkout. It also quotes ADA.gov on goods and services offered on the web, cites 42 U.S.C. § 12181(7)(E), and reports the WebAIM Million 2025 home-page averages for Shopify (69.6), WooCommerce (75.6), and Magento (85.4), with WebAIM’s caveat that a technology’s higher count is not always caused by that technology. The ticks stay in the browser. The free scan, the 3-day Pro trial ($29 per domain per month or $199 per year), the $19 Page Report, and the $79 Domain Audit are on the page.

**Site improvement:** Every blog article’s sidebar now leads with the 3-day Pro trial, the price, and links to the free scan, the $19 Page Report, and the $79 Domain Audit. On ADA, compliance, and lawsuit articles, the mobile bar at the bottom of the screen says the same trial terms and opens signup. It used to send those readers to another free checker.

**Why:** People reading a lawsuit or WCAG article are already past “what is accessibility.” The old sidebar and mobile bar offered only a free scan, so the trial and the one-time reports were easy to miss until the bottom of the page.

**Backlink angle:** A sourced map of the nine WCAG 2.2 success criteria onto product pages, carts, and checkout, with verbatim W3C “what to do” lines, the ADA.gov web position, and the WebAIM Million 2025 store-platform averages that agencies and journalists can cite.

## 2026-11-10

**New page:** `/resources/website-accessibility-monitoring-tool` — Website accessibility monitoring tool guide and checklist. It walks through the five steps in the W3C’s WCAG-EM overview (published 23 July 2026, page updated 12 August 2026), quotes the W3C limit on what a tool can decide and the Department of Justice warning that a clean automated report is not proof of access, and ends in a checklist people can tick in the browser. The free scan, the 3-day Pro trial ($29 per domain per month or $199 per year), the $19 Page Report and the $79 Domain Audit are on the page.

**Site improvement:** The header button on every page now says “Start free trial” and opens the signup page. Pricing stays in the menu. Signup already states the 3-day trial, the price, that no card is taken on the form, and the one-time Page Report and Domain Audit.

**Why:** The old button said “Monitor and fix” and sent people to the long pricing page before they could start a trial. The signup page is where both the subscription and the one-time reports are offered.

**Backlink angle:** A sourced checklist that maps WCAG-EM’s five evaluation steps onto what an automated monitoring tool can flag and what a person still has to judge, with verbatim W3C and ADA.gov lines agencies and journalists can cite.

## 2026-11-06

**New page:** `/industries/gyms` — Gyms and fitness accessibility checker. Gyms and fitness centers look for class-booking, membership-form and trainer-page fixes, and that page did not exist. It cites the ADA definition of a gymnasium, health spa, or other place of exercise or recreation in 42 U.S.C. § 12181(7)(L) and ADA.gov web guidance on the goods and services public accommodations offer online, then offers a free scan, the 3-day Pro trial, the $19 Page Report and the $79 Domain Audit.

**Site improvement:** The button call to action (the `CtaBand` used on industry pages and most other pages, without the scan form) now states the trial in full. Pro is a 3-day free trial, then $29 per domain per month or $199 per year. A card is added at checkout, and there is no charge until the trial ends. Canceling before then means no charge. People who do not want a subscription see the $19 Page Report and the $79 Domain Audit in the same band.

**Why:** That band said only “Then $29/mo or $199/year per domain. Cancel anytime,” so the 3-day trial, the card at checkout and the no-charge cancel were easy to miss. Gyms and fitness centers are a Title III place of exercise the industry hub did not cover.

## 2026-11-05

**New page:** `/industries/law-firms` — Law firm accessibility checker. Law firms look for intake-form, attorney-bio and booking fixes, and that page did not exist. It cites the ADA definition of the office of an accountant or lawyer in 42 U.S.C. § 12181(7)(F) and ADA.gov web guidance on the goods and services public accommodations offer online, then offers a free scan, the 3-day Pro trial, the $19 Page Report and the $79 Domain Audit.

**Site improvement:** The homepage now states the trial next to the free scan. The scan stays free and needs no account. Pro is a 3-day free trial, then $29 per domain per month or $199 per year. A card is added at checkout, and there is no charge until the trial ends. Canceling before then means no charge. The same terms sit under the scan at the bottom of the page and in the pricing answers on the homepage.

**Why:** The hero said a 3-day trial existed and never named the price or that a card is collected at checkout. Law offices are a Title III audience the industry hub did not cover.

## 2026-11-04

**New page:** `/industries/dental-practices` — Dental practice accessibility checker. Dental offices look for appointment and new-patient form fixes, and that page did not exist. It cites the ADA definition of a professional office of a health care provider in 42 U.S.C. § 12181(7)(F) and ADA.gov web guidance (which names hospitals and medical offices), then offers a free scan, the 3-day Pro trial, the $19 Page Report and the $79 Domain Audit.

**Site improvement:** The pricing page now states the trial next to the price. Pro is $29 per domain per month or $199 per year after a 3-day free trial. A card is added at checkout, and there is no charge until the trial ends. Canceling before then means no charge. The 14-day money-back guarantee stays on the first charge. People who do not want a subscription see the $19 Page Report and the $79 Domain Audit beside the trial button.

**Why:** The price said “billed monthly” and led with the 14-day money-back guarantee, so the 3-day no-charge trial was easy to miss, and the one-time reports sat below the full feature list. Dental offices are a Title III audience the industry hub did not cover.

## 2026-11-03

**New page:** `/industries/hotels` — Hotel accessibility checker. Hotel operators search for booking and room-page fixes, and that page did not exist. It cites the ADA’s lodging definition, ADA.gov’s web guidance (which names hotels), the lodging reservation rule in 28 C.F.R. § 36.302(e), and the expired Hilton consent decree, then offers a free scan, the 3-day Pro trial, the $19 Page Report and the $79 Domain Audit.

**Site improvement:** The signup page now states the offer before the form. The heading and button say “3-day free trial,” the price is $29 per domain per month or $199 per year, and the page says no card is collected on the form and that canceling before the trial ends means no charge. A plan chosen on pricing (`?plan=monthly` or `?plan=annual`) is repeated on the form. People who do not want a subscription see the $19 Page Report and the $79 Domain Audit on the same page.

**Why:** The trial call to action sent people to a form that said “Get Started” and never named the price, the trial length or when a card is required. Hotels are a Title III audience the industry hub did not cover.

## 2026-11-02

**New page:** `/industries/restaurants` — Restaurant accessibility checker. Restaurant owners search for menu, online-ordering and reservation fixes, and that page did not exist. It cites the ADA’s public-accommodation definition, ADA.gov’s web guidance and *Robles v. Domino’s Pizza*, then offers a free scan, the 3-day Pro trial, the $19 Page Report and the $79 Domain Audit.

**Site improvement:** After a free scan, the primary next step is the 3-day Pro trial on the signup page. The “whole website” prompt and the lawsuit-risk button no longer send people to the long pricing page first. Critical and serious issues link to the $19 Page Report with the scanned URL filled in. The $79 Domain Audit stays one click away.

**Why:** MRR is one Pro domain ($29). The highest-intent moment is the scan result, and the old buttons added a pricing-page detour before a trial or a one-time report. Restaurants are a Title III audience the industry hub did not cover.
