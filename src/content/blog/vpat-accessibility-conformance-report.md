---
title: 'VPAT Accessibility Conformance Report: How to Prepare One'
seoTitle: 'VPAT Accessibility Conformance Report: How to Prepare One'
description: 'Asked for a VPAT? Learn what a VPAT accessibility conformance report is, which edition to use, and how to test your website before you fill one out.'
pubDate: 2026-12-21
updatedDate: 2026-12-23
category: 'Compliance'
contributors:
  - author: joseph-edwards
    role: Author
history:
  - date: 2026-12-23
    note: 'Added a link from the 508 edition guidance to the Section 508 compliance checker.'
  - date: 2026-12-21
    note: 'First published. VPAT facts checked against the ITI VPAT page (editions, version 2.5Rev of April 2025, and the FAQ on ACRs, certification and updates). Automated-testing limits checked against ADA.gov web guidance.'
related: ['website-accessibility-report', 'website-accessibility-audit-cost', 'automated-vs-manual-accessibility-testing']
faqs:
  - q: 'What is a VPAT accessibility conformance report?'
    a: 'A VPAT (Voluntary Product Accessibility Template) is a blank template published by the Information Technology Industry Council (ITI). When a company fills it out for a specific product or service, ITI calls the finished document an Accessibility Conformance Report, or ACR. Buyers use it to see how the product supports accessibility standards such as WCAG.'
  - q: 'Which VPAT edition should I use for a website?'
    a: 'ITI says to choose the edition based on the standards that apply to your product, customer or market. It offers editions for WCAG, U.S. Section 508 and the European EN 301 549 standard, plus an International Edition that includes all three. For a commercial website sold to U.S. businesses, the WCAG edition is the usual choice; a federal buyer will usually ask for the Section 508 edition.'
  - q: 'Is there a VPAT certification or a pass/fail score?'
    a: 'No. ITI says it does not review, approve or certify completed VPATs or ACRs, and that there is no official certification, approval or pass/fail rating. The report describes how the product performs against individual accessibility criteria.'
  - q: 'Can an automated scan fill out a VPAT?'
    a: 'Not by itself. A scan can list code-level failures such as missing alt text, low contrast and unlabeled fields, which helps you write accurate remarks. Many criteria need a person to judge them, and ADA.gov says automated checkers need to be used carefully. Test by hand, including with a keyboard and a screen reader, before you mark a criterion as supported.'
  - q: 'When should I update my VPAT or ACR?'
    a: 'ITI says to review or update it when the product changes in ways that could affect accessibility, or when the relevant standards or requirements change. For a website, that means after a redesign, a new checkout or booking flow, a theme change or a major plugin update.'
---

A VPAT accessibility conformance report is what many buyers, schools and government agencies ask for when they want to know how accessible your website or software is. VPAT stands for Voluntary Product Accessibility Template. This guide explains what a VPAT is, how it becomes an Accessibility Conformance Report (ACR), which edition to use, and how to test your site before you fill one out.

## What Is a VPAT Accessibility Conformance Report?

