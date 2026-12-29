---
title: 'Accessibility Overlay Lawsuits: Do Widgets Stop ADA Suits?'
seoTitle: 'Accessibility Overlay Lawsuits: Do Widgets Stop ADA Suits?'
description: 'Accessibility overlay lawsuits keep coming: UsableNet counted 1,416 ADA suits in 2025 against sites with widgets. What overlays miss and what to do instead.'
pubDate: 2026-12-13
category: 'Compliance'
contributors:
  - author: anton-stewart
    role: Author
history:
  - date: 2026-12-13
    note: 'First published. Monthly widget-lawsuit counts read from the charts in the UsableNet 2025 Year-End and 2026 Midyear Digital Accessibility Lawsuit Reports (PDFs); the 2025 months add up to the 1,416 total used elsewhere on this site. FTC order terms checked against the Decision and Order (Docket No. C-4817). ADA.gov and Overlay Fact Sheet wording quoted from the live pages. This article is general information, not legal advice.'
related: ['userway-alternative', 'ada-demand-letter', '5-accessibe-alternatives', 'accessibe-pricing']
faqs:
  - q: 'Do accessibility overlays prevent ADA lawsuits?'
    a: 'No. UsableNet counted 1,416 ADA digital accessibility lawsuits in 2025 against companies that already had an accessibility widget on their website, and its 2026 midyear report says "the presence of a widget does not, by itself, prevent a lawsuit or demonstrate that a website is accessible."'
  - q: 'Why do websites with overlays still get sued?'
    a: 'An overlay is a script that runs in the visitor''s browser on top of your existing code. It can change some things, but it cannot reliably rebuild missing form labels, keyboard support, focus order, captions or a checkout flow. Plaintiffs test the site with a screen reader and a keyboard, so the barriers in the code are what they find.'
  - q: 'Was accessiBe sued by the FTC?'
    a: 'The Federal Trade Commission brought an administrative case. In April 2025 it approved a final consent order (Docket No. C-4817) requiring accessiBe to pay $1 million and barring it from claiming that its automated products can make any website WCAG-compliant, or keep it compliant over time, unless it has competent and reliable evidence to support the claim. accessiBe neither admitted nor denied the allegations.'
  - q: 'Should I remove my accessibility overlay?'
    a: 'Removing it does not fix anything by itself. First find out what the underlying code gets wrong: scan your pages, fix the failures in your theme or templates, and test with a keyboard. Then decide whether the widget still adds anything for your visitors. If you have received a demand letter or a complaint, ask your lawyer before changing the site.'
  - q: 'What should I use instead of an overlay?'
    a: 'Fix the code. An automated scan finds code-level failures such as missing alt text, low contrast and unlabeled fields, a manual keyboard and screen reader check covers what automation cannot judge, and monitoring catches new failures when the site changes. ADA.gov recommends pairing automated checkers with a manual check.'
---

**Accessibility overlay lawsuits** are not rare exceptions. Many site owners install an accessibility widget, the small icon that opens a menu of font, contrast and screen reader options, because they are told it will make the website ADA compliant and keep lawyers away. The lawsuit numbers say otherwise. This guide shows how many ADA website suits are filed against sites that already run an overlay, why a widget does not stop them, what the FTC's order against accessiBe says, and what to do if your site relies on one today. If you are still comparing the widget’s subscription cost, see [accessiBe pricing](/blog/accessibe-pricing).

