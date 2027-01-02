---
title: 'ADA Compliance for Websites: Requirements, Checklist and Testing'
seoTitle: 'ADA Compliance for Websites: 2026 Requirements Guide'
description: 'ADA compliance for websites in 2026: Title II WCAG 2.1 AA, Title III practice, a step-by-step checklist, and how to test. Scan a page free.'
pubDate: 2026-09-22
updatedDate: 2026-12-30
category: 'Compliance'
contributors:
  - author: joseph-edwards
    role: Author
history:
  - date: 2026-12-30
    note: 'Search Console refresh for "ada compliance for websites", "ada website compliance" and "ada compliance testing". New title tag and H1, answer-first intro, expanded Title II / Title III / case-law sections, a step-by-step ADA website compliance checklist, an ADA compliance testing section with automated vs manual checks, overlay limits, lawsuit-risk links, and updated FAQs. Title II dates rechecked against the ADA.gov Title II fact sheet and the April 20, 2026 Federal Register interim final rule. DOJ web guidance rechecked on ADA.gov (March 18, 2022). Not legal advice. No new lawsuit counts.'
  - date: 2026-12-12
    note: 'Retitled around "ADA compliance for websites" and added a requirements table (Title III, Title II, the WCAG level, and the Title II dates, each with its primary source). Title II dates rechecked against the Federal Register interim final rule of April 20, 2026. Added a Domain Audit step and four FAQs.'
  - date: 2026-09-22
    note: 'First published.'
related: ['how-to-check-if-website-is-ada-compliant', 'ada-website-lawsuits-by-industry', 'best-ada-compliance-software-for-small-businesses']
faqs:
  - q: 'What is ADA compliance for websites?'
    a: 'ADA compliance for websites means the goods, services and information you offer online can be used by people with disabilities. The ADA does not print a website checklist in the statute. In practice, teams test against WCAG. State and local governments must meet WCAG 2.1 Level AA under the DOJ Title II rule. For private businesses under Title III, no regulation names a technical standard; WCAG 2.1 AA is the benchmark used in most demand letters and settlements. This is general information, not legal advice.'
  - q: 'What are the ADA compliance requirements for websites?'
    a: 'Title II requires state and local governments to make web content and mobile apps meet WCAG 2.1 Level AA, with compliance dates of April 26, 2027 (population 50,000 or more) and April 26, 2028 (smaller entities and special districts), after the April 20, 2026 extension. Title III covers businesses open to the public. The DOJ March 18, 2022 web guidance says the ADA applies to goods and services offered online and points to WCAG as a helpful reference. There is still no Title III regulation that names a website standard.'
  - q: 'Does ADA website compliance apply to small businesses?'
    a: 'Title III covers places of public accommodation regardless of size. 42 U.S.C. § 12181(7) lists sales establishments, restaurants, hotels, and offices of service providers such as lawyers and accountants, among others. The DOJ web guidance says businesses open to the public must make the goods and services they offer on the web accessible. This is general information, not legal advice.'
  - q: 'Which WCAG level do I need for ADA compliance for websites?'
    a: 'WCAG 2.1 Level AA is the standard the Title II rule names for public entities. For private businesses, courts, plaintiffs and settlement agreements commonly use WCAG 2.1 AA as the benchmark. Building to WCAG 2.2 Level AA covers every 2.1 AA success criterion plus the ones 2.2 added, so it is the practical target for a site you are fixing today.'
  - q: 'How do I do ADA compliance testing on a website?'
    a: 'ADA compliance testing is a WCAG evaluation, not an official ADA certificate. Run an automated scan on key templates, then test the same pages with a keyboard, zoom and a screen reader. ADA.gov says automated checkers can be helpful tools but need to be used carefully, and a clean report does not necessarily mean everything is accessible. Start with the free AccessBell scan or the WCAG 2.1 AA checker, then test checkout, booking or contact by hand.'
  - q: 'Can an automated scan prove my website is ADA compliant?'
    a: 'No. Automated tools find code-level failures such as missing alt attributes, unlabeled fields and low contrast. They cannot judge whether alt text is accurate, whether focus order makes sense, or whether an error message is understandable. Pair the scan with manual checks. No scanner, including AccessBell, can certify ADA compliance.'
  - q: 'Do accessibility overlays make a website ADA compliant?'
    a: 'No. An overlay runs in the visitor browser and does not rebuild missing labels, headings or keyboard support in your source code. ADA.gov says overlays need to be used carefully. Durable ADA website compliance comes from fixing the underlying pages and keeping them fixed.'
  - q: 'How do I check my website for ADA compliance?'
    a: 'Scan one public page with the free AccessBell scan or the WCAG 2.1 AA checker, then walk the same page with a keyboard. A Domain Audit checks up to 500 pages in one pass. For ongoing checks, see AccessBell pricing. None of these products is a legal opinion.'
