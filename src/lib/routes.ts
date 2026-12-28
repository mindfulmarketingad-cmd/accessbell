import { getCollection } from 'astro:content';
import { isWcagGuide, guideSc } from './posts';
import { helpByCategory, articlePath, categoryPath } from './help';
import { CHECKERS, checkerPath } from '../data/checkers';
import { PLATFORMS, platformHome, platformCheckers, platformId } from '../data/platforms';
import { SOLUTIONS, solutionPath } from '../data/solutions';
import { COMPARISONS, comparisonPath } from '../data/comparisons';
import { USE_CASES, useCasePath } from '../data/use-cases';
import { INDUSTRIES, industryPath } from '../data/industries';
import { STATE_LAWS, stateLawPath } from '../data/state-laws';
import { CRITERIA } from '../../server/wcag-criteria.js';
import { criterionPath } from './wcag-pages';
import { CRITERION_GUIDES, GUIDE_UPDATED } from '../data/wcag-criterion-guides';

/** lastmod is only set where the page has a real content date; sitemaps omit it otherwise. */
export type RouteEntry = { path: string; label: string; note?: string; lastmod?: Date; group: 'main' | 'blog' | 'authors' | 'help' | 'company' | 'wcag' };

/** Date the static pages were last meaningfully changed. Bump when editing them. */
const STATIC_LASTMOD = new Date('2026-09-30');

