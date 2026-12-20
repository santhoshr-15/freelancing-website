/**
 * ============================================================
 * CENTRALIZED PRICING CONFIGURATION
 * Edit starting prices, labels, and example feature lists here.
 * ============================================================
 */
export interface PricingPlan {
  id: 'static' | 'dynamic';
  name: string;
  badge?: string;
  pricePrefix: string;
  // Numeric value used for animated counter
  priceAmount: number;
  // Suffix displayed right after the formatted number (e.g. '+' for ₹10,000+)
  priceSuffix: string;
  currencySymbol: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  inquiryService: string;
  highlighted: boolean;
}

export const pricingNote = 'Final price depends on extra features and requirements';

export const pricingClarification =
  'Listed features are examples to help you plan. The exact deliverables and final cost will be confirmed in your custom quotation.';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'static',
    name: 'Static Website',
    pricePrefix: 'Starting at',
    currencySymbol: '₹',
    // 👇 CUSTOMIZE: Static website starting price
    priceAmount: 5000,
    priceSuffix: '',
    summary:
      'A fast, mobile-friendly site to showcase services, build trust, and receive enquiries.',
    features: [
      'Custom responsive website design',
      'Business info & services sections',
      'Contact section with WhatsApp link',
      'Google Maps integration',
      'Basic on-page SEO setup',
    ],
    ctaLabel: 'Get Started',
    inquiryService: 'Static Website',
    highlighted: false,
  },
  {
    id: 'dynamic',
    name: 'Dynamic Website',
    badge: 'MOST POPULAR',
    pricePrefix: 'Starting at',
    currencySymbol: '₹',
    // 👇 CUSTOMIZE: Dynamic website starting price
    priceAmount: 10000,
    priceSuffix: '+',
    summary:
      'Built for businesses needing databases, content management, dashboards, or custom flows.',
    features: [
      'Custom dynamic UI/UX design',
      'Backend & database integration',
      'Content management & admin panel',
      'Custom business functionality',
      'Scalable architecture & integrations',
    ],
    ctaLabel: 'Get a Custom Quote',
    inquiryService: 'Dynamic Website',
    highlighted: true,
  },
];

export const customQuoteServices = [
  'AI Agent Development',
  'Banner Design',
  'Logo Design',
  'Website Redesign',
];