---

**ADA compliance for websites** means the goods, services and information you offer online can be used by people with disabilities. The short answer: there is no official ADA website certificate. State and local governments must meet **WCAG 2.1 Level AA** under the Department of Justice Title II rule. Private businesses open to the public fall under Title III, where no regulation names a technical standard, and **WCAG 2.1 AA** is the benchmark used in practice. Test with an automated scan, then a keyboard and screen reader. Fix the code. An overlay widget does not finish that job.

This guide is the working reference for ADA website compliance: what the ADA requires, a step-by-step checklist, how ADA compliance testing works, why overlays fall short, and what to do about lawsuit risk. It is general information, not legal advice.

<aside class="key-facts" aria-labelledby="ada-web-answer">
<h2 id="ada-web-answer">ADA compliance for websites: the short answer</h2>
<p><small>Last updated December 30, 2026. Not legal advice.</small></p>
<ul>
<li><strong>Title II (state and local government):</strong> WCAG 2.1 Level AA for websites and mobile apps. Deadlines after the April 2026 extension: April 26, 2027 (population 50,000 or more) and April 26, 2028 (smaller entities and special districts).</li>
<li><strong>Title III (businesses open to the public):</strong> the ADA applies to goods and services offered on the web. No Title III regulation names a website standard. WCAG 2.1 AA is the de facto benchmark.</li>
<li><strong>How to test:</strong> automated scan plus manual keyboard and screen-reader checks. Start with a <a href="#check-your-site">free scan</a> or the <a href="/tools/wcag-2-1-aa-checker">WCAG 2.1 AA checker</a>.</li>
</ul>
</aside>

## What ADA Compliance for Websites Requires

The Americans with Disabilities Act was signed in 1990. It does not mention websites. The Department of Justice has long taken the position that the ADA still applies to services offered online. Two titles matter for websites.