const STATIC: Omit<RouteEntry, 'lastmod'>[] = [
  { path: '/', label: 'Home', note: 'Free website accessibility checker', group: 'main' },
  { path: '/pricing', label: 'Pricing', note: 'Pro plan and features', group: 'main' },
  { path: '/solutions/page-report', label: 'Single Page Accessibility Report', note: 'Full issue detail, fixes and a PDF for one page, $19 one-time', group: 'main' },
  { path: '/solutions/domain-audit', label: 'Website Accessibility Audit', note: 'Full audit of up to 500 pages with a PDF evidence pack, $79 one-time', group: 'main' },
  { path: '/solutions/google-ads-accessibility', label: 'Fix Ads Compliance Issues', note: 'What a Google Ads accessibility disapproval means, and how to check the landing page', group: 'main' },
  { path: '/solutions/live-statement', label: 'Live Accessibility Statement', note: 'A public accessibility statement that shows the standard you follow and the last scan date', group: 'main' },
  { path: '/resources/shopify-checkout-accessibility-study', label: 'Shopify Checkout Accessibility Study', note: 'Methodology for an upcoming study. No results yet.', group: 'main' },
  { path: '/resources/website-accessibility-monitoring-tool', label: 'Website Accessibility Monitoring Tool Guide', note: 'WCAG-EM checklist: what a monitoring tool can flag, what a person must judge, and how often to rescan.', group: 'main' },
  { path: '/resources/wcag-2-2-checklist-for-online-stores', label: 'WCAG 2.2 Checklist for Online Stores', note: 'The nine new WCAG 2.2 success criteria, mapped to product pages, carts, and checkout.', group: 'main' },
  { path: '/resources/squarespace-accessibility-checklist', label: 'Squarespace Accessibility Checklist', note: 'Squarespace editor fields for alt text, headings, contrast, focus, and checkout, mapped to WCAG 2.2.', group: 'main' },
  { path: '/resources/wix-accessibility-checklist', label: 'Wix Accessibility Checklist', note: 'What the Wix Accessibility Wizard scans, what it skips, and the WCAG 2.2 checks those tasks affect.', group: 'main' },
  { path: '/resources/shopify-accessibility-checklist', label: 'Shopify Accessibility Checklist', note: 'Shopify theme, product page, cart drawer, app, and checkout checks from Shopify’s own docs and checkout VPAT.', group: 'main' },
  { path: '/resources/bigcommerce-accessibility-checklist', label: 'BigCommerce Accessibility Checklist', note: 'BigCommerce Stencil theme, Page Builder alt text, Script Manager, and Optimized One-Page Checkout checks from BigCommerce’s own docs.', group: 'main' },
  { path: '/resources/woocommerce-accessibility-checklist', label: 'WooCommerce Accessibility Checklist', note: 'WooCommerce theme, product image, variation, cart, and checkout checks from WooCommerce’s own docs and June 2025 conformance report.', group: 'main' },
  { path: '/resources/webflow-accessibility-checklist', label: 'Webflow Accessibility Checklist', note: 'Alt text, the Audit panel, headings, focus styles, forms, and CMS images from Webflow Help, mapped to WCAG 2.2, including what the Audit panel does not check.', group: 'main' },
  { path: '/resources/drupal-accessibility-checklist', label: 'Drupal Accessibility Checklist', note: 'Olivero and custom theme, image field alt text, CKEditor 5, Inline Form Errors, and contributed module checks from Drupal.org, mapped to WCAG 2.2.', group: 'main' },
  { path: '/resources/wordpress-accessibility-checklist', label: 'WordPress Accessibility Checklist', note: 'The accessibility-ready theme requirements, alt text, headings, forms, and plugin checks from WordPress.org, mapped to WCAG 2.2.', group: 'main' },
  { path: '/blog', label: 'Blog', note: 'Accessibility guides and compliance insights', group: 'main' },
  { path: '/comparisons', label: 'Comparisons', note: 'AccessBell compared with other accessibility tools', group: 'main' },
  { path: '/use-cases', label: 'Use Cases', note: 'How customers use AccessBell to monitor accessibility compliance', group: 'main' },
  { path: '/solutions', label: 'Solutions', note: 'Continuous monitoring, automated fixes and the Compliance Vault', group: 'main' },
  { path: '/tools', label: 'Free Accessibility Tools', note: 'Every free checker, generator and download', group: 'main' },
  { path: '/resources', label: 'Resources', note: 'Research, guides and the Help Center', group: 'main' },
  { path: '/tools/statement-generator', label: 'Accessibility Statement Generator', note: 'Free custom accessibility statement', group: 'main' },
  { path: '/tools/free-accessibility-icon-set', label: 'Free Accessibility Icon Set', note: '17 free SVG and PNG accessibility icons', group: 'main' },
  { path: '/resources/present-state-of-web-accessibility-2026', label: 'Present State of Web Accessibility in 2026', note: 'Research report: WebAIM Million 2026 data and what to fix first', group: 'main' },
  { path: '/resources/web-accessibility-and-seo-impact', label: 'What Impact Does Web Accessibility Have on SEO?', note: 'Research report on accessibility, traffic and rankings', group: 'main' },
  { path: '/tools/pdf-accessibility-checker', label: 'Free PDF Accessibility Checker', note: 'Check PDFs for WCAG and PDF/UA issues in your browser', group: 'main' },
  { path: '/tools/chart-color-checker', label: 'Chart and Infographic Color Checker', note: 'Free chart color checker for color blindness and contrast', group: 'main' },
  { path: '/tools/contrast-checker', label: 'WCAG Color Contrast Checker', note: 'Free color contrast ratio checker', group: 'main' },
  { path: '/tools/ada-ramp-slope-calculator', label: 'ADA Ramp Slope Calculator', note: 'Minimum run, landings and handrails from the 2010 ADA Standards', group: 'main' },
  { path: '/platforms', label: 'Accessibility Checkers by Platform', note: 'WordPress, Shopify, Webflow, Squarespace and Wix', group: 'main' },
  { path: '/industries', label: 'Accessibility Checkers by Industry', note: 'Hotels, restaurants, e-commerce, healthcare and more', group: 'main' },
  { path: '/state-accessibility-laws', label: 'Website Accessibility Laws by State', note: 'State laws and a free checker for each', group: 'main' },
  { path: '/wcag', label: 'WCAG 2.2 Success Criteria', note: 'Plain-English guide to all 86 WCAG 2.2 rules', group: 'main' },
  { path: '/resources/help-center', label: 'Help Center', note: 'Guides for every AccessBell feature', group: 'help' },
  { path: '/authors', label: 'Authors', note: 'The writers and reviewers behind our guides', group: 'authors' },
  { path: '/about', label: 'About', note: 'Our mission and approach', group: 'company' },
  { path: '/methodology', label: 'Methodology', note: 'How we test: the engine, coverage and review process', group: 'company' },
  { path: '/contact', label: 'Contact', note: 'Sales and support', group: 'company' },
  { path: '/disclaimer', label: 'Disclaimer', group: 'company' },
  { path: '/privacy', label: 'Privacy Policy', group: 'company' },
  { path: '/terms', label: 'Terms of Service', group: 'company' },
  { path: '/sitemap', label: 'Sitemap', group: 'company' },
];

