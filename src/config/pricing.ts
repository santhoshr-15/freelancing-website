/**
 * ============================================================
 * CENTRALIZED PRICING & ESTIMATE CATALOG (SINGLE SOURCE OF TRUTH)
 * ============================================================
 * Edit packages, rupee ranges, qualifiers, scope bullets, and
 * comparison rows here. All UI cards, totals, hero starting price,
 * and enquiry payloads read from this file.
 *
 * Currency: integer INR formatted via Intl.NumberFormat('en-IN').
 * ============================================================
 */

export type PricingCategoryId = 'websites' | 'branding' | 'ai' | 'care';

export type BillingType = 'one_time' | 'monthly';

export interface PricingPackage {
  id: string;
  categoryId: PricingCategoryId;
  name: string;
  minimumINR: number;
  /** Upper guide in INR, or null when only a floor is quoted (e.g. ₹2,999+/month) */
  upperGuideINR: number | null;
  /** If true, a trailing '+' is appended (scope can exceed the upper guide) */
  openEnded: boolean;
  billing: BillingType;
  positioning: string;
  features: string[];
  badge?: 'Recommended';
  /** Matching value in #enquiry-service <select> */
  enquiryService: string;
  /** Short qualifier shown on cards where relevant */
  qualifier?: string;
  /** Structured comparison values (derived into Compare Features table) */
  comparison: Record<string, string>;
}

export interface ComparisonRowDef {
  key: string;
  label: string;
}

export interface PricingCategory {
  id: PricingCategoryId;
  label: string;
  artwork: string | null;
  scopeNote: string;
  comparisonRows: ComparisonRowDef[];
  packages: PricingPackage[];
}

export interface HelpMeChooseOption {
  id: string;
  need: string;
  categoryId: PricingCategoryId;
  packageId: string;
  reason: string;
}

export const pricingNote =
  'These are introductory estimates. We confirm deliverables and the final price in writing. Content creation, domain, hosting, payment processing, API and AI model usage, and third-party subscriptions are quoted or billed separately.';

export const pricingClarification =
  'A + means the final amount can exceed the guide figure depending on scope. Monthly care plans are optional standalone scopes — never added automatically.';