| Who | What applies | Standard | Source |
| --- | --- | --- | --- |
| Businesses open to the public (Title III) | The ADA applies to goods and services offered on the web | No regulation names one; the DOJ points to WCAG as a helpful reference | [DOJ web guidance, March 18, 2022](https://www.ada.gov/resources/web-guidance/) |
| State and local governments, 50,000+ population (Title II) | Websites and mobile apps | WCAG 2.1 Level AA by April 26, 2027 | [Title II fact sheet](https://www.ada.gov/resources/2024-03-08-web-rule/) and [April 20, 2026 extension](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web) |
| State and local governments under 50,000, and special districts (Title II) | Websites and mobile apps | WCAG 2.1 Level AA by April 26, 2028 | Same rule and extension |
| Anyone building or fixing a site today | The practical target | WCAG 2.2 Level AA (includes every 2.1 AA criterion) | [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) |

Public accommodations under Title III include sales establishments, restaurants, hotels, and the offices of service providers such as lawyers, accountants and healthcare providers, as listed in [42 U.S.C. § 12181(7)](https://www.law.cornell.edu/uscode/text/42/12181).

### Title III: businesses open to the public

**Title III** covers "places of public accommodation." The DOJ's March 18, 2022 [Guidance on Web Accessibility and the ADA](https://www.ada.gov/resources/web-guidance/) says Title III prohibits discrimination by businesses open to the public, and that the Department has consistently taken the position that those requirements apply to goods, services, privileges and activities offered on the web. Examples on that page include retail stores, banks, hotels, hospitals and medical offices, and food and drink establishments.

The same guidance says businesses have flexibility in how they comply, that the Department "does not have a regulation setting out detailed standards" for this topic, and that WCAG and the Section 508 Standards are helpful references. The page also notes that it does not reflect the Title II requirements published on April 24, 2024. For a private business, that is the current public DOJ statement: you must provide access; you are not handed a Title III WCAG regulation.

Our guide to [ADA Title III law for businesses](/blog/ada-title-iii-law-for-businesses) covers who is included. Industry pages for a [restaurant](/industries/restaurants), [law firm](/industries/law-firms), [accounting firm](/industries/accounting-firms), [bakery](/industries/bakeries), [retail shop](/industries/retail-shops), [family business](/industries/family-businesses), [pest control company](/industries/pest-control) or [online store](/industries/ecommerce) start from the pages those customers actually use.

### Title II: state and local governments

**Title II** covers state and local governments, including public schools, universities, transit agencies and courts. The DOJ's 2024 Title II rule sets a specific technical standard: **WCAG 2.1 Level AA** for web content and mobile apps the entity provides or makes available, including through a contractor. The [ADA.gov fact sheet](https://www.ada.gov/resources/2024-03-08-web-rule/) and the [April 20, 2026 interim final rule](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web) set the current dates:

- **April 26, 2027** for entities serving a total population of 50,000 or more
- **April 26, 2028** for entities serving fewer than 50,000 people, and for special district governments

The rule includes limited exceptions, such as certain archived content and some preexisting documents. Those exceptions are narrow, and effective-communication duties can still apply. Our guide to [ADA Title II website compliance](/blog/ada-title-ii-website-compliance) explains each exception. Deadlines can change, so confirm the current status on ADA.gov before planning around a date.

### Title III case law, in brief

Courts do not all treat websites the same way. In *Robles v. Domino's Pizza, LLC*, 913 F.3d 898 (9th Cir. 2019), the Ninth Circuit held that the ADA applied to Domino's website and app because they connected customers to the goods and services of its physical restaurants. Other circuits have drawn the line differently, including on whether a business with no physical store is covered. Outcomes depend on the facts, the court and the claims. Talk to a qualified attorney about your situation. This section is a pointer, not a prediction.

## ADA Website Compliance Standard: WCAG 2.1 AA as the De Facto Benchmark

For Title II, WCAG 2.1 Level AA is the regulatory standard. For Title III, WCAG 2.1 Level AA is the **de facto** standard: it is the level the DOJ adopted for public entities, and it is the level most website demand letters and settlements cite. Many recent agreements also mention WCAG 2.2.

Because WCAG 2.2 is backward compatible with 2.1, building to **WCAG 2.2 AA** covers every 2.1 AA success criterion and the ones 2.2 added. That is the practical target if you are remediating a site now. The [WCAG 2.2 checklist](/blog/wcag-2-2-checklist) lists each requirement. The [WCAG library](/wcag) explains each success criterion in plain English.

WCAG is organized around four ideas: content must be perceivable, operable, understandable and robust. For a business site, that usually shows up as text alternatives, captions, contrast, keyboard access, labeled forms, and markup that assistive technology can interpret.

## ADA Website Compliance Checklist

Use this ADA website compliance checklist on the templates that take money, bookings or inquiries. It is a work list, not a legal determination.

1. **Name the pages that complete a task.** Home, product or service, cart or booking, checkout, account, contact, and any PDF a customer must read.
2. **Give every informative image a text alternative.** Decorative images can have empty alt text. Linked images need a name that says where the link goes. See [WCAG 1.1.1](/wcag/1-1-1-non-text-content).
3. **Label every form field in text.** Placeholder text is not a label. Errors must say what is wrong and how to fix it. See [WCAG 3.3.2](/wcag/3-3-2-labels-or-instructions) and [WCAG 3.3.1](/wcag/3-3-1-error-identification).
4. **Make every control work with a keyboard.** Menus, modals, carousels, date pickers and custom buttons. Confirm there is no keyboard trap. See [WCAG 2.1.1](/wcag/2-1-1-keyboard) and [WCAG 2.1.2](/wcag/2-1-2-no-keyboard-trap).
5. **Give buttons and icon links an accessible name.** An empty cart icon is silent to a screen reader. See [WCAG 4.1.2](/wcag/4-1-2-name-role-value).
6. **Meet contrast minimums.** Normal text needs 4.5:1 against its background; large text needs 3:1. Check with the [contrast checker](/tools/contrast-checker). See [WCAG 1.4.3](/wcag/1-4-3-contrast-minimum).
7. **Do not use color alone.** Required fields, errors and status need text or another cue, not only red or green. See [WCAG 1.4.1](/wcag/1-4-1-use-of-color).
8. **Caption prerecorded video** that carries information. See [WCAG 1.2.2](/wcag/1-2-2-captions-prerecorded).
9. **Use real headings and a unique page title.** Screen reader users navigate by headings. See [WCAG 2.4.2](/wcag/2-4-2-page-titled) and [WCAG 1.3.1](/wcag/1-3-1-info-and-relationships).
10. **Fix PDFs customers must use.** A scanned menu or policy with no text layer is not readable. Check files with the [PDF accessibility checker](/tools/pdf-accessibility-checker).
11. **Publish an accessibility statement** with a way to report a barrier. The free [statement generator](/tools/statement-generator) is a starting point.
12. **Rescan after theme, plugin and content changes.** New products and widgets reintroduce the same failures.

Work through the [WCAG 2 AA checklist](/blog/wcag-2-aa-checklist) when you need the criterion-by-criterion version.

## How to Do ADA Compliance Testing

**ADA compliance testing** is how you find out whether those checklist items actually work. There is no DOJ pass/fail stamp for a private website. You evaluate the site against WCAG, fix what fails, and keep a record.

ADA.gov's web guidance says automated checkers and overlays "can be helpful tools" but "need to be used carefully." A "clean" report does not necessarily mean everything is accessible. Pairing a manual check with automated checkers gives a better sense of the site. The W3C makes the same point in [selecting evaluation tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/): tools assist a review; they do not finish it.

### Automated testing

An automated scan reads the rendered page and applies rules with a clear yes or no: missing alt attribute, unlabeled field, empty button, contrast below the ratio, missing page language. AccessBell runs [axe-core](https://github.com/dequelabs/axe-core) in a real Chrome browser.

Use automation for coverage and speed:

- Scan the templates on the checklist above.
- Recheck after each release.
- Keep the dated report.

Start with the free scan on this page, the [WCAG 2.1 AA checker](/tools/wcag-2-1-aa-checker), or the [ADA compliance checker](/tools/ada-compliance-checker). A free scan tests one public page. For the whole site, a [Domain Audit](/solutions/domain-audit) is a one-time crawl of up to 500 pages, with each automated issue and a suggested fix. Ongoing monitoring is on [pricing](/pricing).

### Manual testing

A person still has to judge what a rule cannot:

- Tab through the page. Can you reach every control, see focus, and leave every pop-up?
- Zoom to 200 percent. Does content reflow without trapping the user?
- Listen with a screen reader on the checkout, booking or contact path. Are names, roles and errors announced?
- Confirm alt text describes the image, not the file name.
- Open PDFs and confirm they have real text, a title and a reading order.

Our guides on [how to check if your website is ADA compliant](/blog/how-to-check-if-website-is-ada-compliant), [automated vs manual accessibility testing](/blog/automated-vs-manual-accessibility-testing) and [keyboard accessibility testing](/blog/keyboard-accessibility-testing) walk through those checks.

| ADA compliance testing | What it can settle | What it cannot settle |
| --- | --- | --- |
| Automated scan | Missing attributes, empty names, many contrast failures, missing language or title | Whether alt text is accurate, whether a task can be finished, whether an error is understandable |
| Keyboard pass | Traps, missing focus, mouse-only widgets | Whether a screen reader user understands the page |
| Screen reader pass | Names, roles, form labels, status messages | Visual contrast and layout at zoom |
| PDF check | Title, language, tagged text vs image-only files | Whether the document is the right one to publish |

No combination of these tests is a guarantee against a claim. They are how you find and fix barriers.

## Why Overlay Widgets Do Not Guarantee ADA Website Compliance

Some products claim a single line of JavaScript makes a site "ADA compliant." [Accessibility overlays](/comparisons/accessibe-vs-accessbell) change the page in the visitor's browser. They do not add a missing form label to your source, tag a PDF, or repair a keyboard trap in a third-party widget. They can also conflict with the assistive technology people already use.

ADA.gov tells site owners to use overlays carefully, the same way they should use automated checkers. Sites that installed widgets have still faced claims. Durable ADA website compliance comes from fixing the underlying code and keeping it fixed. Read [accessibility overlay lawsuits](/blog/accessibility-overlay-lawsuits) for how those claims have played out. If you are comparing products, see the [best website accessibility software for small businesses](/blog/best-ada-compliance-software-for-small-businesses).

## ADA Website Compliance and Lawsuit Risk

Website accessibility claims often start with barriers that are easy to find: missing text alternatives, unlabeled checkout or contact fields, unnamed buttons, low contrast, mouse-only menus, videos without captions, and image-only PDFs.

If a demand letter or complaint arrives, do not treat this article as a response plan. Read [what to do after an ADA compliance lawsuit](/blog/ada-lawsuit-what-to-do), the [ADA lawsuit process](/blog/ada-lawsuit-process), and [ADA website lawsuits by industry](/blog/ada-website-lawsuits-by-industry). Which sectors see claims, and which page flows those claims name, is covered on the industry page. A documented testing and fix history is useful to hand to counsel. It is not a defense by itself.

After you scan, fix barriers that stop a real task first: buying, booking, applying or contacting you. Then keep monitoring. Sites change.

## International Requirements to Be Aware Of

If you serve customers outside the U.S., other laws may apply:

- **European Accessibility Act (EAA)**, applicable from June 28, 2025, covers many consumer products and services and relies on the harmonized standard EN 301 549.
- **Section 508** requires U.S. federal agencies, and effectively their vendors, to meet WCAG 2.0 AA.
- **AODA** in Ontario, Canada requires many organizations to meet WCAG 2.0 AA.
- **The Equality Act 2010** in the UK requires reasonable adjustments, and public sector bodies must meet WCAG 2.2 AA under the 2018 accessibility regulations.

Targeting WCAG 2.2 AA puts you in a strong position across those regimes. For the EU detail, read [the European Accessibility Act: technical aspects of compliance](/blog/european-accessibility-act-technical-compliance).

## Next Steps for ADA Compliance for Websites

ADA compliance for websites is ongoing work: test, fix the code, retest, and keep a record. WCAG 2.1 AA is required for Title II entities on the dates above, and it is the de facto benchmark for Title III businesses. WCAG 2.2 AA is the forward-looking target.

[Scan one public page free](#check-your-site), run the [WCAG 2.1 AA checker](/tools/wcag-2-1-aa-checker), get a [Domain Audit](/solutions/domain-audit) for up to 500 pages, or see [AccessBell pricing](/pricing) for monitoring. For a single page named in a letter, a [Page Report](/solutions/page-report) covers that URL only.

Running a specific platform? Use the ADA compliance checkers for [Shopify](/platforms/shopify/ada-compliance-checker), [WordPress](/platforms/wordpress/ada-compliance-checker), [WooCommerce](/platforms/woocommerce/ada-compliance-checker), [Wix](/platforms/wix/ada-compliance-checker), [Squarespace](/platforms/squarespace/ada-compliance-checker) and [Webflow](/platforms/webflow/ada-compliance-checker), or see [all ADA compliance checkers by platform](/platforms). Industry checkers live at [accessibility checkers by industry](/industries).

Want the hands-on product walkthrough? Read [ADA website accessibility: how to use AccessBell](/blog/ada-website-accessibility).
