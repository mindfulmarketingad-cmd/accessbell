/**
 * /comparisons/<competitor>-vs-accessbell pages. Competitor facts come only
 * from the linked sources (vendor pages, software directories and press
 * releases). Each comparison has its own `checked` date. Where a vendor does not publish something,
 * the page says so instead of guessing. Update `checked` when you re-verify.
 */
/** A table cell: true = yes, false = no, or a short text answer. */
export type Cell = boolean | string;
export type RowKey =
  | 'price' | 'free' | 'selfServe' | 'flatPrice'
  | 'crawl' | 'monitoring' | 'urls' | 'engine' | 'standards' | 'alerts' | 'pdf'
  | 'codeFix' | 'approvedFix' | 'overlay' | 'manual' | 'expert' | 'suite'
  | 'evidence' | 'fixLog' | 'statement' | 'regulatory';

export type Comparison = {
  slug: string;
  /** Competitor display name, used as "<name> vs. AccessBell" */
  name: string;
  /** Short kind of product, e.g. "Overlay widget" */
  kind: string;
  /** One-line summary for cards */
  summary: string;
  description: string;
  /** Optional full title tag (65 characters or fewer). Defaults to "<name> vs. AccessBell …". */
  seoTitle?: string;
  /** Optional H1. Defaults to "<name> vs. AccessBell". */
  h1?: string;
  /** "The short version" box */
  short: string;
  intro: string[];
  /** Extra sourced sections rendered near the top, after the short version. */
  lead?: { h: string; paras: string[] }[];
  /** Competitor answers. Rows the competitor has no sourced answer for are left out. */
  cells: Partial<Record<RowKey, Cell>>;
  differences: { h: string; text: string }[];
  /** Longer, sourced background sections. Text may contain [label](url) links. */
  background?: { h: string; paras: string[] }[];
  chooseThem: string[];
  chooseUs: string[];
  faqs: { q: string; a: string }[];
  sources: { label: string; href: string }[];
  related: string[];
  checked: string;
  /** Groups similar tools so each page links to its closest alternatives first. */
  category: 'overlay' | 'enterprise' | 'testing';
};

/** The comparison table: groups, row labels and AccessBell's own answers. */
export const ROWS: { group: string; rows: { key: RowKey; label: string; us: Cell }[] }[] = [
  {
    group: 'Pricing and access',
    rows: [
      { key: 'price', label: 'Published price', us: '$29 per domain per month, or $199 per year' },
      { key: 'free', label: 'Free option', us: 'Free one-page scan, no account, and a 3-day free trial' },
      { key: 'selfServe', label: 'Sign up online, no sales call', us: true },
      { key: 'flatPrice', label: 'Price does not rise with traffic', us: true },
    ],
  },
  {
    group: 'Testing and monitoring',
    rows: [
      { key: 'crawl', label: 'Finds pages from your sitemap and links', us: true },
      { key: 'monitoring', label: 'Scheduled rescans', us: 'Every monitored URL, daily' },
      { key: 'urls', label: 'Pages monitored', us: 'Up to 500 URLs per domain' },
      { key: 'engine', label: 'Testing engine', us: 'axe-core in a real Chrome browser' },
      { key: 'standards', label: 'Standards', us: 'WCAG 2.0 to 2.2, ADA, Section 508, EN 301 549' },
      { key: 'alerts', label: 'Email alerts for new serious issues', us: true },
      { key: 'pdf', label: 'PDF accessibility checks', us: true },
      { key: 'suite', label: 'SEO, analytics or content-quality modules', us: false },
    ],
  },
  {
    group: 'Fixing issues',
    rows: [
      { key: 'codeFix', label: 'Failing code and a corrected example for each issue', us: true },
      { key: 'approvedFix', label: 'Apply fixes without a code deploy', us: 'Fixes you approve, with AccessBellFix' },
      { key: 'overlay', label: 'Relies on an overlay widget', us: 'No' },
      { key: 'manual', label: 'Manual testing guidance', us: 'Step-by-step procedures' },
      { key: 'expert', label: 'Expert audits by specialists', us: false },
    ],
  },
  {
    group: 'Compliance and evidence',
    rows: [
      { key: 'evidence', label: 'Exportable evidence package for legal claims', us: true },
      { key: 'fixLog', label: 'Dated log of confirmed fixes', us: true },
      { key: 'statement', label: 'Accessibility statement', us: true },
      { key: 'regulatory', label: 'Legal or regulatory action over compliance claims', us: 'None' },
    ],
  },
];

const OVERLAY_FACT_SHEET = { label: 'Overlay Fact Sheet', href: 'https://overlayfactsheet.com/en/' };

