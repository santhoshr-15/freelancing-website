/**
 * ============================================================
 * CENTRALIZED INSTANT PRICE CALCULATOR CONFIGURATION
 * ============================================================
 * Confirmed base prices for Static & Dynamic websites are read
 * directly from src/config/pricing.ts (never duplicated here).
 *
 * Proposed prices below have `approved: false` by default.
 * Until you approve a price and flip `approved: true`, the
 * public calculator displays "Custom quotation required" and
 * NEVER treats unknown pricing as ₹0.
 *
 * See docs/PRICING_CONFIGURATION.md for step-by-step guidance.
 * ============================================================
 */
import { pricingPlans } from './pricing';

const staticBasePrice =
  pricingPlans.find((p) => p.id === 'static')?.priceAmount ?? 5000;
const dynamicBasePrice =
  pricingPlans.find((p) => p.id === 'dynamic')?.priceAmount ?? 10000;

export type CalculatorServiceId =
  | 'static-website'
  | 'dynamic-website'
  | 'ecommerce-website'
  | 'website-redesign'
  | 'ai-agent'
  | 'business-automation'
  | 'logo-design'
  | 'banner-design'
  | 'combination-package';

export interface CalculatorServiceConfig {
  id: CalculatorServiceId;
  name: string;
  shortName: string;
  description: string;
  /** Base price in INR, or null if not yet approved/fixed */
  basePrice: number | null;
  /** Suffix shown next to confirmed base price (e.g. '+' for ₹10,000+) */
  priceSuffix: string;
  /** Approval status for public production calculation */
  approved: boolean;
  /** Features already included in this service (prevents double-charging) */
  includedFeatures: string[];
  /** Feature IDs that are included at no extra cost in this service */
  includedAddonIds: string[];
  /** Show website page-count control */
  supportsPages: boolean;
  /** Number of pages included in base price */
  includedPages: number;
  /** Matching option value in #enquiry-service <select> */
  enquiryService: string;
  /** Optional recurring note */
  recurringNote?: string;
}

export interface CalculatorAddonConfig {
  id: string;
  name: string;
  description: string;
  /** Proposed or confirmed price in INR */
  price: number;
  /** Set to true once you approve this rate for public production display */
  approved: boolean;
  /** Services this addon is compatible with */
  compatibleServices: CalculatorServiceId[];
  /** If true, selecting this on a static site triggers a friendly Dynamic upgrade recommendation */
  requiresBackend: boolean;
  /** Optional recurring cost disclaimer */
  recurringNote?: string;
  /** Optional tooltip / explanation text */
  tooltip?: string;
}

export interface ExtraPagePricingConfig {
  pricePerPage: number;
  approved: boolean;
  minPages: number;
  maxPages: number;
}

export const extraPagePricing: ExtraPagePricingConfig = {
  pricePerPage: 750,
  approved: false, // Proposed rate — set true once approved
  minPages: 1,
  maxPages: 25,
};

export const calculatorDisclaimer =
  'This is an estimated project cost. Final pricing will be confirmed after reviewing your requirements. Domain, hosting and third-party service charges may apply separately.';