<aside class="key-facts" aria-labelledby="overlay-key-facts">
<h2 id="overlay-key-facts">Key facts: accessibility overlay lawsuits</h2>
<p><small>Last updated December 13, 2026.</small></p>
<ul>
<li>UsableNet counted <strong>1,416</strong> ADA digital accessibility lawsuits filed in 2025 against companies using widgets on their websites, out of 5,114 lawsuits it tracked that year (<a href="https://info.usablenet.com/hubfs/Remediated%20-%202025_Year-End_Digital_Accessibility_Lawsuit_Report_FINAL.pdf">UsableNet 2025 Year-End Report</a>).</li>
<li>In the first half of 2026, its monthly chart adds up to <strong>831</strong> more, with June counted only through mid-month (<a href="https://info.usablenet.com/hubfs/REMEDIATED%202026-Midyear-Digital-Accessibility-Lawsuit-Report.pdf">UsableNet 2026 Midyear Report</a>).</li>
<li>In April 2025 the FTC approved a final order requiring overlay vendor accessiBe to pay <strong>$1 million</strong> and barring unsupported claims that its automated tools can make any website WCAG-compliant (<a href="https://search.ftc.gov/system/files/ftc_gov/pdf/d-o.222_3156_-_accessibe_final_consent_package_without_signatures-2.pdf">FTC Decision and Order, Docket No. C-4817</a>).</li>
<li>ADA.gov says a "clean" report from automated checkers and overlays "does not necessarily mean everything is accessible" (<a href="https://www.ada.gov/resources/web-guidance/">ADA.gov web guidance</a>).</li>
</ul>
</aside>

*This article is general information, not legal advice. If you have been served or received a demand letter, talk to a lawyer who defends ADA cases.*

## Do Accessibility Overlays Prevent Lawsuits? The Numbers

UsableNet, an accessibility company that tracks digital accessibility lawsuits by hand, charts the suits filed each month against companies that already had a widget on their website. Its 2025 year-end report covers federal courts plus New York and California state courts; the 2026 midyear report covers filings through June 14, 2026.

| Month | 2025 lawsuits against sites with widgets | 2026 lawsuits against sites with widgets |
| --- | --- | --- |
| January | 95 | 165 |
| February | 126 | 172 |
| March | 133 | 141 |
| April | 111 | 129 |
| May | 132 | 126 |
| June | 106 | 98 (partial month) |
| July | 155 | |
| August | 114 | |
| September | 107 | |
| October | 128 | |
| November | 95 | |
| December | 114 | |
| **Total** | **1,416** | **831 through mid-June** |

