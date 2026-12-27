import type { CalculatorServiceId } from '../config/calculator';

/**
 * Legacy mapping preserved so Footer / existing references never break.
 */
export const guides = {
  website: {
    slug: 'web-design',
    intro:
      'Compare static and dynamic websites for your business in Chennai. See real client projects, starting prices and what to prepare for a quote.',
    question: 'Does your website need a database?',
    example:
      'A café that publishes a menu and accepts enquiries on WhatsApp can start with a static site. If customers need to place orders, track them or sign in, choose a dynamic site.',
    brief:
      'Send your page list, photos and examples of what visitors should be able to do. Tell us who will update prices and how often.',
  },
  'ai-agent': {
    slug: 'ai-agent-development',
    intro:
      'Plan a customer support or booking agent for your business in Chennai. Start with a repeated task and decide where a person should take over.',
    question: 'What should an agent handle on its own?',
    example:
      'For a wedding hall, an agent could answer questions about seating capacity and parking, then collect the event date.',
    brief:
      'Share a few anonymised customer questions, your approved answers and the tools you use.',
  },
  banner: {
    slug: 'banner-design',
    intro:
      'Get campaign banners for your website and social channels. MITHOS designs promotional graphics around one clear offer and action.',
    question: 'Will the offer still read on a phone?',
    example:
      'For a clothing sale, lead with the offer and a single product photo with dates clear of interface controls.',
    brief:
      'Send the exact offer, expiry date, product photos, logo and placement sizes.',
  },
  logo: {
    slug: 'logo-design',
    intro:
      'Explore custom logo design for Chennai businesses, from a small browser icon to a full wordmark for your website, packaging and signage.',
    question: 'Where will people see your logo first?',
    example:
      'A shop sign has room for a full name. A browser tab might have only 16 pixels.',
    brief:
      'Share your exact business name, audience, preferred colours and smallest intended use.',
  },
};

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroLead: string;
  description: string;
  problemsSolved: string[];
  features: Array<{ title: string; detail: string }>;
  idealCustomers: string[];
  deliverables: string[];
  processSteps: Array<{ title: string; detail: string }>;
  pricingGuidance: string;
  pricingHighlight: string;
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  relatedProjectSlugs: string[];
  calculatorServiceId: CalculatorServiceId;
  enquiryService: string;
  ctaLabel: string;
  calcCtaLabel: string;
  demoType:
    | 'none'
    | 'website-compare'
    | 'ai-chat'
    | 'automation-flow'
    | 'creative-logo'
    | 'creative-banner'
    | 'redesign-slider';
}

