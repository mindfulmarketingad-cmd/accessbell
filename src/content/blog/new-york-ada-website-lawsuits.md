---
title: 'New York ADA Website Lawsuits: Federal, NYSHRL and NYCHRL'
seoTitle: 'New York ADA Website Lawsuits: Federal & NYSHRL Guide'
description: 'New York ADA website lawsuits can rest on the ADA, the NYSHRL and the NYCHRL. The WCAG barriers complaints name, and what to do after a letter.'
pubDate: 2026-12-23
category: 'Compliance'
contributors:
  - author: joseph-edwards
    role: Author
history:
  - date: 2026-12-23
    note: 'First published. Federal Title III checked against 42 U.S.C. §§ 12181 and 12182 and ADA.gov web guidance (March 18, 2022). NYSHRL checked against N.Y. Exec. Law §§ 292(9) and 296. NYCHRL checked against N.Y.C. Admin. Code § 8-107, including the public-accommodation and reasonable-accommodation subdivisions, from the NYC Commission on Human Rights Title 8 text. WCAG criteria checked against the W3C WCAG 2.1 and WCAG 2.2 Recommendations. This article is general information, not legal advice.'
related: ['ada-website-lawsuits-by-industry', 'ada-lawsuit-what-to-do', 'accessibility-overlay-lawsuits']
faqs:
  - q: 'Can a New York business be sued over its website under the ADA?'
    a: 'Yes. Title III of the ADA covers private businesses that are public accommodations, and the Department of Justice says those businesses must make the goods and services they offer online accessible. Private plaintiffs can sue for a court order to fix the barriers. This is general information, not legal advice.'
  - q: 'Do New York ADA website lawsuits also use state or city law?'
    a: 'They can. The New York State Human Rights Law (N.Y. Exec. Law § 296) and, for places or providers of public accommodation in New York City, the New York City Human Rights Law (N.Y.C. Admin. Code § 8-107) independently prohibit disability discrimination. A claim can name more than one of these laws. Ask a lawyer which ones apply to your business.'
  - q: 'Does a New York website have to meet WCAG 2.1 or 2.2 Level AA?'
    a: 'The ADA statute does not name WCAG. ADA.gov points to WCAG as helpful guidance, and WCAG 2.1 and 2.2 Level AA are the technical standards most often used to test a site. Meeting those criteria is how you remove the barriers a complaint can describe. It is not a certificate that you cannot be sued.'
  - q: 'Will an accessibility overlay stop a New York ADA website lawsuit?'
    a: 'No. An overlay is a script that runs on top of the page. Missing form labels, unlabeled buttons, keyboard traps and low contrast stay in the HTML and CSS. See our guide to accessibility overlay lawsuits for why widgets do not repair those source-code failures.'
  - q: 'What should I do first if I get a demand letter in New York?'
    a: 'Preserve the letter and the pages it names, call a lawyer who defends these cases, and do not contact the sender yourself. Then run a baseline audit of checkout, navigation and forms, fix the failures in the source code, and keep a dated record of what you tested and changed. This is not legal advice.'
---

**New York ADA website lawsuits** can rest on more than one law at once. A business that serves the public in New York can face a federal claim under Title III of the Americans with Disabilities Act, a state claim under the New York State Human Rights Law, and, in New York City, a city claim under the New York City Human Rights Law. This guide explains those three layers, the WCAG 2.1 and 2.2 Level AA barriers complaints most often describe, and a practical order of work if a letter or complaint arrives. For the free New York checker and a short overview of the state landscape, use [New York website accessibility law](/state-accessibility-laws/new-york). This page is the lawsuit-response guide that sits next to it.

*This article is general information, not legal advice. If you received a demand letter or were served, talk to a lawyer licensed in New York who defends these cases.*

<aside class="key-facts" aria-labelledby="ny-lawsuit-key-facts">
<h2 id="ny-lawsuit-key-facts">Key facts: New York ADA website lawsuits</h2>
<p><small>Last updated December 23, 2026.</small></p>
<ul>
<li>Title III of the ADA prohibits disability discrimination by public accommodations in the full and equal enjoyment of their goods and services (<a href="https://www.law.cornell.edu/uscode/text/42/12182">42 U.S.C. § 12182</a>). The covered businesses are listed in <a href="https://www.law.cornell.edu/uscode/text/42/12181">42 U.S.C. § 12181(7)</a>.</li>
<li><a href="https://www.ada.gov/resources/web-guidance/">ADA.gov's web guidance</a> (March 18, 2022) says the Department of Justice has consistently taken the position that the ADA's requirements apply to the goods, services, privileges, or activities public accommodations offer on the web.</li>
<li>The New York State Human Rights Law makes it unlawful for a place of public accommodation to deny accommodations, advantages, facilities or privileges because of disability (<a href="https://www.nysenate.gov/legislation/laws/EXC/296">N.Y. Exec. Law § 296</a>).</li>
<li>The New York City Human Rights Law independently requires full and equal enjoyment of a place or provider of public accommodation (<a href="https://www.nyc.gov/assets/cchr/downloads/pdf/Title-8-Text-of-the-Law.pdf">N.Y.C. Admin. Code § 8-107</a>).</li>
</ul>
</aside>