Sources: [UsableNet 2025 Year-End Digital Accessibility Lawsuit Report](https://info.usablenet.com/hubfs/Remediated%20-%202025_Year-End_Digital_Accessibility_Lawsuit_Report_FINAL.pdf) and [UsableNet 2026 Midyear Digital Accessibility Lawsuit Report](https://info.usablenet.com/hubfs/REMEDIATED%202026-Midyear-Digital-Accessibility-Lawsuit-Report.pdf). The totals are the sums of the monthly figures in each report's chart.

UsableNet's 2025 report puts it plainly: "Accessibility widgets did not slow litigation in 2025. An increasing number of lawsuits were filed against companies already using these tools." The 2026 report adds that "the presence of a widget does not, by itself, prevent a lawsuit or demonstrate that a website is accessible." In 2025, accessibility overlay lawsuits were more than a quarter of the 5,114 suits UsableNet tracked (3,195 federal and 1,919 New York and California state cases).

## Why Overlays Don't Stop ADA Website Lawsuits

An overlay is a third-party script, usually one line of JavaScript, that loads on top of your existing pages. The [Overlay Fact Sheet](https://overlayfactsheet.com/en/), signed by accessibility practitioners and organizations, describes overlays as technologies that "apply third-party source code (typically JavaScript) to make improvements to the front-end code of the website." Its conclusion: "No overlay product on the market can cause a website to become fully compliant with any existing accessibility standard and therefore cannot eliminate legal risk."

The reasons are practical:

- **The barriers are in your code.** A checkout button built from a `div`, a form field without a label, a menu that only opens on hover or a modal that traps keyboard focus are all in the theme or template. A script guessing at repairs in the browser cannot reliably rebuild how a component works.
- **Plaintiffs test with real assistive technology.** Complaints describe what a blind or low-vision tester ran into with a screen reader or keyboard. If the product page or checkout fails, a toolbar icon in the corner does not change that.
- **Automation cannot judge everything.** ADA.gov's [guidance on web accessibility](https://www.ada.gov/resources/web-guidance/) says automated checkers and overlays "can be helpful tools" but, like spelling or grammar checkers, "they need to be used carefully," and that pairing a manual check with automated checkers gives a better sense of a site's accessibility.
- **Some overlays get in the way.** UsableNet's 2025 report says widgets "may interfere with assistive technologies such as screen readers," and its 2026 report says some "can also interfere with assistive technology or introduce additional usability barriers."

## The FTC Order Against accessiBe

The best-known overlay case is not an ADA lawsuit but a Federal Trade Commission action. In its [Decision and Order](https://search.ftc.gov/system/files/ftc_gov/pdf/d-o.222_3156_-_accessibe_final_consent_package_without_signatures-2.pdf) (Docket No. C-4817), approved in April 2025, the FTC required accessiBe to pay $1 million. The order bars accessiBe from claiming, without competent and reliable evidence, that its products, "including accessWidget's artificial intelligence and other automated technology, can make any website compliant with WCAG" or "can ensure continued automatic compliance with WCAG over time as website content changes." accessiBe neither admitted nor denied the allegations.

The order is about advertising claims, not about any one customer's legal exposure. But it is the clearest public signal that "install this widget and you are compliant" is a claim a regulator found worth acting on. For a side-by-side look at the product, see [accessiBe vs. AccessBell](/comparisons/accessibe-vs-accessbell) or our list of [accessiBe alternatives](/blog/5-accessibe-alternatives). If the widget on your site is UserWay, the [UserWay alternative](/blog/userway-alternative) guide covers how to switch to source-code fixes.

## Overlay vs. Code Fixes: What Each One Changes

| Question | Accessibility overlay | Fixing the code |
| --- | --- | --- |
| Where does the change happen? | In each visitor's browser, after the page loads | In your theme, templates and content |
| Does it fix keyboard traps, focus order and custom widgets? | Not reliably; these depend on how the component was built | Yes, when the component is rebuilt or repaired |
| Is it still there if the script fails to load? | No | Yes |
| Does it show what was wrong? | Usually not | Yes, if you scan first and keep the report |
| What does a plaintiff's tester meet? | The original code, plus the widget | The repaired code |

AccessBell is not an overlay. It scans your pages, shows each failing element with the code and a fix, and monitors the site after you fix it. Our optional [AccessBellFix](/solutions/automated-fixes) script can apply specific fixes you approve, such as alt text or a button name, while you get the change into your code, and the next scan checks that each one worked. It does not guess at repairs, and the lasting fix still belongs in your source.

## Already Using an Overlay? What To Do Now

1. **Do not treat the widget as proof of compliance.** It is not a defense the numbers above support.
2. **Scan the pages that matter.** Start with the home page, a product or service page, the cart, checkout, contact and booking forms. A free scan tests one page; the [Domain Audit](/solutions/domain-audit) tests up to 500 pages once for $79 and groups repeated failures by template, so one theme fix can clear many pages.
3. **Fix failures in the code.** Work through the list with your developer or platform settings: alt text, contrast, form labels, button names, heading order, keyboard access. Our [ADA website compliance guide](/blog/ada-website-compliance-guide) covers the requirements, and the [WCAG 2.2 checklist](/blog/wcag-2-2-checklist) covers each criterion.
4. **Test by hand.** Tab through checkout and every form with the keyboard only. Our guide to [keyboard accessibility testing](/blog/keyboard-accessibility-testing) shows the keys and what to look for.
5. **Keep dated records.** Save each scan report and note what was fixed and when. A record of work done is more useful to you and your lawyer than a widget license.
6. **Then decide about the widget.** If it adds nothing once the code is fixed, or if it gets in the way of screen readers, remove it. If you have a pending demand letter or complaint, ask your lawyer first. See [what to do after an ADA demand letter](/blog/ada-demand-letter) and [what to do if you get an ADA lawsuit](/blog/ada-lawsuit-what-to-do).

## How To Check Your Site in Five Minutes

Run the free scan at the end of this article on the page your customers use most, usually a product page or your booking form. It loads the page in a real Chrome browser and lists each WCAG failure with the element and a fix. If it finds problems on one page, the same templates usually repeat them across the site, which is what the $79 [Domain Audit](/solutions/domain-audit) is for. To keep the site fixed after that, [Pro](/pricing) rescans every day: a 3-day free trial, then $29 per domain per month.