export const calculatorServices: CalculatorServiceConfig[] = [
  {
    id: 'static-website',
    name: 'Static Website',
    shortName: 'Static',
    description:
      'Fast, mobile-friendly business site to showcase services, build trust, and receive enquiries.',
    basePrice: staticBasePrice,
    priceSuffix: '',
    approved: true,
    includedFeatures: [
      'Custom responsive website design',
      'First 3 pages included',
      'Contact section & WhatsApp link',
      'Google Maps integration',
      'Basic on-page SEO setup',
    ],
    includedAddonIds: [],
    supportsPages: true,
    includedPages: 3,
    enquiryService: 'Static Website',
  },
  {
    id: 'dynamic-website',
    name: 'Dynamic Website',
    shortName: 'Dynamic',
    description:
      'Full-featured site with backend, database, admin controls, or custom customer workflows.',
    basePrice: dynamicBasePrice,
    priceSuffix: '+',
    approved: true,
    includedFeatures: [
      'Custom dynamic UI/UX design',
      'First 3 pages included',
      'Backend & database integration',
      'Content management & admin panel',
      'Scalable architecture & integrations',
    ],
    includedAddonIds: [],
    supportsPages: true,
    includedPages: 3,
    enquiryService: 'Dynamic Website',
  },
  {
    id: 'ecommerce-website',
    name: 'E-commerce Website',
    shortName: 'E-commerce',
    description:
      'Online store with product catalog, cart, checkout flow, and order management.',
    basePrice: null,
    priceSuffix: '',
    approved: false,
    includedFeatures: [
      'Storefront & product detail pages',
      'Mobile-first shopping experience',
      'Order enquiry or checkout workflow',
    ],
    includedAddonIds: ['product-management'],
    supportsPages: true,
    includedPages: 3,
    enquiryService: 'Dynamic Website',
    recurringNote: 'Payment gateway transaction fees billed separately by provider.',
  },
  {
    id: 'website-redesign',
    name: 'Website Redesign',
    shortName: 'Redesign',
    description:
      'Modernize an outdated website with cleaner design, mobile usability, and sharper conversion paths.',
    basePrice: null,
    priceSuffix: '',
    approved: false,
    includedFeatures: [
      'UX & layout audit',
      'Refreshed responsive visual system',
      'Navigation & enquiry flow improvements',
    ],
    includedAddonIds: [],
    supportsPages: true,
    includedPages: 3,
    enquiryService: 'Website Redesign',
  },
  {
    id: 'ai-agent',
    name: 'AI Agent Development',
    shortName: 'AI Agent',
    description:
      'Custom AI chatbots, support assistants, lead qualification, or booking agents.',
    basePrice: null,
    priceSuffix: '',
    approved: false,
    includedFeatures: [
      'Use-case discovery & prompt flow design',
      'Fallback handover rules for human team',
      'Website or messaging integration planning',
    ],
    includedAddonIds: ['ai-chatbot'],
    supportsPages: false,
    includedPages: 0,
    enquiryService: 'AI Agent Development',
    recurringNote: 'AI model API usage fees may apply separately based on volume.',
  },
  {
    id: 'business-automation',
    name: 'Business Automation',
    shortName: 'Automation',
    description:
      'Automate lead capture, follow-ups, notifications, onboarding, and repetitive tasks.',
    basePrice: 3999,
    priceSuffix: '',
    approved: false, // Proposed rate
    includedFeatures: [
      'Workflow mapping & trigger setup',
      'Validation & automated notifications',
      'Handover documentation',
    ],
    includedAddonIds: ['business-automation'],
    supportsPages: false,
    includedPages: 0,
    enquiryService: 'Other Requirements',
    recurringNote: 'Third-party automation platform fees may apply separately.',
  },
  {
    id: 'logo-design',
    name: 'Logo Design',
    shortName: 'Logo',
    description:
      'Custom brand symbol, wordmark, or minimal logo crafted for web, print, and packaging.',
    basePrice: 999,
    priceSuffix: '',
    approved: false, // Proposed rate
    includedFeatures: [
      'Original logo concept direction',
      'Revisions within agreed scope',
      'Web & print-ready export files',
    ],
    includedAddonIds: ['logo-design'],
    supportsPages: false,
    includedPages: 0,
    enquiryService: 'Logo Design',
  },
  {
    id: 'banner-design',
    name: 'Banner Design',
    shortName: 'Banner',
    description:
      'Promotional posters, social media creatives, festival graphics, and offer banners.',
    basePrice: 499,
    priceSuffix: '',
    approved: false, // Proposed rate
    includedFeatures: [
      'Offer-focused visual composition',
      'Optimized for mobile & social feeds',
      'High-resolution delivery formats',
    ],
    includedAddonIds: ['banner-design'],
    supportsPages: false,
    includedPages: 0,
    enquiryService: 'Banner Design',
  },
  {
    id: 'combination-package',
    name: 'Combination Package',
    shortName: 'Combo',
    description:
      'Bundle a website with branding, banners, AI agents, or automation in one cohesive scope.',
    basePrice: null,
    priceSuffix: '',
    approved: false,
    includedFeatures: [
      'Unified visual & technical planning',
      'Tailored bundle pricing',
      'Priority milestone alignment',
    ],
    includedAddonIds: [],
    supportsPages: true,
    includedPages: 3,
    enquiryService: 'Other Requirements',
  },
];