/** Platform checker variants kept for users but marked noindex, follow. */
const NOINDEX_PLATFORM_CHECKERS = new Set(['wcag-2-2-checker', 'wcag-2-1-checker', 'section-508-checker', 'en-301-549-checker']);

/** Every indexable URL on the site. Feeds /sitemap and /sitemap.xml. */
export async function getRoutes(): Promise<RouteEntry[]> {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const indexablePosts = posts.filter((p) => !p.data.noindex);
  const newestPost = indexablePosts[0]?.data.updatedDate ?? indexablePosts[0]?.data.pubDate ?? STATIC_LASTMOD;
  const authors = await getCollection('authors');
  const help = await helpByCategory();
  const helpUpdated = (list: { data: { updatedDate: Date } }[]) => new Date(Math.max(...list.map((a) => +a.data.updatedDate)));

  return [
    ...STATIC.map((r) => ({
      ...r,
      // Home and the blog hub list the latest posts, so they change when a post is published.
      lastmod:
        r.path === '/' || r.path === '/blog' || r.path === '/authors'
          ? newestPost
          : r.path === '/use-cases'
            ? new Date(Math.max(...USE_CASES.map((x) => +x.pubDate)))
            : r.path === '/resources/help-center'
            ? helpUpdated(help.flatMap((g) => g.articles))
            : r.path === '/resources/website-accessibility-monitoring-tool'
              ? new Date('2026-11-10T00:00:00Z')
              : r.path === '/resources/wcag-2-2-checklist-for-online-stores'
                ? new Date('2026-11-11T00:00:00Z')
                : r.path === '/resources/squarespace-accessibility-checklist'
                  ? new Date('2026-11-12T00:00:00Z')
                : r.path === '/resources/wix-accessibility-checklist'
                  ? new Date('2026-11-13T00:00:00Z')
                : r.path === '/resources/shopify-accessibility-checklist'
                  ? new Date('2026-12-09T00:00:00Z')
                : r.path === '/resources/woocommerce-accessibility-checklist'
                  ? new Date('2026-12-11T00:00:00Z')
                : r.path === '/resources/bigcommerce-accessibility-checklist'
                  ? new Date('2026-12-12T00:00:00Z')
                : r.path === '/resources/wordpress-accessibility-checklist'
                  ? new Date('2026-12-14T00:00:00Z')
                : r.path === '/resources/drupal-accessibility-checklist'
                  ? new Date('2026-12-15T00:00:00Z')
                : r.path === '/resources/webflow-accessibility-checklist'
                  ? new Date('2026-12-17T00:00:00Z')
                  : r.path === '/tools/ada-ramp-slope-calculator'
                    ? new Date('2026-11-26T00:00:00Z')
                    : undefined,
    })),
    ...CHECKERS.map((c) => ({
      path: checkerPath(c),
      label: c.name,
      note: `Free WCAG ${c.version} Level ${c.level} scan`,
      lastmod:
        c.slug === 'section-508-checker'
          ? new Date('2026-12-23T00:00:00Z')
          : c.slug === 'wcag-2-1-aa-checker'
            ? new Date('2026-12-24T00:00:00Z')
            : undefined,
      group: 'main' as const,
    })),
    ...COMPARISONS.map((c) => ({ path: comparisonPath(c), label: `${c.name} vs. AccessBell`, note: c.kind, lastmod: new Date(`${c.checked}T00:00:00Z`), group: 'main' as const })),
    ...USE_CASES.map((x) => ({ path: useCasePath(x), label: x.h1, note: x.summary, lastmod: x.pubDate, group: 'main' as const })),
    ...SOLUTIONS.map((x) => ({ path: solutionPath(x), label: x.h1, note: x.summary, group: 'main' as const })),
    ...PLATFORMS.map((p) => ({
      path: platformHome(p),
      label: platformId(p) === 'drupal' ? 'Drupal Accessibility Audit and WCAG Checker' : `${p.name} Accessibility Checkers`,
      note: platformId(p) === 'drupal' ? 'Free Drupal accessibility checkers, what a Drupal accessibility audit covers, and the WCAG standard Drupal core targets.' : 'All free checkers for this platform',
      lastmod: platformId(p) === 'drupal' ? new Date('2026-12-17T00:00:00Z') : undefined,
      group: 'main' as const,
    })),
    // The WCAG 2.2, WCAG 2.1, Section 508 and EN 301 549 checker variants of each
    // platform are noindex (Dec 21, 2026), so they are left out of the sitemaps.
    ...PLATFORMS.flatMap((p) =>
      platformCheckers(p)
        .filter((c) => !NOINDEX_PLATFORM_CHECKERS.has(c.id))
        .map((c) => ({ path: c.href, label: c.label, note: `Free ${p.name} scan`, group: 'main' as const })),
    ),
    ...INDUSTRIES.map((ind) => ({ path: industryPath(ind), label: ind.h1 ?? `${ind.name} Accessibility Checker`, note: 'Free scan for this industry', group: 'main' as const })),
    ...STATE_LAWS.map((st) => ({ path: stateLawPath(st), label: `${st.name} Website Accessibility Checker`, note: 'State accessibility law and a free scan', group: 'main' as const })),
    ...Object.values(CRITERIA).map((c) => {
      // Criteria with a written guide take the guide's dates; the rest have no content date.
      const guide = posts.find((p) => isWcagGuide(p) && guideSc(p.id) === c.sc);
      const deep = CRITERION_GUIDES[c.sc];
      const dates = [guide ? guide.data.updatedDate ?? guide.data.pubDate : undefined, deep ? GUIDE_UPDATED : undefined].filter((d): d is Date => Boolean(d));
      return { path: criterionPath(c.sc), label: `${c.sc} ${c.name}`, note: `Level ${c.level} · WCAG ${c.version}`, lastmod: dates.length ? new Date(Math.max(...dates.map((d) => +d))) : undefined, group: 'wcag' as const };
    }),
    ...help.flatMap((g) => [
      { path: categoryPath(g.id), label: g.title, note: `${g.articles.length} articles`, lastmod: helpUpdated(g.articles), group: 'help' as const },
      ...g.articles.map((a) => ({ path: articlePath(a), label: a.data.title, lastmod: a.data.updatedDate, group: 'help' as const })),
    ]),
    ...posts.filter((p) => !isWcagGuide(p) && !p.data.noindex).map((p) => ({
      path: `/blog/${p.id}`,
      label: p.data.title,
      lastmod: p.data.updatedDate ?? p.data.pubDate,
      group: 'blog' as const,
    })),
    ...authors.map((a) => {
      const theirs = posts.filter((p) => p.data.contributors.some((c) => c.author.id === a.id));
      const latest = theirs.reduce((d, p) => Math.max(d, +(p.data.updatedDate ?? p.data.pubDate)), 0);
      return { path: `/authors/${a.id}`, label: a.data.name, note: a.data.jobTitle, lastmod: latest ? new Date(latest) : undefined, group: 'authors' as const };
    }),
  ];
}
