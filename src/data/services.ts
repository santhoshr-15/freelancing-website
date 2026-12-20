export interface ServiceCardData {
  id: 'website' | 'ai-agent' | 'banner' | 'logo';
  index: string;
  title: string;
  description: string;
  items: string[];
  ctaLabel: string;
  inquiryService: string;
  accentFrom: string;
  accentTo: string;
}

export const serviceCards: ServiceCardData[] = [
  {
    id: 'website',
    index: '01',
    title: 'Website Design & Development',
    description:
      'Professional, responsive websites designed to attract customers and grow your business.',
    items: [
      'Static websites',
      'Dynamic websites',
      'Business websites',
      'Hospital and clinic websites',
      'E-commerce websites',
      'Landing pages',
      'Website redesign',
    ],
    ctaLabel: 'Build My Website',
    inquiryService: 'Static Website',
    accentFrom: '#4169FF',
    accentTo: '#8257FF',
  },
  {
    id: 'ai-agent',
    index: '02',
    title: 'AI Agent Development',
    description:
      'Intelligent AI agents that automate repetitive tasks, answer customer enquiries and simplify business operations.',
    items: [
      'AI chatbots',
      'AI voice agents',
      'Customer support automation',
      'Appointment booking agents',
      'Lead generation agents',
      'Custom business automation',
      'AI-powered assistants',
    ],
    ctaLabel: 'Automate My Business',
    inquiryService: 'AI Agent Development',
    accentFrom: '#8257FF',
    accentTo: '#BAA5FF',
  },
  {
    id: 'banner',
    index: '03',
    title: 'Banner Design',
    description:
      'Eye-catching creative designs that make your promotions impossible to overlook.',
    items: [
      'Social media banners',
      'Instagram posts',
      'Promotional posters',
      'Festival creatives',
      'Advertisement banners',
      'Business offer designs',
      'Product promotion designs',
    ],
    ctaLabel: 'Create My Banner',
    inquiryService: 'Banner Design',
    accentFrom: '#5B7CFF',
    accentTo: '#BAA5FF',
  },
  {
    id: 'logo',
    index: '04',
    title: 'Logo Design',
    description:
      'Distinctive and memorable logo designs that give your business a recognizable identity.',
    items: [
      'Custom logo design',
      'Minimal logo design',
      'Business logo design',
      'Typography-based logos',
      'Brand identity design',
      'Logo redesign',
      'Vector logo creation',
    ],
    ctaLabel: 'Design My Logo',
    inquiryService: 'Logo Design',
    accentFrom: '#4169FF',
    accentTo: '#A78BFA',
  },
];

export const marqueeItems = [
  'WEBSITE DESIGN',
  'AI AGENTS',
  'LOGO DESIGN',
  'BANNER DESIGN',
  'STATIC WEBSITES',
  'DYNAMIC WEBSITES',
  'BUSINESS AUTOMATION',
  'CREATIVE DESIGN',
];

export interface ProcessItem {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export const processItems: ProcessItem[] = [
  {
    index: '01',
    title: "Let's Discuss",
    description: "Understand the customer's business and requirements.",
    detail: 'Share your goals, audience, and ideas so we can align on what will help your business most.',
  },
  {
    index: '02',
    title: 'Plan & Strategize',
    description: 'Define the features, structure, timeline and project cost.',
    detail: 'You receive a clear roadmap covering pages, functionality, and transparent quotation scope.',
  },
  {
    index: '03',
    title: 'Design',
    description: 'Create the visual direction and user experience.',
    detail: 'Clean layouts, typography, colors, and interactive polish crafted around your brand.',
  },
  {
    index: '04',
    title: 'Develop',
    description: 'Build the website or digital solution.',
    detail: 'Responsive frontend engineering, motion choreography, and any required backend or AI setup.',
  },
  {
    index: '05',
    title: 'Review & Refine',
    description: 'Collect feedback and make agreed improvements.',
    detail: 'We walk through the result together and polish every agreed detail across devices.',
  },
  {
    index: '06',
    title: 'Launch & Support',
    description: 'Deliver the completed solution and discuss ongoing support.',
    detail: 'Smooth handover ready for customers, with optional ongoing updates as your business grows.',
  },
];

export const whyChooseBenefits = [
  {
    index: '01',
    title: 'Affordable and transparent pricing',
    detail: 'Clear starting points with custom quotations based strictly on what your project requires.',
  },
  {
    index: '02',
    title: 'Custom-designed solutions',
    detail: 'Original visual direction tailored to your brand instead of recycled generic templates.',
  },
  {
    index: '03',
    title: 'Modern technology',
    detail: 'Clean, contemporary web architecture engineered for smooth interactions and longevity.',
  },
  {
    index: '04',
    title: 'Mobile-first development',
    detail: 'Thoughtfully composed layouts that feel effortless on phones, tablets, and large screens.',
  },
  {
    index: '05',
    title: 'Direct communication',
    detail: 'Clear, responsive updates throughout every stage from initial idea to final handover.',
  },
  {
    index: '06',
    title: 'Business-focused approach',
    detail: 'Every headline, layout, and interaction is built to guide visitors toward enquiries.',
  },
  {
    index: '07',
    title: 'AI-powered solutions',
    detail: 'Practical AI agents and automation options ready when your operations need them.',
  },
  {
    index: '08',
    title: 'Flexible customization',
    detail: 'Start with what you need today and expand with additional features whenever you are ready.',
  },
];