## Why New York ADA Website Lawsuits Cite Federal and State Law

Federal Title III is the starting point. [42 U.S.C. § 12181 et seq.](https://www.law.cornell.edu/uscode/text/42/12181) defines public accommodations to include stores, restaurants, hotels, banks, doctors' offices, lawyers' offices and other service establishments, if their operations affect commerce. [42 U.S.C. § 12182(a)](https://www.law.cornell.edu/uscode/text/42/12182) then says no individual shall be discriminated against on the basis of disability in the full and equal enjoyment of those goods and services.

[ADA.gov's Guidance on Web Accessibility and the ADA](https://www.ada.gov/resources/web-guidance/) applies that rule to websites. It lists barriers such as poor color contrast, missing alt text, inaccessible online forms, and mouse-only navigation. It also says businesses have flexibility in how they comply, and that WCAG and the Section 508 Standards are existing technical standards that provide helpful guidance. The Department does not treat that page as a regulation with the force of law. Courts and demand letters still use it, and they still use WCAG, as the practical test of whether a site can be used.

New York adds two civil-rights statutes that do not depend on the ADA.

The **New York State Human Rights Law (NYSHRL)** is Article 15 of the Executive Law. [N.Y. Exec. Law § 292(9)](https://www.nysenate.gov/legislation/laws/EXC/292) defines a place of public accommodation, resort or amusement to include hotels, restaurants, wholesale and retail stores, clinics, hospitals and many other places that deal with the public. [N.Y. Exec. Law § 296(2)](https://www.nysenate.gov/legislation/laws/EXC/296) makes it an unlawful discriminatory practice for the owner, operator or employee of such a place, because of disability, to refuse, withhold or deny any of the accommodations, advantages, facilities or privileges of that place. Subdivision 2(c) treats a refusal to provide reasonable modifications or auxiliary aids, and a failure to remove certain barriers where removal is readily achievable, as discriminatory practices.

The **New York City Human Rights Law (NYCHRL)** is Title 8 of the Administrative Code. [N.Y.C. Admin. Code § 8-107(4)](https://www.nyc.gov/assets/cchr/downloads/pdf/Title-8-Text-of-the-Law.pdf) makes it unlawful for a place or provider of public accommodation to deny full and equal enjoyment of its accommodations, advantages, services, facilities or privileges because of disability. Section 8-107 also requires covered entities to provide reasonable accommodation for disability and, in public accommodations, to engage in a cooperative dialogue when they know an accommodation may be needed.

A New York business can therefore see **New York ADA website lawsuits** pleaded under the ADA alone, under the NYSHRL, under the NYCHRL, or under more than one of them. Which combination applies depends on where the business operates, where the customer is, and how the complaint is written. That is a question for counsel, not for a scan report.

For industry patterns across the country, see [ADA website lawsuits by industry](/blog/ada-website-lawsuits-by-industry). For the first week after you are served, see [what to do after an ADA lawsuit](/blog/ada-lawsuit-what-to-do).

## WCAG Barriers Named in New York ADA Website Lawsuits

Complaints and demand letters describe what a person could not do on the site. The technical failures behind those stories map to [WCAG 2.1](https://www.w3.org/TR/WCAG21/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level AA. These are the barriers that show up again and again. This is not a ranking, and it is not a count of cases.

| Barrier a visitor hits | Typical WCAG 2.2 AA failure | What to check |
| --- | --- | --- |
| A form field with no name a screen reader can announce | 1.3.1 Info and Relationships; 3.3.2 Labels or Instructions; 4.1.2 Name, Role, Value | Checkout, account, contact and booking fields have a visible label tied to the input |
| A menu, cart drawer or dialog that cannot be used without a mouse, or that traps Tab | 2.1.1 Keyboard; 2.1.2 No Keyboard Trap; 2.4.3 Focus Order | Every control works with Tab, Shift+Tab, Enter and Escape, and focus can leave the widget |
| A button or link announced as "button" or "click here" | 2.4.4 Link Purpose; 4.1.2 Name, Role, Value; 2.5.3 Label in Name | Icon buttons, cart controls and "read more" links have a name that says what they do |
| Text or a control that is too faint to read | 1.4.3 Contrast (Minimum); 1.4.11 Non-text Contrast | Body text is at least 4.5:1; large text and UI parts meet their own minima |
| Checkout that cannot be finished | The form, keyboard, name and contrast failures above, on the cart and payment steps | A person using only a keyboard, and a person using a screen reader, can place an order |
| A product, menu or banner image with no text alternative | 1.1.1 Non-text Content | Informative images have alt text; decorative images have empty alt |

ADA.gov's examples line up with the same list: form labels, error identification, keyboard access, contrast and alt text. Automated tools catch many of these code failures. They do not judge whether alt text is meaningful or whether a checkout error is understandable. Pair a scan with a keyboard and screen-reader check, as ADA.gov recommends.

## What to Do After a New York ADA Website Lawsuit Letter or Complaint

If a letter or a summons arrives, work in this order. Deadlines are short, and a default is worse than a conversation with counsel. This sequence is informational, not legal advice.

1. **Preserve evidence.** Save the letter or complaint, the envelope or email headers, and a dated copy of the pages named. Do not quietly rewrite those pages before your lawyer has seen them. Note the date you received the papers.
2. **Consult counsel.** Give everything to a lawyer who defends ADA and New York civil-rights cases. Do not call the sender, and do not promise a fix or a payment in writing on your own.
3. **Run a baseline audit.** Scan the named URLs and the templates they share. A [free one-page scan](/) needs no account. A [$19 Page Report](/solutions/page-report) covers one page in full, with the PDF and fix code. A [$79 Domain Audit](/solutions/domain-audit) tests up to 500 pages once.
4. **Prioritize checkout, navigation and forms.** Those flows are how a customer buys, books or contacts you. Fix missing labels, keyboard access, unlabeled controls, contrast and alt text in the source code, then retest with a keyboard.
5. **Document ongoing monitoring.** Keep dated scan results and a fix log. If the site keeps changing, [Pro](/pricing) starts with a 3-day free trial, then $29 per domain per month or $199 per year. A card is added at checkout, and you are not charged if you cancel before the trial ends.

If the papers are a demand letter rather than a filed complaint, also read [what an ADA demand letter means](/blog/ada-demand-letter). If you were served, follow [what to do after an ADA lawsuit](/blog/ada-lawsuit-what-to-do) with your lawyer.

## Why Overlay Widgets Do Not Fix New York ADA Website Lawsuits

An overlay widget is JavaScript that changes the page in the visitor's browser. It does not rewrite the HTML your server sends. Missing labels, a `div` used as a button, a menu that opens only on hover, and low-contrast text stay in the DOM. A tester using a keyboard or a screen reader still meets those failures.

ADA.gov says automated checkers and overlays "can be helpful tools" but "need to be used carefully," and that a "clean" report "does not necessarily mean everything is accessible." Lasting repairs belong in the templates. For the lawsuit record on sites that already run widgets, read [accessibility overlay lawsuits](/blog/accessibility-overlay-lawsuits).

## How to Check Your Site Before a New York ADA Website Lawsuit

You do not need a letter to start. Pick the pages a customer uses to finish a task: home, a product or menu page, the cart, checkout or booking, and the contact form. Scan one of them free on the [homepage](/). If that page fails, the same header, form and checkout templates usually fail elsewhere.

- **One page, full detail:** a [$19 Page Report](/solutions/page-report) is a one-time PDF and fix code for a single URL.
- **The whole site, once:** a [$79 Domain Audit](/solutions/domain-audit) tests up to 500 pages and returns a prioritized fix list.
- **Keep it from sliding back:** [start a 3-day Pro trial](/pricing), then $29 per domain per month or $199 per year. Cancel before the trial ends and you are not charged.

No tool can promise that a site is fully accessible or that a business will not be sued. A tested, fixed and documented site is still the position you want if a New York claim arrives.

## Not Legal Advice

This page summarizes federal, New York State and New York City statutes and public agency guidance in general terms. It is not legal advice, and reading it does not create an attorney-client relationship. Talk to a lawyer licensed in New York who defends ADA, NYSHRL and NYCHRL cases.