export const servicePages: ServicePageData[] = [
  {
    slug: 'web-design',
    title: 'Website Design & Development',
    shortTitle: 'Website Design',
    metaTitle: 'Website Design & Development in Chennai | MITHOS',
    metaDescription:
      'Custom static and dynamic websites for businesses in Chennai. Mobile-first design, SEO fundamentals, WhatsApp enquiry integration, starting from ₹5,000.',
    eyebrow: 'WEB ENGINEERING',
    heroLead:
      'Custom-designed static, dynamic, and e-commerce websites built to turn visitors into genuine enquiries across phones and desktop screens.',
    description:
      'Your website is often the first place a customer checks before calling or visiting. We design and engineer responsive websites tailored around your brand, services, and customer journey — never recycled generic templates.',
    problemsSolved: [
      'Businesses relying only on social media where key details get buried',
      'Slow, outdated websites that look broken on smartphones',
      'Unclear pricing or service explanations that make visitors leave',
      'Missing or confusing contact and WhatsApp enquiry flows',
    ],
    features: [
      {
        title: 'Starter, Business & Dynamic Options',
        detail:
          'Start lean with a Starter Website at ₹5,000, upgrade to a Business Website (₹10,000–₹18,000), or scale to a Dynamic Website (₹20,000–₹40,000+).',
      },
      {
        title: 'Mobile-First Responsive UI',
        detail:
          'Layouts crafted to read comfortably on 320px phones up to widescreen desktop monitors.',
      },
      {
        title: 'Contact & WhatsApp Integration',
        detail:
          'Structured enquiry forms and prefilled WhatsApp message links so customers reach you easily.',
      },
      {
        title: 'SEO & Performance Fundamentals',
        detail:
          'Clean semantic headings, metadata, canonical URLs, sitemaps, and lightweight optimized assets.',
      },
      {
        title: 'E-commerce Readiness',
        detail:
          'Product showcases, order enquiry flows, or full storefront architecture when you sell online.',
      },
      {
        title: 'Flexible Future Upgrades',
        detail:
          'Begin with core pages today and expand with booking flows, dashboards, or AI chatbots later.',
      },
    ],
    idealCustomers: [
      'Local retail shops & clothing brands',
      'Clinics, dental practices & healthcare providers',
      'Wedding halls, venues & event planners',
      'Cafés, restaurants & hospitality brands',
      'Builders, architects & service contractors',
      'Growing startups & independent professionals',
    ],
    deliverables: [
      'Custom responsive website UI design',
      'Mobile and desktop layout testing',
      'Enquiry form & WhatsApp messaging setup',
      'Basic on-page SEO & sitemap readiness',
      'Live deployment guidance & handover',
    ],
    processSteps: [
      { title: 'Discovery', detail: 'Understand your business, audience, and goals.' },
      { title: 'Structure', detail: 'Plan pages, content flow, and transparent scope.' },
      { title: 'Design & Build', detail: 'Craft custom visuals and responsive code.' },
      { title: 'Review & Launch', detail: 'Refine agreed details and take the site live.' },
    ],
    pricingGuidance:
      'Starter Websites start at ₹5,000, Business Websites range from ₹10,000–₹18,000, and Dynamic Websites range from ₹20,000–₹40,000+. Domain registration, hosting, and third-party services are billed separately unless agreed otherwise.',
    pricingHighlight: 'Starter ₹5,000 · Business ₹10,000–₹18,000 · Dynamic ₹20,000–₹40,000+',
    faqs: [
      {
        question: 'Should I choose a static or dynamic website?',
        answer:
          'Choose a static site if your services, menu, or information change occasionally and enquiries come via forms or WhatsApp. Choose a dynamic site if you need databases, admin dashboards, customer accounts, or online order management.',
      },
      {
        question: 'Do you help with domain and hosting?',
        answer:
          'Yes, we guide you through selecting suitable domain and hosting options for your budget. Those fees are paid directly to the provider.',
      },
      {
        question: 'Can I add more pages or features later?',
        answer:
          'Yes. You can launch with a focused scope and add pages, SEO enhancements, or automation tools whenever your business grows.',
      },
    ],
    relatedSlugs: ['static-website', 'dynamic-website', 'ecommerce-development', 'website-redesign'],
    relatedProjectSlugs: ['the-brand-threads', 'eden-and-thread'],
    calculatorServiceId: 'static-website',
    enquiryService: 'Static Website',
    ctaLabel: 'Build My Website',
    calcCtaLabel: 'Estimate My Website Cost',
    demoType: 'website-compare',
  },
  {
    slug: 'static-website',
    title: 'Static Website Development',
    shortTitle: 'Static Websites',
    metaTitle: 'Static Website Development in Chennai | From ₹5,000 | MITHOS',
    metaDescription:
      'Fast, mobile-friendly static websites in Chennai starting from ₹5,000. Ideal for local businesses, clinics, cafés, and service providers.',
    eyebrow: 'FAST & RELIABLE',
    heroLead:
      'Lightweight, custom-designed business websites starting at ₹5,000 — engineered for speed, trust, and direct enquiries.',
    description:
      'A static website delivers crisp, pre-built pages directly to your visitors with zero database overhead. It is the smartest, most cost-effective way for local businesses to look professional online and start receiving enquiries quickly.',
    problemsSolved: [
      'Paying high monthly fees for complex CMS features you never use',
      'Slow page loads caused by bloated themes and plugins',
      'Lack of a trustworthy website link to share on Google Maps or WhatsApp',
      'Difficulty explaining services clearly to mobile visitors',
    ],
    features: [
      {
        title: 'Custom Brand Styling',
        detail: 'Designed around your colours, typography, and photos instead of cookie-cutter templates.',
      },
      {
        title: 'Fast Loading Performance',
        detail: 'Optimized static HTML, CSS, and WebP assets for snappy loading even on mobile networks.',
      },
      {
        title: 'WhatsApp & Google Maps',
        detail: 'Direct message buttons and embedded location details so local customers can find you easily.',
      },
      {
        title: 'On-Page SEO Setup',
        detail: 'Proper page titles, meta descriptions, heading structure, and sitemap readiness.',
      },
    ],
    idealCustomers: [
      'Clinics & dental practices',
      'Cafés, bakeries & restaurants',
      'Marriage halls & mini halls',
      'Builders & construction firms',
      'Retail shops & showrooms',
    ],
    deliverables: [
      'Up to 3 core pages included in starting scope',
      'Mobile-responsive layout across all devices',
      'Contact form or WhatsApp enquiry link',
      'Google Maps integration',
      'Basic on-page SEO setup',
    ],
    processSteps: [
      { title: 'Share Business Info', detail: 'Send services, photos, and contact details.' },
      { title: 'Layout & Visuals', detail: 'Design a clean hierarchy tailored to your brand.' },
      { title: 'Build & Test', detail: 'Verify responsiveness on phones, tablets, and desktop.' },
      { title: 'Publish', detail: 'Launch live with clean URLs and enquiry links ready.' },
    ],
    pricingGuidance:
      'Static websites start at ₹5,000. Additional pages, custom animations, logo design, or advanced SEO are quoted clearly before work begins.',
    pricingHighlight: 'Starting at ₹5,000',
    faqs: [
      {
        question: 'Can a static website have a working contact form?',
        answer:
          'Yes. Forms securely deliver enquiries to your inbox via form services like Web3Forms without requiring a heavy database server.',
      },
      {
        question: 'What if I want to update text or photos later?',
        answer:
          'Small updates can be requested anytime as a maintenance update, or you can upgrade to a dynamic site with an admin panel if you edit content daily.',
      },
    ],
    relatedSlugs: ['dynamic-website', 'web-design', 'website-redesign', 'logo-design'],
    relatedProjectSlugs: ['the-brand-threads'],
    calculatorServiceId: 'static-website',
    enquiryService: 'Static Website',
    ctaLabel: 'Build My Static Website',
    calcCtaLabel: 'Estimate My Website Cost',
    demoType: 'website-compare',
  },
  {
    slug: 'dynamic-website',
    title: 'Dynamic Website Development',
    shortTitle: 'Dynamic Websites',
    metaTitle: 'Dynamic Website Development in Chennai | ₹20,000–₹40,000+ | MITHOS',
    metaDescription:
      'Custom dynamic websites with backend databases, admin dashboards, and interactive customer flows in Chennai, ₹20,000–₹40,000+.',
    eyebrow: 'SCALABLE PLATFORMS',
    heroLead:
      'Database-driven web applications built for businesses that need content management, dashboards, booking logic, or custom workflows.',
    description:
      'When your website needs to do more than display information — such as managing listings, accepting bookings, storing customer records, or updating content through an admin panel — a dynamic website gives you full operational control.',
    problemsSolved: [
      'Manually editing code or waiting on developers for frequent content changes',
      'Tracking bookings, leads, or inventory across disconnected spreadsheets',
      'Outgrowing a simple brochure website as business operations expand',
    ],
    features: [
      {
        title: 'Backend & Database Architecture',
        detail: 'Structured data storage designed around your real business workflows.',
      },
      {
        title: 'Admin & Content Management',
        detail: 'Update products, pages, offers, or records from a streamlined dashboard.',
      },
      {
        title: 'Interactive User Flows',
        detail: 'Forms, filtering, search, booking schedules, or tailored portals built to specification.',
      },
      {
        title: 'API & Tool Integrations',
        detail: 'Connect email alerts, calendars, payment gateways, or AI assistants cleanly.',
      },
    ],
    idealCustomers: [
      'Growing e-commerce & D2C brands',
      'Clinics needing appointment scheduling',
      'Service businesses managing leads & bookings',
      'Agencies & educational institutions',
    ],
    deliverables: [
      'Custom dynamic UI/UX design',
      'Backend & database schema implementation',
      'Content management / admin capabilities',
      'End-to-end flow testing & handover',
    ],
    processSteps: [
      { title: 'Requirements Mapping', detail: 'Define data models, user roles, and features.' },
      { title: 'UI & Flow Design', detail: 'Design customer-facing and admin views clearly.' },
      { title: 'Engineering', detail: 'Build responsive frontend, APIs, and database logic.' },
      { title: 'Testing & Launch', detail: 'Validate core flows and hand over cleanly.' },
    ],
    pricingGuidance:
      'Dynamic websites range from ₹20,000–₹40,000+. Complex commerce and bespoke functionality can exceed the guide figure.',
    pricingHighlight: '₹20,000–₹40,000+',
    faqs: [
      {
        question: 'Why does a dynamic website cost more than a static site?',
        answer:
          'Dynamic sites include backend engineering, database setup, validation, security considerations, and interactive features beyond visual page layout.',
      },
      {
        question: 'Can I start with a static website and upgrade later?',
        answer:
          'Yes. Many businesses launch quickly with a static presence and transition into dynamic features once demand is validated.',
      },
    ],
    relatedSlugs: ['ecommerce-development', 'static-website', 'ai-agent-development', 'business-automation'],
    relatedProjectSlugs: ['eden-and-thread'],
    calculatorServiceId: 'dynamic-website',
    enquiryService: 'Dynamic Website',
    ctaLabel: 'Plan My Dynamic Website',
    calcCtaLabel: 'Estimate My Website Cost',
    demoType: 'website-compare',
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Website Development',
    shortTitle: 'E-commerce',
    metaTitle: 'E-commerce Website Development in Chennai | MITHOS',
    metaDescription:
      'Custom online stores and product catalog websites for brands in Chennai. Mobile-first shopping flows, product management, and checkout integration.',
    eyebrow: 'ONLINE STORES',
    heroLead:
      'Modern online storefronts built to showcase products beautifully and simplify browsing, ordering, and customer enquiries on mobile.',
    description:
      'Whether you are launching your first online clothing store or moving beyond Instagram DMs, we build structured e-commerce experiences tailored to your catalog, delivery workflow, and customer checkout preferences.',
    problemsSolved: [
      'Losing orders inside cluttered social media direct messages',
      'Difficulty showing product sizes, pricing, and availability clearly',
      'Complicated mobile checkout experiences that cause drop-offs',
    ],
    features: [
      {
        title: 'Product Catalog & Filtering',
        detail: 'Organise items by category, style, or collection with crisp photography framing.',
      },
      {
        title: 'Mobile-First Shopping UI',
        detail: 'Designed for effortless thumb browsing and fast product inspection on smartphones.',
      },
      {
        title: 'Flexible Checkout Paths',
        detail: 'Support direct WhatsApp order confirmation or integrated payment gateways as required.',
      },
      {
        title: 'Product Management Options',
        detail: 'Add new arrivals, update prices, and toggle stock availability without guesswork.',
      },
    ],
    idealCustomers: [
      'Fashion & apparel brands',
      'Specialty food, coffee & retail stores',
      'Handmade & D2C product creators',
      'Local shops expanding online delivery',
    ],
    deliverables: [
      'Storefront, category & product page layouts',
      'Mobile-responsive cart or order enquiry flow',
      'Product management scope (as agreed)',
      'SEO-friendly product structure',
    ],
    processSteps: [
      { title: 'Catalog Planning', detail: 'Map categories, variants, and ordering flow.' },
      { title: 'Storefront Design', detail: 'Create clean product-first editorial layouts.' },
      { title: 'Development', detail: 'Build browsing, cart, and notification integrations.' },
      { title: 'Test Orders & Launch', detail: 'Verify the full order journey before going live.' },
    ],
    pricingGuidance:
      'E-commerce websites are quoted based on catalog size, payment gateway integration, inventory tools, and shipping workflow. Third-party gateway transaction fees apply separately.',
    pricingHighlight: 'Custom quotation based on store scope',
    faqs: [
      {
        question: 'Can customers pay via UPI and cards?',
        answer:
          'Yes, payment gateway integration (such as Razorpay or Stripe) can be included as part of your store scope once your merchant account is ready.',
      },
      {
        question: 'Can I start with WhatsApp ordering first?',
        answer:
          'Yes. Launching with a structured catalog and prefilled WhatsApp order flow is a popular lower-cost option before adding full payment processing.',
      },
    ],
    relatedSlugs: ['dynamic-website', 'web-design', 'banner-design', 'business-automation'],
    relatedProjectSlugs: ['eden-and-thread', 'the-brand-threads'],
    calculatorServiceId: 'ecommerce-website',
    enquiryService: 'Dynamic Website',
    ctaLabel: 'Build My Online Store',
    calcCtaLabel: 'Estimate My Store Cost',
    demoType: 'none',
  },
  {
    slug: 'ai-agent-development',
    title: 'AI Agent Development',
    shortTitle: 'AI Agents',
    metaTitle: 'AI Chatbot & Agent Development in Chennai | MITHOS',
    metaDescription:
      'Custom AI chatbots, lead qualification agents, customer support assistants, and booking workflows tailored for businesses in Chennai and India.',
    eyebrow: 'INTELLIGENT AUTOMATION',
    heroLead:
      'Practical AI assistants that answer repetitive customer questions, qualify leads, and collect booking details — with clear human handover.',
    description:
      'Customers expect fast answers even outside business hours. We design focused AI agents grounded in your approved business knowledge so visitors get helpful replies immediately while your team stays in control of final decisions.',
    problemsSolved: [
      'Repeatedly answering the same questions about pricing, timings, and location',
      'Missing late-night or weekend enquiries before a competitor responds',
      'Spending hours manually qualifying basic lead information',
    ],
    features: [
      {
        title: 'AI Customer Support Assistants',
        detail: 'Answer FAQs about services, policies, timings, and availability using approved responses.',
      },
      {
        title: 'Website Chatbots',
        detail: 'Guide visitors smoothly from questions directly toward enquiry forms or WhatsApp.',
      },
      {
        title: 'Lead Qualification Agents',
        detail: 'Collect service type, budget range, and requirements before handing off to your team.',
      },
      {
        title: 'Appointment Booking Assistants',
        detail: 'Capture preferred dates and pass requests safely without double-booking calendars.',
      },
      {
        title: 'Document-Based AI Assistants',
        detail: 'Help internal teams or customers search approved brochures, menus, or manuals.',
      },
      {
        title: 'Voice AI & Workflow Integration',
        detail: 'Plan CRM routing, voice enquiry handling, and structured team notifications.',
      },
    ],
    idealCustomers: [
      'Clinics & dental hospitals',
      'Wedding halls & event venues',
      'Real estate & construction firms',
      'E-commerce & service businesses with frequent FAQs',
    ],
    deliverables: [
      'Use-case & fallback handover blueprint',
      'Approved knowledge & prompt flow setup',
      'Interface integration matching your brand',
      'Testing across realistic customer scenarios',
    ],
    processSteps: [
      { title: 'Collect Real FAQs', detail: 'Review the questions customers ask most often.' },
      { title: 'Define Boundaries', detail: 'Decide what the agent answers and when a human takes over.' },
      { title: 'Build & Test', detail: 'Configure prompts, safety guardrails, and channel links.' },
      { title: 'Deploy & Monitor', detail: 'Launch cleanly and refine answers based on real usage.' },
    ],
    pricingGuidance:
      'Basic Automation ranges from ₹3,000–₹5,000, AI Chatbots range from ₹8,000–₹15,000, and Advanced AI Automation ranges from ₹20,000–₹50,000+. Ongoing AI model API usage charges apply separately.',
    pricingHighlight: '₹3,000–₹5,000 · ₹8,000–₹15,000 · ₹20,000–₹50,000+',
    faqs: [
      {
        question: 'Will the AI invent wrong prices or fake promises?',
        answer:
          'We design agents with strict guardrails and clear human-handover rules so unknown pricing, booking availability, or complex queries are escalated to your team.',
      },
      {
        question: 'Do AI agents require a monthly AI API cost?',
        answer:
          'Most live AI-powered assistants use an external model provider billed directly based on usage volume. We explain expected options clearly before building.',
      },
    ],
    relatedSlugs: ['business-automation', 'dynamic-website', 'web-design'],
    relatedProjectSlugs: [],
    calculatorServiceId: 'ai-agent',
    enquiryService: 'AI Agent Development',
    ctaLabel: 'Build My AI Assistant',
    calcCtaLabel: 'Estimate My AI Project',
    demoType: 'ai-chat',
  },
  {
    slug: 'business-automation',
    title: 'Business Workflow Automation',
    shortTitle: 'Business Automation',
    metaTitle: 'Business Workflow Automation Services in India | MITHOS',
    metaDescription:
      'Automate lead capture, enquiry notifications, customer onboarding, invoice reminders, and repetitive business tasks with MITHOS.',
    eyebrow: 'OPERATIONAL EFFICIENCY',
    heroLead:
      'Connect your forms, notifications, spreadsheets, and follow-up steps so routine work happens automatically without missed leads.',
    description:
      'Growing businesses lose hours every week copying enquiry details between emails, chats, and tracking sheets. We map your repetitive processes and build reliable automated workflows that save time and keep every lead moving.',
    problemsSolved: [
      'Forgetting to follow up with website enquiries on busy days',
      'Manually copying customer details into sheets or CRM tools',
      'Delayed confirmation messages that reduce customer confidence',
      'Repetitive admin reminders for appointments and invoices',
    ],
    features: [
      {
        title: 'Lead Capture & Routing',
        detail: 'Validate enquiry data and organize leads automatically into your tracking workflow.',
      },
      {
        title: 'Instant Notifications',
        detail: 'Prepare confirmation replies and alert your team right when a new enquiry arrives.',
      },
      {
        title: 'Customer Onboarding',
        detail: 'Send welcome checklists and collect project details consistently every time.',
      },
      {
        title: 'Invoice & Appointment Reminders',
        detail: 'Schedule timely reminders so fewer appointments or payments slip through the cracks.',
      },
    ],
    idealCustomers: [
      'Small agencies & freelancers',
      'Clinics & appointment-based studios',
      'Local service businesses receiving daily enquiries',
      'Teams tracking leads manually in spreadsheets',
    ],
    deliverables: [
      'End-to-end workflow diagram & trigger mapping',
      'Configured automation pipeline & validation rules',
      'Sample test verification (no spam sent to real users)',
      'Simple handover documentation for your team',
    ],
    processSteps: [
      { title: 'Audit Bottlenecks', detail: 'Spot repetitive manual steps worth automating.' },
      { title: 'Map Workflow', detail: 'Design triggers, checks, and fallback error handling.' },
      { title: 'Connect Tools', detail: 'Build and test using safe sample records.' },
      { title: 'Handover', detail: 'Document how to monitor or pause each workflow.' },
    ],
    pricingGuidance:
      'Automation workflows are quoted per workflow complexity and connected tools. Third-party platform subscriptions (if chosen) are billed separately by those providers.',
    pricingHighlight: 'Custom quotation per workflow',
    faqs: [
      {
        question: 'Can you automate my existing website contact form?',
        answer:
          'Yes. Most modern web forms can trigger structured notifications, lead logging, and follow-up drafts automatically.',
      },
      {
        question: 'Do I need expensive enterprise software?',
        answer:
          'Not always. We prioritize lightweight and free-tier-friendly options wherever they reliably fit your volume.',
      },
    ],
    relatedSlugs: ['ai-agent-development', 'dynamic-website', 'web-design'],
    relatedProjectSlugs: [],
    calculatorServiceId: 'business-automation',
    enquiryService: 'Other Requirements',
    ctaLabel: 'Automate My Business',
    calcCtaLabel: 'Estimate Automation Scope',
    demoType: 'automation-flow',
  },
  {
    slug: 'logo-design',
    title: 'Logo Design & Brand Identity',
    shortTitle: 'Logo Design',
    metaTitle: 'Logo Design Services in Chennai | Custom Marks | MITHOS',
    metaDescription:
      'Distinctive custom logo design, wordmarks, minimal symbols, and vector brand assets for businesses in Chennai.',
    eyebrow: 'BRAND IDENTITY',
    heroLead:
      'Memorable symbols, crisp wordmarks, and scalable vector logos designed to stay recognizable from a 16px browser icon to a storefront sign.',
    description:
      'A strong logo anchors how people remember your business across websites, Instagram profiles, packaging, and signage. We craft original, legible marks built with balanced geometry and real-world usage in mind.',
    problemsSolved: [
      'Blurry or pixelated logos that break on websites and banners',
      'Overly complicated marks that become unreadable on mobile screens',
      'Inconsistent visual style across signage, packaging, and social media',
    ],
    features: [
      {
        title: 'Custom Marks & Wordmarks',
        detail: 'Original symbol, minimal geometric, or typography-led concepts built for your brand.',
      },
      {
        title: 'Responsive Logo Variations',
        detail: 'Primary lockup, compact icon mark, and monochrome versions for dark/light surfaces.',
      },
      {
        title: 'Colour & Typography Direction',
        detail: 'Cohesive palette and font pairings so every touchpoint feels intentional.',
      },
      {
        title: 'Clean Vector Exports',
        detail: 'Crisp SVG and high-resolution PNG files ready for web, social, and print.',
      },
    ],
    idealCustomers: [
      'New businesses launching their first brand',
      'Shops and cafés refreshing an outdated logo',
      'Digital creators & e-commerce labels',
      'Service providers needing cohesive web branding',
    ],
    deliverables: [
      'Primary logo & compact icon variation',
      'Light & dark background exports',
      'Scalable SVG & high-res PNG files',
      'Basic colour palette reference',
    ],
    processSteps: [
      { title: 'Brand Brief', detail: 'Share business name, audience, and preferred style.' },
      { title: 'Concept Exploration', detail: 'Develop clean directions built for small & large sizes.' },
      { title: 'Refinement', detail: 'Polish spacing, geometry, and colour contrast together.' },
      { title: 'Final Delivery', detail: 'Receive organized web & print-ready export files.' },
    ],
    pricingGuidance:
      'Logo Starter is ₹999, Professional Logo is ₹2,499, and Brand Identity Kit ranges from ₹4,999–₹7,999. Additional revisions are quoted separately.',
    pricingHighlight: '₹999 · ₹2,499 · ₹4,999–₹7,999',
    faqs: [
      {
        question: 'What file formats will I receive?',
        answer:
          'Deliverables typically include scalable vector SVG plus transparent high-resolution PNG files suitable for websites, social profiles, and printing.',
      },
      {
        question: 'Can you redesign my existing logo cleanly?',
        answer:
          'Yes. We can modernize and vectorize an existing mark while keeping the recognition your customers already know.',
      },
    ],
    relatedSlugs: ['banner-design', 'web-design', 'website-redesign'],
    relatedProjectSlugs: [],
    calculatorServiceId: 'logo-design',
    enquiryService: 'Logo Design',
    ctaLabel: 'Create My Logo',
    calcCtaLabel: 'Estimate Logo Cost',
    demoType: 'creative-logo',
  },
  {
    slug: 'banner-design',
    title: 'Banner & Promotional Design',
    shortTitle: 'Banner Design',
    metaTitle: 'Banner & Poster Design Services in Chennai | MITHOS',
    metaDescription:
      'Eye-catching promotional banners, Instagram posts, festival creatives, and website hero banners designed around clear offers.',
    eyebrow: 'PROMOTIONAL CREATIVES',
    heroLead:
      'Scroll-stopping campaign banners, social media creatives, and promotional posters built around one clear message and call to action.',
    description:
      'Good promotional design gets noticed and read in under two seconds on a phone screen. We compose clean, balanced banners that highlight your offer, protect readability, and match your brand identity.',
    problemsSolved: [
      'Cluttered posters where visitors cannot spot the offer or price',
      'Cropped text on mobile feeds or website hero sliders',
      'Inconsistent promotional graphics that dilute brand trust',
    ],
    features: [
      {
        title: 'Social Media & Instagram Posts',
        detail: 'Sized cleanly for portrait, square, and story placements without awkward crops.',
      },
      {
        title: 'Website Hero Banners',
        detail: 'Wide desktop and responsive mobile variants aligned with your site palette.',
      },
      {
        title: 'Festival & Offer Creatives',
        detail: 'Timely promotional designs for seasonal sales, launches, and store events.',
      },
      {
        title: 'Product Promotion Visuals',
        detail: 'Focused composition keeping your product photography and offer front and centre.',
      },
    ],
    idealCustomers: [
      'Retail & clothing brands running seasonal offers',
      'Cafés & restaurants promoting new menus',
      'Clinics & local businesses announcing events',
      'E-commerce sellers running ad campaigns',
    ],
    deliverables: [
      'High-resolution export files in agreed sizes',
      'Mobile-safe text hierarchy and framing',
      'Brand-consistent colour and typography styling',
    ],
    processSteps: [
      { title: 'Share Offer Details', detail: 'Exact text, dates, photos, and target platforms.' },
      { title: 'Compose Visual', detail: 'Build strong hierarchy focused on the main action.' },
      { title: 'Review', detail: 'Check readability on both desktop and phone screens.' },
      { title: 'Deliver', detail: 'Export crisp platform-ready graphics.' },
    ],
    pricingGuidance:
      'Banner pricing depends on the number of creatives, format variations, and language versions required. Confirmed via custom quotation.',
    pricingHighlight: 'Custom quotation per creative set',
    faqs: [
      {
        question: 'Can you adapt one offer into multiple social sizes?',
        answer:
          'Yes. We can re-compose the same campaign cleanly for wide website banners, square posts, and vertical stories.',
      },
      {
        question: 'What should I send before starting?',
        answer:
          'Share the exact offer text, expiry date, product photos, logo, and the platforms where the banner will be posted.',
      },
    ],
    relatedSlugs: ['logo-design', 'web-design', 'ecommerce-development'],
    relatedProjectSlugs: [],
    calculatorServiceId: 'banner-design',
    enquiryService: 'Banner Design',
    ctaLabel: 'Design My Banner',
    calcCtaLabel: 'Estimate Banner Cost',
    demoType: 'creative-banner',
  },
  {
    slug: 'website-redesign',
    title: 'Website Redesign & Modernization',
    shortTitle: 'Website Redesign',
    metaTitle: 'Website Redesign Services in Chennai | Modern UX | MITHOS',
    metaDescription:
      'Upgrade your outdated website with modern dark or brand-matched visuals, mobile responsiveness, clearer navigation, and stronger enquiry flows.',
    eyebrow: 'EXPERIENCE UPGRADE',
    heroLead:
      'Transform an outdated, hard-to-use website into a fast, mobile-ready digital storefront that builds immediate customer trust.',
    description:
      'Even great businesses lose enquiries when their website feels dated, cluttered, or frustrating on a smartphone. We audit your current site and redesign the structure, typography, mobile usability, and conversion paths without losing what already works.',
    problemsSolved: [
      'Outdated visual styling that undermines business credibility',
      'Pinch-to-zoom layouts and tiny buttons on mobile phones',
      'Confusing navigation that hides services or contact info',
      'Slow pages and cluttered copy that distract from enquiries',
    ],
    features: [
      {
        title: 'Modern Visual Refresh',
        detail: 'Updated typography, spacing, colour hierarchy, and crisp section rhythm.',
      },
      {
        title: 'Mobile Usability Fixes',
        detail: 'Responsive grids, comfortable font sizes, and thumb-friendly CTAs.',
      },
      {
        title: 'Clearer Navigation & Structure',
        detail: 'Organise services and pricing so visitors find answers quickly.',
      },
      {
        title: 'Performance & Accessibility Polish',
        detail: 'Optimized assets, proper heading hierarchy, contrast, and keyboard usability.',
      },
    ],
    idealCustomers: [
      'Established businesses with 3+ year old websites',
      'Companies losing mobile visitors to slow layouts',
      'Brands expanding services or rebranding',
    ],
    deliverables: [
      'UX & content structure review of current site',
      'Redesigned responsive pages & navigation',
      'Improved enquiry & WhatsApp call-to-action paths',
      'On-page SEO & redirect checklist where needed',
    ],
    processSteps: [
      { title: 'Site Review', detail: 'Identify layout, mobile, and conversion friction.' },
      { title: 'Restructure', detail: 'Organise key messages around customer questions.' },
      { title: 'Redesign & Build', detail: 'Implement fresh responsive visuals cleanly.' },
      { title: 'Verify & Launch', detail: 'Test links, mobile views, and contact forms live.' },
    ],
    pricingGuidance:
      'Redesign pricing is quoted after reviewing your current website URL, page count, and desired improvements.',
    pricingHighlight: 'Custom quotation after site review',
    faqs: [
      {
        question: 'Can we keep my existing domain name and content?',
        answer:
          'Yes. We work with your existing domain and reuse accurate business copy and photos wherever they still serve your brand.',
      },
      {
        question: 'Do I have to redesign the entire site at once?',
        answer:
          'Not necessarily. We can prioritize your homepage and key service/enquiry pages first if you prefer a phased upgrade.',
      },
    ],
    relatedSlugs: ['web-design', 'static-website', 'dynamic-website', 'logo-design'],
    relatedProjectSlugs: ['the-brand-threads', 'eden-and-thread'],
    calculatorServiceId: 'website-redesign',
    enquiryService: 'Website Redesign',
    ctaLabel: 'Redesign My Website',
    calcCtaLabel: 'Estimate Redesign Cost',
    demoType: 'redesign-slider',
  },
];