export const calculatorAddons: CalculatorAddonConfig[] = [
  {
    id: 'advanced-seo',
    name: 'Advanced SEO Setup',
    description: 'Schema markup, keyword-focused copy structure, and Search Console readiness.',
    price: 2000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'combination-package',
    ],
    requiresBackend: false,
    tooltip: 'Expands beyond basic meta tags to include structured data and technical SEO checks.',
  },
  {
    id: 'ai-chatbot',
    name: 'AI Chatbot Integration',
    description: 'Website assistant that answers FAQs and qualifies visitor enquiries.',
    price: 8000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'combination-package',
    ],
    requiresBackend: true,
    recurringNote: 'AI API usage fees billed separately.',
    tooltip: 'Requires server-side integration or an external widget endpoint to process messages safely.',
  },
  {
    id: 'payment-gateway',
    name: 'Payment Gateway Integration',
    description: 'Accept UPI, cards, and net banking through providers like Razorpay or Stripe.',
    price: 4000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'combination-package',
    ],
    requiresBackend: true,
    recurringNote: 'Gateway transaction fees apply.',
    tooltip: 'Payment verification requires a secure backend webhook to confirm orders reliably.',
  },
  {
    id: 'appointment-booking',
    name: 'Appointment Booking',
    description: 'Time-slot selection, confirmation messages, and scheduling workflow.',
    price: 3000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'website-redesign',
      'ai-agent',
      'combination-package',
    ],
    requiresBackend: true,
    tooltip: 'Storing real-time booked slots requires a database or connected calendar API.',
  },
  {
    id: 'additional-language',
    name: 'Additional Language',
    description: 'Add bilingual content switching (e.g., English + Tamil).',
    price: 2000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'combination-package',
    ],
    requiresBackend: false,
    tooltip: 'Includes layout adaptation and language toggle; client provides or approves translated copy.',
  },
  {
    id: 'custom-animation',
    name: 'Custom Animation Package',
    description: 'Signature scroll reveals, interactive micro-motion, and visual choreography.',
    price: 2500,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'combination-package',
    ],
    requiresBackend: false,
    tooltip: 'Built with reduced-motion support so accessibility remains intact.',
  },
  {
    id: 'admin-dashboard',
    name: 'Additional Dashboard Functionality',
    description: 'Custom reporting panels, enquiry management views, or role-based controls.',
    price: 5000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'business-automation',
      'combination-package',
    ],
    requiresBackend: true,
    tooltip: 'Requires authentication and database storage to manage data securely.',
  },
  {
    id: 'product-management',
    name: 'Product Management',
    description: 'Add, edit, categorize, and update product pricing or stock availability.',
    price: 4000,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'website-redesign',
      'combination-package',
    ],
    requiresBackend: true,
    tooltip: 'Included automatically in E-commerce Website scope.',
  },
  {
    id: 'logo-design',
    name: 'Logo Design Add-on',
    description: 'Custom business logo to match your website or digital campaign.',
    price: 999,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'banner-design',
      'combination-package',
    ],
    requiresBackend: false,
  },
  {
    id: 'banner-design',
    name: 'Banner Design Add-on',
    description: 'Matching promotional banner for launch announcements or social media.',
    price: 499,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'logo-design',
      'combination-package',
    ],
    requiresBackend: false,
  },
  {
    id: 'business-automation',
    name: 'Business Automation Add-on',
    description: 'Connect enquiry forms to automated notifications, sheets, or follow-ups.',
    price: 3999,
    approved: false,
    compatibleServices: [
      'static-website',
      'dynamic-website',
      'ecommerce-website',
      'website-redesign',
      'ai-agent',
      'combination-package',
    ],
    requiresBackend: false,
    recurringNote: 'External automation tool fees may apply.',
  },
];

export interface CalculatorState {
  serviceId: CalculatorServiceId;
  pages: number;
  selectedAddonIds: string[];
  complexity: 'standard' | 'enhanced' | 'custom';
  notes: string;
}

export interface EstimateLineItem {
  id: string;
  label: string;
  amount: number | null;
  approved: boolean;
  isCustomQuote: boolean;
  note?: string;
}