export const COMPARISONS: Comparison[] = [
  {
    slug: 'audioeye-vs-accessbell',
    category: 'overlay',
    name: 'AudioEye',
    kind: 'Automated fixes plus managed services',
    summary: 'AudioEye pairs a script that applies automatic fixes with paid expert services. AccessBell finds issues in your code, shows the fix and documents your work for a flat price.',
    description: 'AudioEye vs AccessBell: compare automatic fixes and managed services with code-level fixes, daily monitoring of 500 URLs and a flat $29 per domain price.',
    intro: [
      'AudioEye and AccessBell both scan websites for accessibility issues, but they take different routes to fixing them. AudioEye installs a script on your site that detects issues and applies automatic fixes in the visitor’s browser, and it sells higher tiers with expert testing and remediation. AccessBell tests every page in a real Chrome browser, shows the failing code with a corrected example so it can be fixed at the source, and keeps a dated record of every scan and fix.',
    ],
    short: 'Both scan for accessibility issues. AudioEye fixes in the visitor’s browser with a script and sells managed services on top. AccessBell shows the exact code fix, monitors 500 URLs per domain daily and keeps legal-grade evidence, for one published price.',
    cells: {
      price: 'No dollar amount on AudioEye’s plans page. Directories list Automated at about $49/month',
      free: 'Free website scan',
      monitoring: 'Ongoing detection through an installed script',
      approvedFix: 'Automatic fixes applied by its script',
      overlay: 'Listed on the Overlay Fact Sheet',
      expert: 'On managed tiers',
    },
    differences: [
      { h: 'Fixing in the browser vs fixing the code', text: 'Automatic fixes that run in the visitor’s browser, as with [accessiBe](/comparisons/accessibe-vs-accessbell) and [UserWay](/comparisons/userway-vs-accessbell), can change some attributes, but they cannot rebuild missing structure, keyboard support or form logic, and they do not change the code other tools see. AccessBell shows the failing element and a corrected version so your team fixes it once at the source. AccessBellFix exists for quick, specific fixes you approve, such as alt text, but it is not presented as making a site compliant.' },
      { h: 'Predictable pricing', text: 'AccessBell is one plan with every feature for $29 per domain per month. AudioEye sells several tiers, and the ones that include expert testing cost considerably more, so confirm the current price for the level of service you need.' },
      { h: 'Who does the work', text: 'If you want a vendor to carry out audits and remediation for you, AudioEye’s managed tiers are built for that. AccessBell is built for teams who fix their own sites and want the issues, code fixes, monitoring and evidence in one place.' },
    ],
    chooseThem: ['You want a vendor to manage audits and remediation for you.', 'You are comfortable with fixes applied by a script in the browser.'],
    chooseUs: ['You want issues fixed in your own code, with the exact fix shown.', 'You want daily monitoring of up to 500 URLs and a dated evidence trail for a flat price.', 'You want to avoid relying on an overlay.'],
    faqs: [
      { q: 'Is AudioEye an overlay?', a: 'AudioEye applies automatic fixes through a script that runs on your site, and accessibility professionals list it on the Overlay Fact Sheet. It also sells human testing and remediation services.' },
      { q: 'How much does AudioEye cost compared with AccessBell?', a: 'AccessBell is $29 per domain per month or $199 per year. AudioEye’s own plans page does not publish dollar amounts. Directories such as GetApp, Capterra and SoftwareAdvice list the Automated tier at about $49 per month, which is not an AudioEye-published price. Self-Managed and Managed say “Talk to an Expert.”' },
      { q: 'Can I switch from AudioEye to AccessBell?', a: 'Yes. Run a free AccessBell scan on a few pages to see what your code still fails with the AudioEye script removed, then start a 3-day free trial to monitor the whole domain.' },
    ],
    sources: [
      { label: 'AudioEye: plans and pricing', href: 'https://www.audioeye.com/plans-and-pricing/' },
      { label: 'Capterra: AudioEye pricing and reviews (directory figure)', href: 'https://www.capterra.com/p/214283/Audioeye/' },
      { label: 'Software Advice: AudioEye (directory figure)', href: 'https://www.softwareadvice.com/compliance/audioeye-profile/' },
      OVERLAY_FACT_SHEET,
    ],
    related: ['best-ada-compliance-software-for-small-businesses', '5-accessibe-alternatives'],
    checked: '2026-11-05',
  },
  {
    slug: 'aaardvark-vs-accessbell',
    category: 'testing',
    name: 'AAArdvark',
    kind: 'Accessibility testing and audit management',
    summary: 'AAArdvark is a testing tool with automated and manual testing and multi-site plans. AccessBell monitors 500 URLs per domain daily and adds code fixes and legal evidence.',
    description: 'AAArdvark vs AccessBell: compare page-based testing plans with 500 URLs per domain, code fixes, PDF checks and a Compliance Vault for $29 per domain.',
    intro: [
      'AAArdvark and AccessBell are both testing tools rather than overlays: they find accessibility issues so your team can fix them. AAArdvark focuses on testing and audit management, with automated and manual testing, a visual mode that shows issues on the page, and plans that cover several sites. AccessBell focuses on monitoring and proof: 500 URLs per domain rescanned daily, a corrected code example for each issue, PDF checks and a Compliance Vault for evidence.',
    ],
    short: 'Neither is an overlay: both find issues so you can fix them. AAArdvark leans into manual auditing and multi-site plans. AccessBell gives one site 500 URLs of daily monitoring, a code fix for every issue, PDF checks and a legal evidence package for less per month.',
    cells: {
      price: '$49/month for 1 site and 100 pages, up to $499/month. Annual paid tiers: $549, $1,099, $2,749 and $5,499',
      free: 'Free plan: 1 site, 1 page',
      selfServe: true,
      urls: '100 to 10,000 pages, by plan',
      standards: 'WCAG 2.0, 2.1 and 2.2, Levels A, AA and AAA',
      codeFix: 'Remediation guidance',
      overlay: 'No',
      manual: 'Manual testing tools and visual mode',
      fixLog: 'Issue tracking with comments',
    },
    differences: [
      { h: 'Price per page', text: 'For one website, AccessBell includes 500 URLs for $29 a month, while AAArdvark’s one-site plan is $49 a month for 100 pages. AAArdvark’s larger plans spread pages across several sites, which can suit agencies with many small sites.' },
      { h: 'Monitoring and evidence', text: 'AccessBell rescans every monitored URL daily, emails owners and admins about new serious issues, and records each scan and confirmed fix in the Compliance Vault, which exports a verifiable evidence package.' },
      { h: 'Manual auditing workflow', text: 'AAArdvark puts more emphasis on manual auditing, though not on the expert services that [Level Access](/comparisons/level-access-vs-accessbell) sells, with tools to log, comment on and track issues found by hand. AccessBell gives step-by-step manual test procedures and lets you record remediation notes, but its core is automated monitoring.' },
    ],
    chooseThem: ['You run detailed manual audits and want to log and discuss findings as a team.', 'You manage many small sites and want pages shared across sites in one plan.'],
    chooseUs: ['You want 500 URLs on one domain monitored daily for $29 a month.', 'You want a corrected code example for every issue and optional approved fixes.', 'You want PDF checks and a legal evidence package.'],
    faqs: [
      { q: 'Is AAArdvark an overlay?', a: 'No. Like AccessBell, it is a testing tool that helps you find and fix issues in your site rather than a widget that changes the page in the browser.' },
      { q: 'How does AAArdvark pricing compare with AccessBell?', a: 'AAArdvark publishes plans from $49 a month for one site and 100 pages, up to $499 a month for 50 sites and 10,000 pages. Annual prices for the paid tiers are $549, $1,099, $2,749 and $5,499. AccessBell is $29 per domain per month, or $199 a year, for up to 500 URLs on each domain.' },
      { q: 'Can I use both?', a: 'Yes. Some teams run detailed manual audits in one tool and use AccessBell for daily monitoring and evidence.' },
    ],
    sources: [
      { label: 'AAArdvark: pricing', href: 'https://aaardvarkaccessibility.com/pricing/' },
      { label: 'AAArdvark: FAQ', href: 'https://aaardvarkaccessibility.com/faq/' },
      { label: 'G2: AAArdvark reviews', href: 'https://www.g2.com/products/aaardvark/reviews' },
    ],
    related: ['best-website-accessibility-testing-software', 'automated-vs-manual-accessibility-testing'],
    checked: '2026-11-05',
  },
  {
    slug: 'accessibe-vs-accessbell',
    category: 'overlay',
    name: 'accessiBe',
    kind: 'Overlay widget',
    summary: 'accessiBe’s accessWidget changes your page in the visitor’s browser and is priced by traffic. AccessBell finds issues in your code and documents every fix for a flat price.',
    description: 'accessiBe vs AccessBell: accessiBe pricing from $59/month, a free WCAG scan, a $79 Domain Audit and $29/mo monitoring that shows the code to fix.',
    seoTitle: 'accessiBe Pricing vs AccessBell: Free Scan, $79 Audit, $29/mo',
    intro: [
      'accessiBe is best known for accessWidget, an AI-powered overlay that adjusts your page in the visitor’s browser and adds a toolbar, with accessiBe pricing set by your monthly traffic. AccessBell takes the opposite approach: it tests your pages with a free WCAG scan, shows the failing code with a corrected example so it can be fixed at the source, and keeps dated evidence of your work. If you are weighing accessiBe alternatives, this page compares accessiBe pricing, an accessibility checker versus the overlay, the FTC order and what each product changes on your site. Start with the [free WCAG 2.1 AA checker](/tools/wcag-2-1-aa-checker), the [accessiBe pricing guide](/blog/accessibe-pricing), the [accessiBe alternatives guide](/blog/5-accessibe-alternatives) or [accessibility overlay lawsuits](/blog/accessibility-overlay-lawsuits).',
    ],
    short: 'accessiBe sells an AI overlay priced by traffic, and was ordered by the FTC to pay $1 million over its compliance claims. AccessBell is not an overlay: a free scan tests one page, a $79 Domain Audit covers up to 500 pages with no subscription, and Pro monitors 500 URLs per domain daily for $29.',
    cells: {
      price: 'From $59/month or $490/year (Micro plan, up to 5,000 monthly visits)',
      free: 'Free scan',
      flatPrice: false,
      approvedFix: 'AI changes applied in the browser',
      overlay: 'Yes, accessWidget',
      regulatory: 'FTC order to pay $1 million (2025)',
    },
    differences: [
      { h: 'An overlay vs fixing the code', text: 'A widget runs on top of your page and cannot rebuild missing labels, headings or keyboard support in the code. AccessBell shows exactly what to change in your code, then confirms the fix on the next scan.' },
      { h: 'The FTC order', text: 'In 2025 the FTC finalized an order requiring accessiBe to pay $1 million over claims that its product could make any website WCAG compliant. AccessBell does not claim any tool can make a site compliant on its own.' },
      { h: 'Price that does not grow with traffic', text: 'accessiBe’s widget price rises with monthly visits. AccessBell is $29 per domain per month whatever your traffic, or a $79 Domain Audit with no subscription. A free one-page scan needs no account.' },
    ],
    background: [
      {
        h: 'accessiBe Pricing in 2026',
        paras: [
          'The [accessWidget pricing page](https://accessibe.com/pricing/accesswidget) (checked December 29, 2026) lists four plans priced by traffic. accessiBe says it uses Similarweb to estimate your average monthly visits over the past six months. Micro is $59 a month or $490 a year for up to 5,000 visits a month. Growth is $179 a month or $1,490 a year for up to 30,000 visits. Scale is $479 a month or $3,990 a year for up to 100,000 visits and adds yearly manual testing. Enterprise, above 100,000 visits, is a custom quote. Subdomains need their own plans. The plan-by-plan write-up, including what each tier includes and the costs outside the subscription, is in our [accessiBe pricing](/blog/accessibe-pricing) guide.',
          'AccessBell Pro is $29 per domain per month or $199 per year whatever your traffic, after a 3-day free trial, and monitors up to 500 URLs per domain. The free scan tests one public page with no account. If you want a one-time answer before any subscription, the [$79 Domain Audit](/solutions/domain-audit) crawls up to 500 pages once and lists every automated issue with the fix. A [Page Report](/solutions/page-report) is $19 for one page. Current AccessBell plans are on [pricing](/pricing).',
        ],
      },
      {
        h: 'Accessibility Checker vs accessiBe',
        paras: [
          'An accessibility checker tests a page and reports what failed. accessiBe’s accessWidget is an overlay: it adjusts the page in the visitor’s browser. Those are different jobs. AccessBell’s [free WCAG 2.1 AA checker](/tools/wcag-2-1-aa-checker) is a checker. It lists automated issues on one public page, mapped to WCAG, with no account and no widget install. A clean automated report is not a conformance claim; a person still tests key tasks with a keyboard.',
          'If you need the whole site once, the [$79 Domain Audit](/solutions/domain-audit) crawls up to 500 pages. If the site keeps changing, Pro monitoring rescans up to 500 URLs per domain daily.',
        ],
      },
      {
        h: 'accessiBe Alternatives: Overlay, Testing Tool or Audit',
        paras: [
          'accessiBe alternatives fall into three groups. Other overlays, such as [UserWay](/comparisons/userway-vs-accessbell) and [AudioEye](/comparisons/audioeye-vs-accessbell), also add a script to your pages. Testing and monitoring tools, including AccessBell, find issues in your code and leave the fixing to you or your developer. A manual audit by an accessibility specialist covers what automated tools cannot judge. Our [accessiBe alternatives guide](/blog/5-accessibe-alternatives) compares five options, and [accessibility overlay lawsuits](/blog/accessibility-overlay-lawsuits) covers what happens to sites that rely on a widget.',
          'If you are removing accessWidget, scan the site with the widget turned off first. That shows what your code still fails without it, which is what a demand letter or lawsuit is based on.',
        ],
      },
      {
        h: 'What the FTC Found',
        paras: [
          'On April 21, 2025 the FTC issued a [Decision and Order](https://search.ftc.gov/system/files/ftc_gov/pdf/d-o.222_3156_-_accessibe_final_consent_package_without_signatures-2.pdf) in the matter of accessiBe (Docket No. C-4817) requiring accessiBe to pay $1,000,000. The order bars accessiBe from claiming, without competent and reliable evidence, that its products can make any website compliant with WCAG, or keep it compliant over time as content changes. accessiBe neither admitted nor denied the allegations. The earlier FTC press-release URL for this order now returns not found.',
          'The [Overlay Fact Sheet](https://overlayfactsheet.com/en/), signed by more than 1,000 accessibility professionals, names accessiBe among overlay vendors whose products it says can interfere with screen readers and keyboard use rather than fixing the underlying problems.',
        ],
      },
      {
        h: 'Why an Overlay Cannot Fix Your Code',
        paras: [
          'An overlay runs after your HTML has reached the browser. It cannot give a page real headings, add a label that is missing from the markup, or make a custom dropdown keyboard-operable if it was never built that way. When you remove the widget, your site is exactly as accessible as before. That is why many lawsuit settlements require the defendant to fix the code, and why AccessBell shows you the code to change.',
        ],
      },
    ],
    chooseThem: ['You want a visitor toolbar and accept the limits of an overlay.'],
    chooseUs: ['You want issues fixed in your code, with the fix shown.', 'You want a price that does not rise with traffic.', 'You want a free scan, a $79 one-time Domain Audit, or daily monitoring.', 'You want dated evidence of testing and fixes.'],
    faqs: [
      { q: 'Does accessiBe make a website ADA compliant?', a: 'No tool can on its own. The FTC ordered accessiBe to pay $1 million in 2025 over claims that its widget could make any website WCAG compliant, and sites using overlays have continued to be sued.' },
      { q: 'How much does accessiBe pricing cost compared with AccessBell?', a: 'accessiBe’s accessWidget starts at $59 a month or $490 a year for up to 5,000 monthly visits and rises with traffic: $179 a month for up to 30,000 visits and $479 a month for up to 100,000 (pricing page checked December 29, 2026). See the <a href="/blog/accessibe-pricing">accessiBe pricing guide</a> for every plan. AccessBell’s free scan tests one page with no account. A Domain Audit is $79 one time for up to 500 pages, with no subscription required. Pro is $29 per domain per month or $199 per year for daily monitoring.' },
      { q: 'Is an accessibility checker the same as accessiBe?', a: 'No. An accessibility checker tests the page and reports what failed. accessiBe sells an overlay that adjusts the page in the visitor’s browser. AccessBell’s <a href="/tools/wcag-2-1-aa-checker">free WCAG 2.1 AA checker</a> lists automated issues on one public page. It does not install a widget. See the <a href="/blog/5-accessibe-alternatives">accessiBe alternatives guide</a> for scanners versus overlays.' },
      { q: 'What are the best accessiBe alternatives?', a: 'It depends on what you want changed. Another overlay, such as UserWay or AudioEye, works the same way as accessWidget. A testing and monitoring tool such as AccessBell finds the issues in your code so they can be fixed at the source. A manual audit covers what automated tools cannot judge. Our <a href="/blog/5-accessibe-alternatives">accessiBe alternatives guide</a> compares five options. Lawsuit counts for sites that already run a widget are in <a href="/blog/accessibility-overlay-lawsuits">accessibility overlay lawsuits</a>.' },
      { q: 'Is accessiBe the same as UserWay?', a: 'No. They are different companies, but both sell a widget that runs in the visitor’s browser on top of your page. See UserWay vs. AccessBell for how UserWay’s pricing and features compare.' },
      { q: 'How do I switch from accessiBe to AccessBell?', a: 'Run a free AccessBell scan or a $79 Domain Audit, preferably with the widget off, so you can see what your code still fails. Remove the overlay script, fix the critical issues in the source, then monitor the whole domain with a 3-day free trial. If a demand letter is open, ask your lawyer before you change the site.' },
    ],
    sources: [
      { label: 'accessiBe: accessWidget pricing', href: 'https://accessibe.com/pricing/accesswidget' },
      { label: 'FTC Decision and Order, Docket No. C-4817 (April 21, 2025)', href: 'https://search.ftc.gov/system/files/ftc_gov/pdf/d-o.222_3156_-_accessibe_final_consent_package_without_signatures-2.pdf' },
      OVERLAY_FACT_SHEET,
    ],
    related: ['accessibe-pricing', '5-accessibe-alternatives', 'accessibility-overlay-lawsuits', 'ada-website-accessibility'],
    checked: '2026-12-29',
  },
  {
    slug: 'userway-vs-accessbell',
    category: 'overlay',
    name: 'UserWay',
    kind: 'Overlay widget',
    summary: 'UserWay is an AI widget, part of Level Access since 2024, with monitoring of a limited number of pages. AccessBell monitors 500 URLs per domain and fixes issues at the source.',
    description: 'UserWay vs AccessBell: an AI accessibility widget with limited page monitoring vs 500 URLs per domain, code-level fixes and legal evidence for $29 per domain.',
    intro: [
      'UserWay sells an AI-powered accessibility widget that adjusts pages in the visitor’s browser, with a free version and paid plans that add monitoring of a set number of pages and an accessibility statement. [Level Access](/comparisons/level-access-vs-accessbell) completed its acquisition of UserWay in March 2024, and UserWay continues as its own brand. AccessBell is not a widget: it tests your pages, shows the code fix and records your work.',
    ],
    short: 'UserWay is an AI widget that changes pages in the browser, with monitoring of a limited number of pages on paid plans. AccessBell fixes issues at the source, monitors up to 500 URLs per domain daily and keeps dated evidence.',
    cells: {
      price: 'Reported from about $490/year; Capterra lists plans from $69/month',
      free: 'Free widget',
      urls: '10 to 100 pages, by plan (Capterra)',
      alerts: 'On paid plans',
      approvedFix: 'AI changes applied in the browser',
      overlay: 'Yes, listed on the Overlay Fact Sheet',
      statement: 'On paid plans',
      regulatory: 'Customer class action over compliance claims (2024, pending)',
    },
    differences: [
      { h: 'Pages monitored', text: 'UserWay’s paid plans, as listed on Capterra, monitor 10 to 100 pages. AccessBell monitors up to 500 URLs per domain every day.' },
      { h: 'Widget vs code', text: 'A widget changes what the visitor’s browser shows but leaves your code as it was. AccessBell shows the failing code and a corrected example, so the fix holds for every visitor and every tool.' },
      { h: 'Evidence', text: 'AccessBell’s Compliance Vault records every scan and confirmed fix and exports an evidence package you can share with a lawyer or auditor.' },
    ],
    chooseThem: ['You only want a free visitor toolbar.'],
    chooseUs: ['You want 500 URLs per domain monitored daily.', 'You want issues fixed in your code.', 'You want a dated evidence trail.'],
    background: [
      {
        h: 'UserWay’s Pricing and Legal Support Program',
        paras: [
          'UserWay offers a free widget and paid plans. Reported pricing starts around $490 a year for Widget Pro, with AI-driven remediations and a “Legal Support Program” described as including a $1 million pledge ([PricingSaaS](https://pricingsaas.com/companies/userway)). Capterra lists monthly plans from $69 with 10 to 100 monitored pages ([Capterra](https://www.capterra.com/p/218549/UserWay/pricing/)). Confirm current terms with UserWay.',
        ],
      },
      {
        h: 'The Bloomsybox Lawsuit',
        paras: [
          'In July 2024, [Bloomsybox.com LLC filed a class action against UserWay](https://www.courtlistener.com/opinion/10594298/bloomsyboxcom-llc-v-userway-inc/). According to reporting on the case, Bloomsybox bought UserWay’s widget as a solution for ADA and WCAG 2.1 compliance with up to $1 million in legal support, was sued for accessibility about six months later, and alleges the support it received did not match what was promised. A magistrate judge recommended that the central claims proceed, rejecting UserWay’s motion to dismiss ([Law Office of Lainey Feingold](https://www.lflegal.com/2025/02/userway-overlay-lawsuit/)). The case is a claim, not a finding.',
        ],
      },
      {
        h: 'Looking for a UserWay alternative?',
        paras: [
          'If you are leaving the widget, the [UserWay alternative](/blog/userway-alternative) guide compares source-code scanners, audits and monitoring, and walks through how to switch without treating a toolbar as a WCAG fix.',
        ],
      },
    ],
    faqs: [
      { q: 'Is UserWay an overlay?', a: 'Yes. Its main product is an AI widget that changes pages in the visitor’s browser, and accessibility professionals list it on the Overlay Fact Sheet.' },
      { q: 'Who owns UserWay?', a: 'Level Access completed its acquisition of UserWay in March 2024. UserWay continues to operate as its own brand.' },
      { q: 'How does UserWay pricing compare with AccessBell?', a: 'UserWay has a free widget, and Capterra lists paid plans from $69 a month with 10 to 100 monitored pages. AccessBell is $29 per domain per month for up to 500 URLs.' },
    ],
    sources: [
      { label: 'Capterra: UserWay pricing', href: 'https://www.capterra.com/p/218549/UserWay/pricing/' },
      { label: 'Level Access: acquisition of UserWay completed', href: 'https://www.levelaccess.com/blog/level-access-completes-acquisition-of-userway/' },
      OVERLAY_FACT_SHEET,
    ],
    related: ['userway-alternative', '5-accessibe-alternatives', 'best-ada-compliance-software-for-small-businesses'],
    checked: '2026-10-01',
  },
  {
    slug: 'siteimprove-vs-accessbell',
    category: 'enterprise',
    name: 'Siteimprove',
    kind: 'Enterprise digital governance suite',
    summary: 'Siteimprove bundles accessibility with SEO, analytics and content tools for large organizations, by quote. AccessBell focuses on accessibility for a flat $29 per domain.',
    description: 'Siteimprove vs AccessBell: an enterprise suite priced by quote vs focused accessibility monitoring of 500 URLs per domain, code fixes and evidence for $29.',
    intro: [
      'Siteimprove is an enterprise platform that combines accessibility testing with SEO, analytics, content quality and policy tools, sold by quote and priced by module and site size. AccessBell does one job, website accessibility, and publishes one price: $29 per domain per month with every feature included.',
    ],
    short: 'Siteimprove is a broad enterprise suite sold by quote. AccessBell is focused accessibility software with a published price: 500 URLs per domain monitored daily, a code fix for every issue and a legal evidence package.',
    cells: {
      price: 'Not published on siteimprove.com. Texas DIR list from $7,100/year; UK G-Cloud £8,000 to £28,700 a licence',
      free: 'Demo on request',
      selfServe: false,
      crawl: true,
      engine: 'Siteimprove’s own engine (Alfa)',
      overlay: 'No',
      suite: true,
    },
    differences: [
      { h: 'Scope', text: 'Like [Acquia Web Governance](/comparisons/acquia-vs-accessbell), Siteimprove suits large organizations that want one vendor for accessibility, SEO, analytics and governance across many sites and editors. AccessBell suits teams who need accessibility done well without buying a suite.' },
      { h: 'Price and buying process', text: 'Siteimprove does not publish prices and sells through sales conversations. AccessBell is self-serve: run a free scan, start a 3-day trial, and pay $29 per domain per month.' },
      { h: 'Evidence for legal claims', text: 'AccessBell’s Compliance Vault is built around proving your work: dated scans, a fix log, remediation notes and an evidence package with a verifiable fingerprint.' },
    ],
    background: [
      {
        h: 'What Siteimprove Costs',
        paras: [
          'Siteimprove does not publish a self-serve price. You contact sales. Public reference ranges, checked November 2026, are not a checkout price. The Texas DIR list price for the Accessibility Complete Package is $7,100 a year for 1,000 pages, $11,600 for 5,000, $15,300 for 10,000, $22,800 for 25,000, $34,100 for 50,000 and $51,300 for 100,000. The [UK G-Cloud Inclusivity licence](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/271405559589250) is £8,000 to £28,700, with no free trial, and implementation is often separate. [Vendr](https://www.vendr.com/marketplace/siteimprove) reports observed contracts of about $15,000 to $150,000 or more a year, depending on modules and pages.',
        ],
      },
    ],
    chooseThem: ['You need SEO, analytics and content governance in the same platform.', 'You run many sites with large editorial teams and an enterprise budget.'],
    chooseUs: ['You want accessibility monitoring without an enterprise contract.', 'You want a published, flat price per domain.', 'You want legal evidence built in.'],
    faqs: [
      { q: 'How much does Siteimprove cost?', a: 'Siteimprove does not publish a self-serve price. Public reference ranges include a Texas DIR list price of $7,100 a year for 1,000 pages and a UK G-Cloud Inclusivity licence of £8,000 to £28,700. AccessBell is $29 per domain per month.' },
      { q: 'Is AccessBell a Siteimprove alternative?', a: 'For accessibility, yes. AccessBell does not include SEO, analytics or content governance, so teams that rely on those modules may keep Siteimprove for them.' },
      { q: 'Do they use the same testing engine?', a: 'No. AccessBell runs the open-source axe-core engine in a real Chrome browser. Siteimprove uses its own engine, so results can differ slightly.' },
    ],
    sources: [
      { label: 'Siteimprove pricing page (no self-serve price)', href: 'https://www.siteimprove.com/pricing/' },
      { label: 'UK G-Cloud 14: Siteimprove Inclusivity', href: 'https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/271405559589250' },
      { label: 'Texas DIR contract DIR-CPO-5112 (Siteimprove)', href: 'https://dir.texas.gov/contracts/dir-cpo-5112' },
      { label: 'Vendr: Siteimprove buyer-reported contracts', href: 'https://www.vendr.com/marketplace/siteimprove' },
      { label: 'Deque: axe-core on GitHub', href: 'https://github.com/dequelabs/axe-core' },
    ],
    related: ['best-website-accessibility-testing-software', 'digital-accessibility-platforms'],
    checked: '2026-11-05',
  },
  {
    slug: 'level-access-vs-accessbell',
    category: 'enterprise',
    name: 'Level Access',
    kind: 'Enterprise platform with expert services',
    summary: 'Level Access pricing is quote-only and combines software with managed expert services. AccessBell is self-serve monitoring, code fixes and evidence for $29 per domain.',
    description: 'Level Access pricing is quote-only. See what affects cost, managed services vs software, quote questions, and a published-price AccessBell alternative.',
    seoTitle: 'Level Access Pricing and Alternatives | AccessBell',
    h1: 'Level Access Pricing vs. AccessBell',
    intro: [
      'Level Access pricing is not published on levelaccess.com. The company asks buyers to request a demo, then quotes a custom plan. Level Access combines the Level Access Platform with expert audits, testing and managed services, and it acquired [UserWay](/comparisons/userway-vs-accessbell) in 2024. AccessBell is a self-serve alternative for teams who fix their own websites: daily monitoring, code-level fixes and a legal evidence trail at a published price. Start with a [free scan](/#scan), a [$79 Domain Audit](/solutions/domain-audit) or [AccessBell pricing](/pricing).',
    ],
    short: 'Level Access pricing is quote-only and bundles software with managed expert services. AccessBell is a published-price Level Access alternative for website monitoring: a free one-page scan, a $79 Domain Audit, and Pro at $29 per domain per month.',
    lead: [
      {
        h: 'Level Access Pricing in 2026',
        paras: [
          'As of December 31, 2026, Level Access does not publish a self-serve price list. The [Level Access homepage](https://www.levelaccess.com/) and [request a demo](https://www.levelaccess.com/request-a-demo/) pages describe a personalized demo and a custom action plan. There is no public checkout. Treat any rumored annual figure as unverified unless it appears in a written quote or an official public contract listing.',
          'Two official public listings still show labeled reference fees, not a storefront price. [Missouri MOCAP](https://mocap.mo.gov/levelaccess-eval/) lists third-party evaluation at $160 per hour, the Accessibility Management Platform (AMP) at $13,495 a year for up to five licensed users, and Access Advisor Enterprise managed service at $14,995 a year. The [Texas DIR contract PDF for DIR-CPO-5113](https://www.levelaccess.com/wp-content/uploads/2024/10/Pricing-DIR-CPO-5113.pdf) lists manufacturer MSRP, including AMP Continuum bundles from $4,995 for 1–5 users and 1 asset, Access Audit services at $215 per hour, and other software and training lines. Those DIR figures are government-contract list prices with a stated discount, not a price any buyer can pay online.',
          'The current [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-2ukeoidknrega) shows a Basic starter tier at $0.01 for 12 months and tells buyers to contact Level Access for private offers on other tiers. That $0.01 figure is a marketplace placeholder, not a usable Level Access price. AccessBell publishes its own prices: a free one-page scan, a $79 Domain Audit for up to 500 pages with the first month of Pro included, and Pro at $29 per domain per month or $199 per year after a 3-day free trial. See [pricing](/pricing).',
        ],
      },
      {
        h: 'What Affects Level Access Cost',
        paras: [
          'A Level Access quote usually moves with scope, not with a public SKU. Ask which of these items are in the number you receive: the number of websites, apps and documents; whether native mobile apps are included; automated monitoring versus expert manual evaluations; VPAT or ACR work; training seats; implementation; and whether managed services hours are unlimited or capped. Level Access’s own [VPAT page](https://www.levelaccess.com/vpats-acrs-and-conformance-statements/) says VPAT cost depends on product size, complexity, platforms, edition and remediation rounds.',
          'UserWay, which Level Access owns, is a separate overlay product with its own plans. Do not assume a Level Access platform quote includes UserWay, or the reverse. AccessBell is not an overlay and does not sell expert audits.',
        ],
      },
      {
        h: 'Questions to Ask When Requesting a Level Access Quote',
        paras: [
          'Ask for a written scope before you compare vendors. Useful questions: Which assets and environments are covered, including staging and native apps? Is ongoing monitoring included, and how often does it run? Are expert audits, validation testing and VPAT updates in the annual fee or billed separately? How many user seats and training seats are included? What happens if you add a domain mid-contract? Are managed-services hours unlimited, as the [platform overview](https://www.levelaccess.com/platform-services-overview/) describes for some customers, or limited? What is the renewal notice period? Request the quote in writing, with every module named.',
        ],
      },
      {
        h: 'Does Level Access Combine Accessibility Software With Managed Services?',
        paras: [
          'Yes. Level Access describes its solution as a unified platform plus expert managed services. The [platform and services overview](https://www.levelaccess.com/platform-services-overview/) says customers get automated and manual testing, ongoing monitoring, analytics, and access to subject-matter experts for technical guidance, design reviews, legal support and program strategy. That combination is the product. AccessBell is software your team runs: automated scans, guided manual procedures, approved fixes and the Compliance Vault. It does not include a managed expert team.',
        ],
      },
      {
        h: 'Level Access Alternatives',
        paras: [
          'Level Access alternatives fall into three groups. Enterprise suites such as [Siteimprove](/comparisons/siteimprove-vs-accessbell) and [Deque](/blog/digital-accessibility-platforms) also sell monitoring and, in Deque’s case, expert audits, usually by quote. Testing tools and self-serve monitors, including AccessBell, find issues in your website code and leave specialist audits to a separate firm. Overlays such as UserWay change the page in the visitor’s browser; they are a different product from a monitoring platform. For a three-platform comparison, see [digital accessibility platforms](/blog/digital-accessibility-platforms).',
          'If you only need a website baseline, [run a free scan](/#scan) or get the [$79 Domain Audit](/solutions/domain-audit). If you need native mobile app testing, a VPAT or a managed program, Level Access is built for that work and AccessBell is not.',
        ],
      },
    ],
    cells: {
      price: 'Custom quote. Missouri MOCAP lists AMP at $13,495/year. Texas DIR lists AMP Continuum MSRP from $4,995',
      free: 'Demo on request',
      selfServe: false,
      monitoring: 'Automated monitoring in the platform',
      overlay: 'Owns UserWay, an overlay sold separately',
      manual: 'Manual testing by specialists',
      expert: true,
    },
    differences: [
      { h: 'Services vs self-serve', text: 'Level Access’s strength is its people: specialists who audit with assistive technology and help run an accessibility program. AccessBell gives your own team the tools, without a services contract.' },
      { h: 'Level Access pricing vs a published price', text: 'Level Access quotes each enterprise customer. Public reference points, which are not a self-serve checkout price, include Missouri MOCAP fees of $13,495 a year for AMP and Texas DIR MSRP for AMP Continuum starting at $4,995. AccessBell publishes $29 per domain per month and lets you start a trial online.' },
      { h: 'Using both', text: 'Many organizations buy a third-party expert audit once, then use AccessBell to monitor every day and record fixes between audits.' },
    ],
    chooseThem: ['You need expert manual audits or a third-party conformance report.', 'You want a managed accessibility program across many products, including native mobile apps.'],
    chooseUs: ['You want daily website monitoring and code fixes without a services contract.', 'You want a published price and a self-serve trial.', 'You want evidence of every scan and fix between audits.'],
    faqs: [
      { q: 'How much does Level Access cost?', a: 'Level Access pricing is quote-only. The company does not publish a self-serve price on levelaccess.com. Public reference fees, which are not a checkout price, include Missouri MOCAP’s $13,495 a year for AMP (up to 5 users), $14,995 a year for Access Advisor Enterprise, and $160 per hour for evaluation services, plus Texas DIR MSRP figures on contract DIR-CPO-5113. AccessBell is $29 per domain per month or $199 per year.' },
      { q: 'Does Level Access combine accessibility software with managed services?', a: 'Yes. Level Access sells the Level Access Platform together with expert managed services, including audits, training and program support. AccessBell is self-serve software and does not include a managed expert team.' },
      { q: 'What are Level Access alternatives?', a: 'For enterprise monitoring and audits, teams often also evaluate Siteimprove and Deque, both usually sold by quote. For published-price website monitoring, AccessBell is a self-serve alternative: free scan, $79 Domain Audit and Pro at $29 per domain per month. None of these products can guarantee legal compliance.' },
      { q: 'Does AccessBell offer expert audits like Level Access?', a: 'No. AccessBell runs automated scans, gives manual test procedures and records your work. If you need a third-party audit by specialists, Level Access is one of the providers that offer it.' },
      { q: 'Is UserWay part of Level Access?', a: 'Yes. Level Access completed its acquisition of UserWay in March 2024, and UserWay operates as its own brand.' },
      { q: 'Can I try AccessBell before requesting a Level Access quote?', a: 'Yes. Run a free one-page scan with no account, or buy a $79 Domain Audit for up to 500 pages. Paid Domain Audit buyers can claim the first month of AccessBell Pro. Pro is $29 per domain per month or $199 per year after a 3-day trial. See pricing for the current plans.' },
    ],
    sources: [
      { label: 'Level Access: platform and services', href: 'https://www.levelaccess.com/platform-services-overview/' },
      { label: 'Level Access: auditing and testing', href: 'https://www.levelaccess.com/auditing-and-testing/' },
      { label: 'Level Access: request a demo', href: 'https://www.levelaccess.com/request-a-demo/' },
      { label: 'Level Access: VPAT services and cost factors', href: 'https://www.levelaccess.com/vpats-acrs-and-conformance-statements/' },
      { label: 'Level Access on AWS Marketplace', href: 'https://aws.amazon.com/marketplace/pp/prodview-2ukeoidknrega' },
      { label: 'Missouri MOCAP: Level Access evaluator fees', href: 'https://mocap.mo.gov/levelaccess-eval/' },
      { label: 'Texas DIR: Level Access pricing PDF, DIR-CPO-5113', href: 'https://www.levelaccess.com/wp-content/uploads/2024/10/Pricing-DIR-CPO-5113.pdf' },
      { label: 'Level Access: acquisition of UserWay completed', href: 'https://www.levelaccess.com/blog/level-access-completes-acquisition-of-userway/' },
    ],
    related: ['digital-accessibility-platforms', 'automated-vs-manual-accessibility-testing', 'siteimprove-alternative'],
    checked: '2026-12-31',
  },
  {
    slug: 'acquia-vs-accessbell',
    category: 'enterprise',
    name: 'Acquia',
    kind: 'Web governance suite (formerly Monsido and Acquia Optimize)',
    summary: 'Acquia Web Governance, formerly Monsido and Acquia Optimize, scans for accessibility, SEO, quality and policy issues by annual quote. AccessBell focuses on accessibility for $29 per domain.',
    description: 'Acquia vs AccessBell: Acquia Web Governance (formerly Monsido) by annual quote vs focused accessibility monitoring, code fixes and evidence for $29 per domain.',
    intro: [
      'Acquia Web Governance is Acquia’s website governance product. It began as Monsido, which Acquia acquired in 2024 and renamed Acquia Optimize, and was renamed Acquia Web Governance in 2025. It scans for accessibility issues alongside broken links, spelling, SEO, privacy and custom policies, with a PDF accessibility add-on. AccessBell does accessibility only, with daily monitoring, code-level fixes, PDF checks and a Compliance Vault, for a published price.',
    ],
    short: 'Acquia Web Governance, formerly Monsido, checks accessibility alongside SEO, quality and policies, sold by annual quote. AccessBell focuses on accessibility, with code fixes, PDF checks and a Compliance Vault for a published price.',
    cells: {
      price: 'Not published; annual subscription by pages and complexity',
      free: 'Free scan request',
      selfServe: 'Contact Acquia for pricing',
      crawl: true,
      pdf: 'Add-on, with paid remediation through a partner',
      approvedFix: 'Fix tools within the platform',
      suite: true,
    },
    differences: [
      { h: 'Accessibility only vs governance suite', text: 'Like [Siteimprove](/comparisons/siteimprove-vs-accessbell), Acquia Web Governance suits organizations, often on Acquia’s Drupal stack, that want accessibility, content quality, SEO and policy checks in one tool. AccessBell focuses on accessibility and works on any platform.' },
      { h: 'Price and buying', text: 'Acquia sells annual subscriptions by quote. AccessBell is self-serve at $29 per domain per month, with a 3-day free trial.' },
      { h: 'Evidence for legal claims', text: 'AccessBell’s Compliance Vault records every scan and confirmed fix and exports an evidence package with a verifiable fingerprint, designed for demand letters and audits.' },
    ],
    chooseThem: ['You want content quality, SEO and policy checks with accessibility, from one vendor.', 'You already use Acquia’s platform.'],
    chooseUs: ['You want accessibility monitoring with a published price.', 'You want code fixes for each issue and a legal evidence trail.', 'You run a site on any platform, not just Drupal.'],
    faqs: [
      { q: 'What happened to Monsido?', a: 'Acquia acquired Monsido in 2024 and renamed it Acquia Optimize, then renamed it Acquia Web Governance in 2025. The product scans websites for accessibility and other quality issues.' },
      { q: 'How much does Acquia Web Governance cost?', a: 'Acquia does not publish prices. It sells annual subscriptions priced by the number of pages and site complexity. AccessBell is $29 per domain per month.' },
      { q: 'Does AccessBell check PDFs like Acquia?', a: 'Yes. AccessBell checks PDFs linked from your pages on its Documents tab, as part of the same plan.' },
    ],
    sources: [
      { label: 'Acquia: Web Governance release notes', href: 'https://docs.acquia.com/web-governance/release/2025-09-30/94736-web-governance-september-2025' },
      { label: 'Acquia: PDF accessibility scan', href: 'https://docs.acquia.com/acquia-optimize/pdf-accessibility-scan' },
      { label: 'Silktide: What happened to Monsido?', href: 'https://silktide.com/blog/what-happened-to-monsido/' },
      { label: 'Capterra: Monsido pricing', href: 'https://capterra.com/p/140505/Monsido/' },
    ],
    related: ['digital-accessibility-platforms', 'best-website-accessibility-testing-software'],
    checked: '2026-10-01',
  },
];

export const CATEGORY_LABEL = { overlay: 'overlay and automated-fix tools', enterprise: 'enterprise platforms', testing: 'testing tools' } as const;

/** Other comparisons, closest alternatives first. */
export const similarTo = (c: Comparison) => [
  ...COMPARISONS.filter((o) => o.slug !== c.slug && o.category === c.category),
  ...COMPARISONS.filter((o) => o.slug !== c.slug && o.category !== c.category),
];

export const comparisonPath = (c: Comparison) => `/comparisons/${c.slug}`;