export const pricingCategories: PricingCategory[] = [
  {
    id: 'websites',
    label: 'Websites',
    artwork: '/midnight/websites-poster.webp',
    scopeNote:
      'Choose one website package. Features and page count are confirmed in writing.',
    comparisonRows: [
      { key: 'pages', label: 'Pages / scope' },
      { key: 'design', label: 'UI design' },
      { key: 'forms', label: 'Enquiry & WhatsApp' },
      { key: 'seo', label: 'SEO & analytics' },
      { key: 'backend', label: 'Dashboard / database' },
      { key: 'payments', label: 'Booking / payments' },
    ],
    packages: [
      {
        id: 'starter',
        categoryId: 'websites',
        name: 'Starter Website',
        minimumINR: 5000,
        upperGuideINR: 5000,
        openEnded: false,
        billing: 'one_time',
        positioning: 'A simple way for customers to find you.',
        features: [
          'Up to 3 responsive pages',
          'About and services sections',
          'Contact and WhatsApp links',
          'Basic on-page SEO',
        ],
        enquiryService: 'Static Website',
        qualifier: 'No admin dashboard included.',
        comparison: {
          pages: 'Up to 3 pages',
          design: 'Clean responsive layout',
          forms: 'Contact & WhatsApp links',
          seo: 'Basic on-page SEO',
          backend: 'Not included',
          payments: 'Not included',
        },
      },
      {
        id: 'business',
        categoryId: 'websites',
        name: 'Business Website',
        minimumINR: 10000,
        upperGuideINR: 18000,
        openEnded: false,
        billing: 'one_time',
        positioning: 'Turn visits into enquiries.',
        features: [
          '5–7 pages with custom UI',
          'Enquiry forms',
          'Google Maps',
          'SEO fundamentals',
          'Analytics integration',
        ],
        badge: 'Recommended',
        enquiryService: 'Business Website',
        comparison: {
          pages: '5–7 pages (scope-based)',
          design: 'Custom UI system',
          forms: 'Enquiry forms + Maps',
          seo: 'SEO fundamentals + Analytics',
          backend: 'Confirm in quote',
          payments: 'Confirm in quote',
        },
      },
      {
        id: 'dynamic',
        categoryId: 'websites',
        name: 'Dynamic Website',
        minimumINR: 20000,
        upperGuideINR: 40000,
        openEnded: true,
        billing: 'one_time',
        positioning: 'Manage bookings, orders or products.',
        features: [
          'Authentication and database',
          'Admin dashboard',
          'Product or service management',
          'One booking or ordering flow',
          'Payment integration where needed',
        ],
        enquiryService: 'Dynamic Website',
        qualifier: 'Complex commerce can exceed guide.',
        comparison: {
          pages: 'Custom modules',
          design: 'Custom UI + dashboard',
          forms: 'Custom workflows & forms',
          seo: 'SEO fundamentals',
          backend: 'Auth, DB & admin panel',
          payments: 'Booking/order & gateway*',
        },
      },
    ],
  },
  {
    id: 'branding',
    label: 'Logo & branding',
    artwork: '/midnight/logos-poster.webp',
    scopeNote:
      'Choose one branding package. Additional revisions are quoted separately.',
    comparisonRows: [
      { key: 'concepts', label: 'Initial concepts' },
      { key: 'revisions', label: 'Revision rounds' },
      { key: 'files', label: 'Export formats' },
      { key: 'kit', label: 'Identity extras' },
    ],
    packages: [
      {
        id: 'logo',
        categoryId: 'branding',
        name: 'Logo Starter',
        minimumINR: 999,
        upperGuideINR: 999,
        openEnded: false,
        billing: 'one_time',
        positioning: 'One clear direction for your logo.',
        features: ['1 concept', '2 revision rounds', 'PNG and JPG'],
        enquiryService: 'Logo Design',
        comparison: {
          concepts: '1 concept',
          revisions: '2 rounds',
          files: 'PNG and JPG',
          kit: 'Not included',
        },
      },
      {
        id: 'pro',
        categoryId: 'branding',
        name: 'Professional Logo',
        minimumINR: 2499,
        upperGuideINR: 2499,
        openEnded: false,
        billing: 'one_time',
        positioning: 'Use your logo across print and digital.',
        features: [
          '2 initial concepts',
          '3 revision rounds',
          'Transparent PNG',
          'SVG vector export',
          'Colour variations',
        ],
        enquiryService: 'Logo Design',
        comparison: {
          concepts: '2 concepts',
          revisions: '3 rounds',
          files: 'PNG, SVG vector & variations',
          kit: 'Colour variations',
        },
      },
      {
        id: 'identity',
        categoryId: 'branding',
        name: 'Brand Identity Kit',
        minimumINR: 4999,
        upperGuideINR: 7999,
        openEnded: false,
        billing: 'one_time',
        positioning: 'Give every touchpoint a consistent look.',
        features: [
          'Logo system',
          'Brand palette and typography',
          'Business card',
          'Social media kit',
          'Basic brand guidelines',
        ],
        enquiryService: 'Logo Design',
        qualifier: 'Quantities confirmed in proposal.',
        comparison: {
          concepts: 'Logo system',
          revisions: 'Confirm in quote',
          files: 'Web & print pack',
          kit: 'Palette, card, social & guide',
        },
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI & automation',
    artwork: '/midnight/ai-agents-v2-poster.webp',
    scopeNote:
      'Example uses — your quote confirms the included workflows. Never every listed integration at the minimum.',
    comparisonRows: [
      { key: 'scope', label: 'Primary focus' },
      { key: 'docs', label: 'Document answers (RAG)' },
      { key: 'crm', label: 'CRM / scheduling' },
      { key: 'api', label: 'AI / API usage fees' },
    ],
    packages: [
      {
        id: 'basic',
        categoryId: 'ai',
        name: 'Basic Automation',
        minimumINR: 3000,
        upperGuideINR: 5000,
        openEnded: false,
        billing: 'one_time',
        positioning: 'Connect the tools you already use.',
        features: [
          'Form to Google Sheets',
          'Automatic email response',
          'Lead notifications',
          'Simple business workflows',
        ],
        enquiryService: 'AI Agent Development',
        comparison: {
          scope: 'Simple form & email flows',
          docs: 'Not included',
          crm: 'Basic alerts / sheets',
          api: 'Billed separately if used',
        },
      },
      {
        id: 'chat',
        categoryId: 'ai',
        name: 'AI Chatbot',
        minimumINR: 8000,
        upperGuideINR: 15000,
        openEnded: false,
        billing: 'one_time',
        positioning: 'Help visitors get answers and reach you.',
        features: [
          'Website chat and FAQs',
          'Answers from approved documents (RAG)',
          'Lead collection',
          'Customer enquiry assistance',
        ],
        enquiryService: 'AI Agent Development',
        comparison: {
          scope: 'Website FAQ & lead chat',
          docs: 'Approved documents (RAG)',
          crm: 'Lead capture handover',
          api: 'Model usage billed separately',
        },
      },
      {
        id: 'advanced',
        categoryId: 'ai',
        name: 'Advanced AI Automation',
        minimumINR: 20000,
        upperGuideINR: 50000,
        openEnded: true,
        billing: 'one_time',
        positioning: 'Coordinate work across your business.',
        features: [
          'Multi-agent workflows',
          'CRM integration',
          'Appointment automation',
          'AI customer support',
          'Custom business processes',
        ],
        enquiryService: 'AI Agent Development',
        comparison: {
          scope: 'Multi-agent & custom ops',
          docs: 'Confirm in quote',
          crm: 'CRM & scheduling flows',
          api: 'Model usage billed separately',
        },
      },
    ],
  },
  {
    id: 'care',
    label: 'Monthly care',
    artwork: null,
    scopeNote:
      'Optional standalone monthly scopes — not cumulative benefits. Response targets, working hours, change limits, backup frequency, retention and exclusions are agreed in writing before starting. Major changes and redesigns cost extra.',
    comparisonRows: [
      { key: 'monitoring', label: 'Monitoring & backups' },
      { key: 'updates', label: 'Content updates' },
      { key: 'support', label: 'Support level' },
    ],
    packages: [
      {
        id: 'care',
        categoryId: 'care',
        name: 'Website Care',
        minimumINR: 499,
        upperGuideINR: 499,
        openEnded: false,
        billing: 'monthly',
        positioning: 'Keep a basic site maintained.',
        features: ['Basic monitoring', 'Backups'],
        enquiryService: 'Monthly Care',
        comparison: {
          monitoring: 'Basic monitoring & backups',
          updates: 'Confirm in quote',
          support: 'Standard email/message',
        },
      },
      {
        id: 'plus',
        categoryId: 'care',
        name: 'Website Plus',
        minimumINR: 999,
        upperGuideINR: 999,
        openEnded: false,
        billing: 'monthly',
        positioning: 'Keep published content current.',
        features: ['Updates', 'Minor changes'],
        enquiryService: 'Monthly Care',
        comparison: {
          monitoring: 'Not bundled (standalone)',
          updates: 'Updates & minor changes*',
          support: 'Standard email/message',
        },
      },
      {
        id: 'support',
        categoryId: 'care',
        name: 'Business Support',
        minimumINR: 1999,
        upperGuideINR: 1999,
        openEnded: false,
        billing: 'monthly',
        positioning: 'Get help with ongoing upkeep.',
        features: ['Priority support', 'Maintenance'],
        enquiryService: 'Monthly Care',
        comparison: {
          monitoring: 'Maintenance as agreed',
          updates: 'Confirm limits in writing',
          support: 'Priority support*',
        },
      },
      {
        id: 'aicare',
        categoryId: 'care',
        name: 'AI Automation Care',
        minimumINR: 2999,
        upperGuideINR: null,
        openEnded: true,
        billing: 'monthly',
        positioning: 'Keep workflows under review.',
        features: ['Workflow monitoring', 'Support'],
        enquiryService: 'Monthly Care',
        comparison: {
          monitoring: 'Workflow monitoring',
          updates: 'Confirm limits in writing',
          support: 'Automation support*',
        },
      },
    ],
  },
];

export const helpMeChooseOptions: HelpMeChooseOption[] = [
  {
    id: 'need-basic',
    need: 'Show my services and WhatsApp',
    categoryId: 'websites',
    packageId: 'starter',
    reason: 'Starter Website covers up to 3 clean pages, services and WhatsApp contact from ₹5,000.',
  },
  {
    id: 'need-enquiries',
    need: 'Collect enquiries across several pages',
    categoryId: 'websites',
    packageId: 'business',
    reason: 'Business Website gives you 5–7 custom pages, enquiry forms, Maps, SEO and analytics.',
  },
  {
    id: 'need-orders',
    need: 'Manage orders or bookings',
    categoryId: 'websites',
    packageId: 'dynamic',
    reason: 'Dynamic Website adds authentication, database, admin dashboard and one booking or ordering flow.',
  },
  {
    id: 'need-forms',
    need: 'Connect my forms and email',
    categoryId: 'ai',
    packageId: 'basic',
    reason: 'Basic Automation connects forms to Sheets, automatic replies and lead alerts.',
  },
  {
    id: 'need-docs',
    need: 'Answer FAQs from my documents',
    categoryId: 'ai',
    packageId: 'chat',
    reason: 'AI Chatbot answers visitor FAQs from your approved documents using RAG and captures leads.',
  },
];

export const customQuoteServices = ['Banner Design', 'Website Redesign'];

const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return `₹${rupeeFormatter.format(Math.round(amount))}`;
}

export function formatPackageRange(pkg: PricingPackage): string {
  const min = pkg.minimumINR;
  const max = pkg.upperGuideINR ?? min;
  const base =
    max === min ? formatINR(min) : `${formatINR(min)}–${formatINR(max)}`;
  return `${base}${pkg.openEnded ? '+' : ''}${pkg.billing === 'monthly' ? '/month' : ''}`;
}

export function formatGroupRange(
  packages: PricingPackage[],
  billing: BillingType
): string {
  if (!packages.length) return 'None selected';
  const min = packages.reduce((sum, p) => sum + p.minimumINR, 0);
  const max = packages.reduce((sum, p) => sum + (p.upperGuideINR ?? p.minimumINR), 0);
  const hasOpenEnded = packages.some((p) => p.openEnded);
  const base =
    max === min ? formatINR(min) : `${formatINR(min)}–${formatINR(max)}`;
  return `${base}${hasOpenEnded ? '+' : ''}${billing === 'monthly' ? '/month' : ''}`;
}

export interface EstimateTotals {
  oneTimePackages: PricingPackage[];
  monthlyPackages: PricingPackage[];
  oneTimeText: string;
  monthlyText: string;
  hasOpenEndedOneTime: boolean;
  hasOpenEndedMonthly: boolean;
  hasSelection: boolean;
  enquiryService: string;
}

export function calculateEstimateTotals(
  selectedPackages: PricingPackage[]
): EstimateTotals {
  const oneTimePackages = selectedPackages.filter((p) => p.billing === 'one_time');
  const monthlyPackages = selectedPackages.filter((p) => p.billing === 'monthly');

  let enquiryService = 'Other Requirements';
  if (selectedPackages.length === 1) {
    enquiryService = selectedPackages[0].enquiryService;
  } else if (selectedPackages.length > 1) {
    enquiryService = 'Multiple Services';
  }

  return {
    oneTimePackages,
    monthlyPackages,
    oneTimeText: formatGroupRange(oneTimePackages, 'one_time'),
    monthlyText: formatGroupRange(monthlyPackages, 'monthly'),
    hasOpenEndedOneTime: oneTimePackages.some((p) => p.openEnded),
    hasOpenEndedMonthly: monthlyPackages.some((p) => p.openEnded),
    hasSelection: selectedPackages.length > 0,
    enquiryService,
  };
}

export function getPackageById(id: string): PricingPackage | undefined {
  for (const cat of pricingCategories) {
    const found = cat.packages.find((p) => p.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getCategoryById(id: PricingCategoryId): PricingCategory | undefined {
  return pricingCategories.find((c) => c.id === id);
}

/** Confirmed hero entry price sourced directly from Starter Website */
export const heroStartingPrice =
  getPackageById('starter')?.minimumINR ?? 5000;

/**
 * Legacy compatibility export for downstream templates (e.g., service guides).
 */
export interface PricingPlan {
  id: 'static' | 'dynamic';
  name: string;
  badge?: string;
  pricePrefix: string;
  priceAmount: number;
  priceSuffix: string;
  currencySymbol: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  inquiryService: string;
  highlighted: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'static',
    name: 'Starter Website',
    pricePrefix: 'Starting at',
    currencySymbol: '₹',
    priceAmount: getPackageById('starter')?.minimumINR ?? 5000,
    priceSuffix: '',
    summary: 'A simple way for customers to find you.',
    features: getPackageById('starter')?.features ?? [],
    ctaLabel: 'Get Started',
    inquiryService: 'Static Website',
    highlighted: false,
  },
  {
    id: 'dynamic',
    name: 'Dynamic Website',
    badge: 'CUSTOM MODULES',
    pricePrefix: 'Guide range',
    currencySymbol: '₹',
    priceAmount: getPackageById('dynamic')?.minimumINR ?? 20000,
    priceSuffix: '+',
    summary: 'Manage bookings, orders or products.',
    features: getPackageById('dynamic')?.features ?? [],
    ctaLabel: 'Get a Custom Quote',
    inquiryService: 'Dynamic Website',
    highlighted: true,
  },
];
