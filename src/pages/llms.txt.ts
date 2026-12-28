// /llms.txt: a Markdown map of the site for AI assistants and LLM crawlers (https://llmstxt.org).
// Generated at build time, so new posts, help articles and tools are listed automatically.
import type { APIRoute } from 'astro';
import { isNoindexPost, postPath } from '../lib/posts';
import { getCollection } from 'astro:content';
import { SITE, absoluteUrl } from '../config/site';
import { PLAN } from '../data/pricing';
import { CHECKERS, checkerPath } from '../data/checkers';
import { PLATFORMS, platformHome, platformCheckers } from '../data/platforms';
import { SOLUTIONS, solutionPath } from '../data/solutions';
import { COMPARISONS, comparisonPath } from '../data/comparisons';
import { INDUSTRIES, industryPath } from '../data/industries';
import { STATE_LAWS, stateLawPath } from '../data/state-laws';
import { CRITERIA } from '../../server/wcag-criteria.js';
import { criterionPath } from '../lib/wcag-pages';
import { helpByCategory, articlePath, categoryPath } from '../lib/help';

const link = (title: string, path: string, note?: string) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ''}`;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).filter((p) => !isNoindexPost(p)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const help = await helpByCategory();

  const sections: [string, string[]][] = [
    [
      'Product',
      [
        link('Home', '/', 'Website accessibility monitoring tool. A free scan checks one public page. Pro monitors the site and applies fixes you approve.'),
        link('Pricing', '/pricing', `${PLAN.name} plan: $${PLAN.price} per domain per month or $${PLAN.annualPrice} per domain per year, up to ${PLAN.urlsPerDomain} monitored URLs per domain, 3-day free trial.`),
        link('Methodology', '/methodology', 'How scans work: the axe-core engine, what automated testing covers and what needs manual review.'),
        link('About', '/about'),
        link('Contact', '/contact', `Sales and support. Email ${SITE.email}.`),
      ],
    ],
    [
      'Free Tools',
      [
        link('All free tools', '/resources'),
        ...CHECKERS.map((c) => link(c.name, checkerPath(c), c.description)),
        link('WCAG Color Contrast Checker', '/tools/contrast-checker', 'Check the contrast ratio of any text and background colors against WCAG AA and AAA.'),
        link('ADA Ramp Slope Calculator', '/tools/ada-ramp-slope-calculator', 'Minimum ramp run, landings and handrails from a rise, using the 2010 ADA Standards sections 405 and 505.'),
        link('Free PDF Accessibility Checker', '/tools/pdf-accessibility-checker', 'Check a PDF for WCAG and PDF/UA issues in the browser, with no upload.'),
        link('Chart and Infographic Color Checker', '/tools/chart-color-checker', 'Check chart colors for 3:1 contrast and color blindness.'),
        link('Accessibility Statement Generator', '/tools/statement-generator', 'Create a custom accessibility statement for your website.'),
        link('Free Accessibility Icon Set', '/tools/free-accessibility-icon-set', 'Free SVG and PNG accessibility icons, licensed CC BY 4.0.'),
      ],
    ],
    ['Guides', posts.map((p) => link(p.data.title, postPath(p), p.data.description))],
    [
      'WCAG Success Criteria',
      [link('WCAG 2.2 Success Criteria', '/wcag', 'Plain-English guide to all 86 WCAG 2.2 success criteria, grouped by principle and guideline.')],
    ],
    [
      'Help Center',
      [
        link('Help Center', '/resources/help-center', 'How to use every AccessBell feature.'),
        ...help.flatMap((g) => [link(g.title, categoryPath(g.id)), ...g.articles.map((a) => link(a.data.title, articlePath(a), a.data.description))]),
      ],
    ],
    [
      'Optional',
      [
        ...Object.values(CRITERIA).map((c) => link(`WCAG ${c.sc} ${c.name}`, criterionPath(c.sc), `Level ${c.level}, added in WCAG ${c.version}.`)),
        link('Solutions: monitoring, automated fixes and the Compliance Vault', '/solutions'),
        link('Fix ads compliance issues on ad landing pages', '/solutions/google-ads-accessibility', 'Google Ads destination policies are not a WCAG checklist. Scan the landing page, then fix the accessibility issues in the code.'),
        link('Live Statement', '/solutions/live-statement', 'A public accessibility statement tied to scan dates. Not a legal compliance claim.'),
        link('Shopify checkout accessibility study', '/resources/shopify-checkout-accessibility-study', 'Upcoming study plan. Methodology only. No results.'),
        link('Website accessibility monitoring tool guide', '/resources/website-accessibility-monitoring-tool', 'WCAG-EM checklist: what a monitoring tool can flag, what a person must judge, and how often to rescan. Sources: W3C and ADA.gov.'),
        link('WCAG 2.2 checklist for online stores', '/resources/wcag-2-2-checklist-for-online-stores', 'The nine new WCAG 2.2 success criteria, mapped to product pages, carts, and checkout. Sources: W3C, ADA.gov, and WebAIM.'),
        link('BigCommerce accessibility checklist', '/resources/bigcommerce-accessibility-checklist', 'BigCommerce Stencil theme, Page Builder alt text, product option, Script Manager and Optimized One-Page Checkout checks mapped to WCAG 2.2, from BigCommerce’s developer docs and Help Center.'),
        link('Webflow accessibility checklist', '/resources/webflow-accessibility-checklist', 'Alt text, Audit panel limits, headings, focus styles on tabs, dropdowns, sliders and the navbar, forms, and CMS images, mapped to WCAG 2.2 from Webflow Help.'),
        link('Drupal accessibility checklist', '/resources/drupal-accessibility-checklist', 'Olivero and custom theme, image field alt text, CKEditor 5 headings and language, Inline Form Errors, AJAX announcements and contributed module checks mapped to WCAG 2.2, plus a Drupal accessibility audit plan, from Drupal.org.'),
        link('WordPress accessibility checklist', '/resources/wordpress-accessibility-checklist', 'The 18 accessibility-ready theme requirements mapped to WCAG 2.2, plus alt text, heading, form and plugin checks, from WordPress.org, the theme review and coding standards handbooks, and the Image block docs.'),
        link('WooCommerce accessibility checklist', '/resources/woocommerce-accessibility-checklist', 'WooCommerce theme, product image, variation, cart and checkout checks mapped to WCAG 2.2, from WooCommerce’s accessibility docs and its June 30, 2025 conformance report.'),
        link('Shopify accessibility checklist', '/resources/shopify-accessibility-checklist', 'Shopify theme, product page, cart drawer, app and checkout checks, from Shopify Help, Shopify.dev and the March 2026 Shopify Checkout VPAT, mapped to WCAG 2.2.'),
        link('Squarespace accessibility checklist', '/resources/squarespace-accessibility-checklist', 'Squarespace editor fields for alt text, headings, contrast, focus, and checkout, mapped to WCAG 2.2. Sources: Squarespace Help, the W3C, and ADA.gov.'),
        link('Wix accessibility checklist', '/resources/wix-accessibility-checklist', 'What the Wix Accessibility Wizard scans, the pages it does not scan, and the WCAG 2.2 checks those tasks affect. Sources: Wix Help, the W3C, and ADA.gov.'),
        link('Comparisons: AccessBell vs other accessibility tools', '/comparisons'),
        ...COMPARISONS.map((c) => link(`${c.name} vs. AccessBell`, comparisonPath(c))),
        ...SOLUTIONS.map((x) => link(x.h1, solutionPath(x))),
        link('Accessibility checkers by platform', '/platforms'),
        link('Accessibility checkers by industry', '/industries'),
        link('Website accessibility laws by state', '/state-accessibility-laws'),
        ...PLATFORMS.map((p) => link(`${p.name} Accessibility Checkers`, platformHome(p))),
        ...PLATFORMS.flatMap((p) => platformCheckers(p).filter((c) => ['accessibility-checker', 'ada-compliance-checker'].includes(c.id)).map((c) => link(c.label, c.href))),
        ...INDUSTRIES.map((i) => link(i.h1 ?? `${i.name} Accessibility Checker`, industryPath(i))),
        ...STATE_LAWS.map((s) => link(`${s.name} Website Accessibility Checker`, stateLawPath(s))),
        link('Privacy Policy', '/privacy'),
        link('Terms of Service', '/terms'),
        link('Disclaimer', '/disclaimer'),
      ],
    ],
  ];

  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} (${SITE.domain}) is a ${SITE.tagline.toLowerCase()}. Key facts:

- The free scan checks one public page at a time against WCAG 2.2 AA, WCAG 2.1 AA, the ADA, Section 508 or EN 301 549, with no account needed. It shows how many issues were found and their severity. Pro, the monitoring plan, shows each issue, the failing code and the fix.
- The paid ${PLAN.name} plan costs $${PLAN.price} per domain per month or $${PLAN.annualPrice} per domain per year billed annually, both after a 3-day free trial, with the same features. It monitors up to ${PLAN.urlsPerDomain} URLs per domain with daily rescans, tracks issues over time and emails alerts when new issues appear. You can apply fixes you approve, such as alt text, button names and the page language. Nothing is applied until you approve it. This is not an overlay.
- Scans run the open-source axe-core engine in a real browser. Automated testing finds many but not all accessibility issues, so every report also lists the WCAG criteria that need manual review.
- Content on this site explains technical standards and is not legal advice.

${sections.map(([title, lines]) => `## ${title}\n\n${lines.join('\n')}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