export interface EstimateResult {
  service: CalculatorServiceConfig;
  pages: number;
  extraPages: number;
  extraPagesCost: number | null;
  lineItems: EstimateLineItem[];
  confirmedSubtotal: number;
  proposedSubtotal: number;
  /** True if any selected service/feature is unapproved or custom */
  hasCustomQuoteItems: boolean;
  /** True if static website has backend-requiring addons selected */
  recommendsDynamicUpgrade: boolean;
  backendAddonNames: string[];
  /** Suggested budget range matching #c-budget options in ContactSection */
  suggestedBudgetRange: string;
  /** Recurring notes collected from selected items */
  recurringNotes: string[];
}

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(Math.round(amount))}`;
}

export function suggestBudgetRange(
  total: number,
  hasCustomItems: boolean
): string {
  if (hasCustomItems && total <= 0) return 'Need a Custom Quote';
  if (total < 5000) return 'Below ₹5,000';
  if (total <= 10000) return '₹5,000 – ₹10,000';
  if (total <= 25000) return '₹10,000 – ₹25,000';
  if (total <= 50000) return '₹25,000 – ₹50,000';
  return 'Above ₹50,000';
}

export function calculateEstimate(
  state: CalculatorState,
  options?: { includeProposed?: boolean }
): EstimateResult {
  const includeProposed = Boolean(options?.includeProposed);
  const service =
    calculatorServices.find((s) => s.id === state.serviceId) ??
    calculatorServices[0];

  const lineItems: EstimateLineItem[] = [];
  const recurringNotes = new Set<string>();
  if (service.recurringNote) recurringNotes.add(service.recurringNote);

  let confirmedSubtotal = 0;
  let proposedSubtotal = 0;
  let hasCustomQuoteItems = false;

  // Base service price
  const baseIsCalculable =
    service.basePrice !== null && (service.approved || includeProposed);
  if (service.basePrice !== null && baseIsCalculable) {
    proposedSubtotal += service.basePrice;
    if (service.approved) {
      confirmedSubtotal += service.basePrice;
    } else {
      hasCustomQuoteItems = true;
    }
    lineItems.push({
      id: `base-${service.id}`,
      label: `${service.name} (Base)`,
      amount: service.basePrice,
      approved: service.approved,
      isCustomQuote: false,
      note: service.priceSuffix === '+' ? 'Starting price' : undefined,
    });
  } else {
    hasCustomQuoteItems = true;
    lineItems.push({
      id: `base-${service.id}`,
      label: `${service.name} (Base)`,
      amount: null,
      approved: false,
      isCustomQuote: true,
    });
  }

  // Extra pages
  const clampedPages = service.supportsPages
    ? Math.max(
        extraPagePricing.minPages,
        Math.min(extraPagePricing.maxPages, Math.round(state.pages))
      )
    : 0;
  const extraPages = service.supportsPages
    ? Math.max(0, clampedPages - service.includedPages)
    : 0;
  let extraPagesCost: number | null = 0;

  if (extraPages > 0) {
    if (extraPagePricing.approved || includeProposed) {
      extraPagesCost = extraPages * extraPagePricing.pricePerPage;
      proposedSubtotal += extraPagesCost;
      if (extraPagePricing.approved) {
        confirmedSubtotal += extraPagesCost;
      } else {
        hasCustomQuoteItems = true;
      }
      lineItems.push({
        id: 'extra-pages',
        label: `Additional Pages (${extraPages} × ${formatInr(extraPagePricing.pricePerPage)})`,
        amount: extraPagesCost,
        approved: extraPagePricing.approved,
        isCustomQuote: false,
      });
    } else {
      extraPagesCost = null;
      hasCustomQuoteItems = true;
      lineItems.push({
        id: 'extra-pages',
        label: `Additional Pages (${extraPages} extra)`,
        amount: null,
        approved: false,
        isCustomQuote: true,
      });
    }
  }

  // Selected add-ons (deduplicated & excluding features already included in base service)
  const uniqueAddons = Array.from(new Set(state.selectedAddonIds));
  const backendAddonNames: string[] = [];

  for (const addonId of uniqueAddons) {
    if (service.includedAddonIds.includes(addonId)) continue; // Prevent double-charging
    const addon = calculatorAddons.find((a) => a.id === addonId);
    if (!addon || !addon.compatibleServices.includes(service.id)) continue;

    if (addon.requiresBackend) {
      backendAddonNames.push(addon.name);
    }
    if (addon.recurringNote) {
      recurringNotes.add(addon.recurringNote);
    }

    if (addon.approved || includeProposed) {
      proposedSubtotal += addon.price;
      if (addon.approved) {
        confirmedSubtotal += addon.price;
      } else {
        hasCustomQuoteItems = true;
      }
      lineItems.push({
        id: addon.id,
        label: addon.name,
        amount: addon.price,
        approved: addon.approved,
        isCustomQuote: false,
        note: addon.recurringNote,
      });
    } else {
      hasCustomQuoteItems = true;
      lineItems.push({
        id: addon.id,
        label: addon.name,
        amount: null,
        approved: false,
        isCustomQuote: true,
        note: addon.recurringNote,
      });
    }
  }

  if (state.complexity === 'custom') {
    hasCustomQuoteItems = true;
  }

  const effectiveTotal = includeProposed ? proposedSubtotal : confirmedSubtotal;
  const recommendsDynamicUpgrade =
    service.id === 'static-website' && backendAddonNames.length > 0;

  return {
    service,
    pages: clampedPages,
    extraPages,
    extraPagesCost,
    lineItems,
    confirmedSubtotal,
    proposedSubtotal,
    hasCustomQuoteItems,
    recommendsDynamicUpgrade,
    backendAddonNames,
    suggestedBudgetRange: suggestBudgetRange(
      effectiveTotal,
      hasCustomQuoteItems && effectiveTotal === 0
    ),
    recurringNotes: Array.from(recurringNotes),
  };
}

export function buildQuotationSummaryText(
  result: EstimateResult,
  state: CalculatorState,
  includeProposed = false
): string {
  const lines: string[] = [
    `MITHOS — Project Estimate Summary`,
    `Service: ${result.service.name}`,
  ];

  if (result.service.supportsPages) {
    lines.push(
      `Number of Pages: ${result.pages}${result.extraPages > 0 ? ` (${result.extraPages} beyond ${result.service.includedPages} included)` : ' (included in base)'}`
    );
  }

  const addonItems = result.lineItems.filter(
    (item) => !item.id.startsWith('base-') && item.id !== 'extra-pages'
  );
  if (addonItems.length > 0) {
    lines.push('', 'Additional Features:');
    for (const item of addonItems) {
      const priceText = item.isCustomQuote
        ? 'Custom quotation required'
        : item.amount !== null
          ? formatInr(item.amount) + (item.approved ? '' : ' (estimated)')
          : 'Custom quotation required';
      lines.push(`- ${item.label}: ${priceText}`);
    }
  }

  if (state.complexity !== 'standard') {
    lines.push(
      `Project Scope: ${state.complexity === 'enhanced' ? 'Enhanced Polish' : 'Custom Scope'}`
    );
  }

  if (state.notes.trim()) {
    lines.push(`Notes: ${state.notes.trim()}`);
  }

  lines.push('');
  if (includeProposed) {
    lines.push(
      `Estimated Total: ${formatInr(result.proposedSubtotal)}${result.hasCustomQuoteItems ? ' (includes custom/unapproved items)' : ''}`
    );
  } else if (result.confirmedSubtotal > 0) {
    lines.push(
      `Starting Estimate: ${formatInr(result.confirmedSubtotal)}${result.hasCustomQuoteItems ? ' + custom quotation items' : ''}`
    );
  } else {
    lines.push('Estimated Budget: Custom quotation required');
  }

  lines.push('', calculatorDisclaimer);
  return lines.join('\n');
}

export function buildCalculatorWhatsAppMessage(
  result: EstimateResult,
  state: CalculatorState,
  includeProposed = false
): string {
  const lines: string[] = [
    'Hello MITHOS,',
    '',
    'I am interested in developing a project for my business.',
    '',
    `Service: ${result.service.name}`,
  ];

  if (result.service.supportsPages) {
    lines.push(`Number of Pages: ${result.pages}`);
  }

  const addonItems = result.lineItems.filter(
    (item) => !item.id.startsWith('base-') && item.id !== 'extra-pages'
  );
  if (addonItems.length > 0) {
    lines.push('', 'Additional Features:');
    for (const item of addonItems) {
      lines.push(`- ${item.label}`);
    }
  }

  lines.push('');
  if (includeProposed && result.proposedSubtotal > 0) {
    lines.push(
      `Estimated Budget: ${formatInr(result.proposedSubtotal)}${result.hasCustomQuoteItems ? ' (+ custom items)' : ''}`
    );
  } else if (result.confirmedSubtotal > 0) {
    lines.push(
      `Estimated Budget: Starting from ${formatInr(result.confirmedSubtotal)}${result.hasCustomQuoteItems ? ' + custom quotation items' : ''}`
    );
  } else {
    lines.push('Estimated Budget: Custom quotation required');
  }

  if (state.notes.trim()) {
    lines.push(`Requirements Note: ${state.notes.trim()}`);
  }

  lines.push(
    '',
    'I would like to discuss my requirements and receive a final quotation.'
  );
  return lines.join('\n');
}