The [Information Technology Industry Council (ITI)](https://www.itic.org/policy/accessibility/vpat) describes the VPAT as a tool that helps companies explain how their information and communications technology products and services support accessibility standards. ITI draws a clear line between the two names:

- **The VPAT is the blank template.** ITI develops and maintains it, and it is free for anyone to use.
- **The ACR is the completed document.** Once the VPAT is filled out for a specific product or service, the finished document is called an Accessibility Conformance Report.

In practice, people say "send us your VPAT" when they mean the completed ACR. ITI says a VPAT may be requested or required as part of a procurement process, and that the company that knows the product best, usually the product owner, is generally best positioned to complete it accurately.

The latest version, VPAT 2.5Rev, was released in April 2025.

## Which VPAT Edition to Use

ITI offers four editions of VPAT 2.5Rev. Choose the one that matches the standards your buyer or market uses.

| Edition | Standards it reports against | Typical use |
|---|---|---|
| WCAG | Web Content Accessibility Guidelines | Commercial buyers and websites |
| 508 | U.S. Section 508 | U.S. federal agencies and their suppliers |
| EN 301 549 | The European accessibility standard for ICT | Buyers in the European Union |
| INT | All three of the above | Products sold across several markets |

If a buyer names an edition, use that one. If not, ask which standard they need before you start testing, because the criteria you have to report on depend on it. For a federal buyer asking for the 508 edition, start with the [Section 508 compliance checker](/tools/section-508-checker), which scans a page against WCAG 2.0 AA, the web baseline in the Revised 508 Standards.

## There Is No VPAT Certification

ITI states that it does not review, approve or certify completed VPATs or ACRs, and that there is no official VPAT or ACR certification, approval or pass/fail rating. A third-party review is generally optional, although ITI notes that a customer or government agency may require an independent review as part of a procurement or contract.

That matters for how you write the report. An ACR is a description of how your product performs against each criterion, not a certificate. Marking every criterion "Supports" without testing is a claim a buyer can check.

## How to Prepare a VPAT for a Website

The order below keeps the report tied to real test results.

1. **Define the scope.** Write down which site, which pages and which version or date the report covers. A report on your marketing site does not cover a separate customer portal or app.
2. **Pick the edition** your buyer asked for, as described above.
3. **Test a representative sample.** The W3C's [WCAG-EM methodology](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/) describes five steps: define the scope, explore the website, select a representative sample, evaluate the sample, and report the findings. Include your key flows, such as checkout, booking, sign-in and contact forms.
4. **Combine automated and manual testing.** Run an automated scan across the site, then test by hand with a keyboard and a screen reader. ADA.gov's [web accessibility guidance](https://www.ada.gov/resources/web-guidance/) says automated checkers "need to be used carefully." See [automated vs manual accessibility testing](/blog/automated-vs-manual-accessibility-testing) for which checks fall on which side.
5. **Fill in each criterion.** For each row, record the conformance level the template asks for and add remarks that explain the findings, including any known exceptions.
6. **Date the report and plan updates.** ITI says to update the ACR when the product changes in ways that could affect accessibility or when the relevant standards change.

## Where Automated Testing Helps, and Where It Does Not

An automated scan is a fast way to find code-level failures across many pages: images without alt text, text with low contrast, form fields without labels, buttons without names, and a missing page language. Those findings give you specific remarks to write.

A scan cannot decide whether alt text is meaningful, whether the focus order makes sense, whether captions are accurate, or whether an error message is understandable. Those criteria need a person. Treat automated results as evidence for the report, not as the report itself.

## Use a Domain Audit as the Starting Point

AccessBell offers three ways to test a website:

- **Free scan:** one page, no account. [Run a free scan](/#scan) to see real failures on your site.
- **[Page Report](/solutions/page-report), $19 one time:** one page with every issue, its fix and a PDF.
- **[Domain Audit](/solutions/domain-audit), $79 one time:** up to 500 pages found from your sitemap and home page links, each tested against WCAG 2.2 AA, with every issue and its fix, a PDF evidence pack, a dated good-faith summary and an accessibility statement.

The Domain Audit is automated, so it does not complete a VPAT for you and it does not certify conformance. It gives you a dated list of code-level failures across the site, which is a useful starting point before manual testing and before you write the ACR. If you want the site rechecked as it changes, [Pro](/app/signup) rescans daily and emails you when something new breaks: a 3-day free trial, then $29 per domain per month or $199 per year.

## VPAT, Accessibility Statement or Audit Report?

These documents are often confused:

- **An ACR (completed VPAT)** reports conformance criterion by criterion in ITI's template, usually for a buyer.
- **An accessibility statement** is a public page that tells visitors your accessibility commitment, the standard you aim for, known limitations and how to report a problem. You can draft one with the [accessibility statement generator](/tools/statement-generator).
- **An audit report** lists the issues found, where they are and how to fix them. See [how to create a website accessibility report](/blog/website-accessibility-report).

An audit report and scan results support the other two: they are the evidence behind what the statement and the ACR say.

Asked for a VPAT and not sure where your site stands? [Get the Domain Audit for $79](/solutions/domain-audit), or [start with a free scan](/#scan).
