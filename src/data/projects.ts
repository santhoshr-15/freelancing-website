/**
 * ============================================================
 * CENTRALISED PORTFOLIO DATA MANAGEMENT
 * Single source of truth for all completed client websites,
 * sample website concepts, logo designs, and banner designs.
 *
 * Asset directories (populated by scripts/capture-portfolio.mjs):
 *   public/portfolio/client-projects/the-brand-threads/
 *   public/portfolio/client-projects/eden-and-thread/
 *   public/portfolio/concepts/dental/
 *   public/portfolio/concepts/wedding-hall/
 *   public/portfolio/concepts/coffee/
 *   public/portfolio/concepts/fashion/
 *   public/portfolio/concepts/construction/
 *   public/portfolio/logos/
 *   public/portfolio/banners/
 * ============================================================
 */

export type PortfolioCategory = 'client' | 'concepts' | 'logos' | 'banners';

export type ConceptIndustrySlug =
  | 'dental'
  | 'wedding-hall'
  | 'coffee'
  | 'fashion'
  | 'construction';

export type ProjectBadge =
  | 'Client Project'
  | 'Website Concept'
  | 'Sample Website'
  | 'Logo Design'
  | 'Banner Design';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  /** Optional subtitle / working style label shown in details */
  subtitle?: string;
  category: PortfolioCategory;
  projectType: ProjectBadge;
  industry: string;
  industrySlug?: ConceptIndustrySlug;
  description: string;
  overview: string;
  status: 'Completed' | 'Concept Demo' | 'In Collection';
  /** Local WebP screenshots captured from the actual live URL */
  desktopImage: string;
  fullPageImage: string;
  mobileImage: string;
  /** Real live website or demo URL */
  liveUrl: string;
  /** Verified reachable (HTTP 200) for subtle green live indicator */
  liveVerified: boolean;
  /** Service option matched to the #enquiry-service <select> on the homepage */
  enquiryService: string;
  /** Show in homepage Group 01 (Client Projects) */
  featured: boolean;
  /** Show as representative card in homepage Group 02 (Website Concepts) */
  featuredConcept?: boolean;
  displayOrder: number;
  published: boolean;
  accent: string;
}

export const portfolioCategories: Array<{ id: 'all' | PortfolioCategory; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'client', label: 'Client Projects' },
  { id: 'concepts', label: 'Website Concepts' },
  { id: 'logos', label: 'Logo Designs' },
  { id: 'banners', label: 'Banner Designs' },
];

export const conceptIndustries: Array<{ id: 'all' | ConceptIndustrySlug; label: string }> = [
  { id: 'all', label: 'All Concepts' },
  { id: 'dental', label: 'Dental & Healthcare' },
  { id: 'wedding-hall', label: 'Wedding Halls' },
  { id: 'coffee', label: 'Café & Coffee' },
  { id: 'fashion', label: 'Fashion & Clothing' },
  { id: 'construction', label: 'Construction' },
];

export const portfolioProjects: PortfolioProject[] = [
  // ============================================================
  // GROUP 01 — COMPLETED CLIENT PROJECTS (2)
  // ============================================================
  {
    id: 'the-brand-threads',
    slug: 'the-brand-threads',
    title: 'The Brand Threads',
    subtitle: 'Menswear & Export Surplus Clothing in Pammal',
    category: 'client',
    projectType: 'Client Project',
    industry: 'Fashion & Menswear',
    description:
      'Completed retail website for The Brand Threads, showcasing menswear and export surplus collections with clear store presentation and mobile-friendly browsing.',
    overview:
      'A live client website built for The Brand Threads in Pammal, focused on presenting menswear collections clearly across desktop and mobile devices with straightforward customer navigation.',
    status: 'Completed',
    desktopImage: '/portfolio/client-projects/the-brand-threads/desktop.webp?v=3',
    fullPageImage: '/portfolio/client-projects/the-brand-threads/fullpage.webp?v=3',
    mobileImage: '/portfolio/client-projects/the-brand-threads/mobile.webp?v=3',
    liveUrl: 'https://www.thebrandthreads.in/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: true,
    displayOrder: 1,
    published: true,
    accent: '#8257ff',
  },
  {
    id: 'eden-and-thread',
    slug: 'eden-and-thread',
    title: 'Eden & Thread',
    subtitle: 'Style Woven into Everyday Life',
    category: 'client',
    projectType: 'Client Project',
    industry: 'Fashion & Lifestyle',
    description:
      'Completed brand website for Eden & Thread, designed to highlight fashion and lifestyle pieces with refined visual hierarchy and responsive layouts.',
    overview:
      'A live client website created for Eden & Thread, crafted for effortless browsing on mobile and desktop with strong visual framing and direct brand storytelling.',
    status: 'Completed',
    desktopImage: '/portfolio/client-projects/eden-and-thread/desktop.webp?v=3',
    fullPageImage: '/portfolio/client-projects/eden-and-thread/fullpage.webp?v=3',
    mobileImage: '/portfolio/client-projects/eden-and-thread/mobile.webp?v=3',
    liveUrl: 'https://edenandthread.com/',
    liveVerified: true,
    enquiryService: 'Dynamic Website',
    featured: true,
    displayOrder: 2,
    published: true,
    accent: '#4169ff',
  },

  // ============================================================
  // GROUP 02 — SAMPLE WEBSITE CONCEPTS (11)
  // ============================================================

  // Dental & Healthcare (3)
  {
    id: 'dental-ocean-blue',
    slug: 'dental-ocean-blue',
    title: 'Chennai Smile Dental Clinic',
    subtitle: 'Dental Clinic — Ocean Blue',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Dental & Healthcare',
    industrySlug: 'dental',
    description:
      'Ocean Blue dental clinic website concept featuring clean treatment clarity, calm healthcare colours, and mobile-ready patient navigation.',
    overview:
      'Demonstration website designed for dental clinics in Chennai with an ocean-blue visual palette, structured care sections, and clear contact options.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/dental/dental-ocean-blue/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/dental/dental-ocean-blue/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/dental/dental-ocean-blue/mobile.webp?v=3',
    liveUrl: 'https://hospital-pi-sand.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    featuredConcept: true,
    displayOrder: 3,
    published: true,
    accent: '#2ea8e0',
  },
  {
    id: 'dental-warm-coral',
    slug: 'dental-warm-coral',
    title: 'DentaCare+',
    subtitle: 'Dental Clinic — Warm Coral',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Dental & Healthcare',
    industrySlug: 'dental',
    description:
      'Warm Coral dental clinic website concept combining friendly editorial warmth with accessible service presentation across devices.',
    overview:
      'Sample healthcare website exploring a warm coral aesthetic for modern dental clinics looking to feel welcoming and approachable online.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/dental/dental-warm-coral/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/dental/dental-warm-coral/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/dental/dental-warm-coral/mobile.webp?v=3',
    liveUrl: 'https://hospital2-one.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    displayOrder: 4,
    published: true,
    accent: '#ff7f6e',
  },
  {
    id: 'clinic-website',
    slug: 'clinic-website',
    title: "Vijaya Children's Clinic",
    subtitle: 'Pediatric Care in Pammal, Chennai',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Dental & Healthcare',
    industrySlug: 'dental',
    description:
      'Clinic website concept tailored for pediatric care with reassuring typography, clear clinic information, and straightforward parent access.',
    overview:
      'Demonstration clinic website created to showcase how local healthcare practices can organise doctor details, services, and visit information clearly.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/dental/clinic-website/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/dental/clinic-website/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/dental/clinic-website/mobile.webp?v=3',
    liveUrl: 'https://clinicsample-two.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    displayOrder: 5,
    published: true,
    accent: '#4ad6c8',
  },

  // Wedding Hall & Event Venues (3)
  {
    id: 'wedding-hall-ivory',
    slug: 'wedding-hall-ivory',
    title: 'Velora Weddings',
    subtitle: 'Wedding Hall — Ivory',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Wedding Halls',
    industrySlug: 'wedding-hall',
    description:
      'Ivory-toned wedding venue website concept designed to frame grand spaces, ceremonies, and event enquiries with understated elegance.',
    overview:
      'Demonstration website for marriage halls and wedding venues highlighting spacious imagery, refined ivory tones, and clear booking enquiry paths.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/wedding-hall/wedding-hall-ivory/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/wedding-hall/wedding-hall-ivory/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/wedding-hall/wedding-hall-ivory/mobile.webp?v=3',
    liveUrl: 'https://mini1-ivory.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    featuredConcept: true,
    displayOrder: 6,
    published: true,
    accent: '#e5c896',
  },
  {
    id: 'wedding-hall-coral',
    slug: 'wedding-hall-coral',
    title: 'Maharani Mahal',
    subtitle: 'Wedding Hall — Coral',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Wedding Halls',
    industrySlug: 'wedding-hall',
    description:
      'Coral-accented wedding mahal concept celebrating festive elegance, venue highlights, and easy family enquiry navigation.',
    overview:
      'Sample wedding hall website created with warm celebratory colours, structured venue presentation, and mobile-first viewing for families planning events.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/wedding-hall/wedding-hall-coral/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/wedding-hall/wedding-hall-coral/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/wedding-hall/wedding-hall-coral/mobile.webp?v=3',
    liveUrl: 'https://mini2-eight-coral.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    displayOrder: 7,
    published: true,
    accent: '#f07b6d',
  },
  {
    id: 'mini-hall',
    slug: 'mini-hall',
    title: 'Royal Weddings',
    subtitle: 'Premium Marriage Halls & Mandapam Booking',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Wedding Halls',
    industrySlug: 'wedding-hall',
    description:
      'Marriage hall and mandapam booking concept built to present event venues, celebrations, and contact actions cleanly.',
    overview:
      'Demonstration site for mini halls and mandapams focused on clear showcase sections and convenient date enquiry on desktop and mobile.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/wedding-hall/mini-hall/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/wedding-hall/mini-hall/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/wedding-hall/mini-hall/mobile.webp?v=3',
    liveUrl: 'https://minihall.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    displayOrder: 8,
    published: true,
    accent: '#d8b46c',
  },

  // Café & Coffee Shop (2)
  {
    id: 'kaapi-culture',
    slug: 'kaapi-culture',
    title: 'Kaapi Culture',
    subtitle: "Premium Coffee for Chennai's Creators",
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Café & Coffee',
    industrySlug: 'coffee',
    description:
      'Contemporary café website concept pairing atmospheric coffee storytelling with clean navigation and modern visual pacing.',
    overview:
      'Demonstration café website built for urban coffee brands looking to share their ambiance, signature brews, and location details online.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/coffee/kaapi-culture/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/coffee/kaapi-culture/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/coffee/kaapi-culture/mobile.webp?v=3',
    liveUrl: 'https://kaapi-culture.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    featuredConcept: true,
    displayOrder: 9,
    published: true,
    accent: '#d69a62',
  },
  {
    id: 'coffee-beans-factory',
    slug: 'coffee-beans-factory',
    title: 'Coffee Beans Factory',
    subtitle: 'Specialty Coffee & Roastery Concept',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Café & Coffee',
    industrySlug: 'coffee',
    description:
      'Bold roastery and coffee brand website concept designed to spotlight craft coffee products and brand personality.',
    overview:
      'Sample coffee shop and roastery website presenting rich imagery, clear product storytelling, and responsive viewing across screen sizes.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/coffee/coffee-beans-factory/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/coffee/coffee-beans-factory/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/coffee/coffee-beans-factory/mobile.webp?v=3',
    liveUrl: 'https://coffee-beans-factory.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    displayOrder: 10,
    published: true,
    accent: '#b97b4c',
  },

  // Fashion & Clothing (2)
  {
    id: 'offset-style-shop',
    slug: 'offset-style-shop',
    title: 'Atlas Supply Co.',
    subtitle: 'Small-Batch Technical Clothing',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Fashion & Clothing',
    industrySlug: 'fashion',
    description:
      'Technical apparel storefront concept featuring structured product display, crisp editorial framing, and modern shopping flow.',
    overview:
      'Demonstration clothing storefront highlighting small-batch technical apparel with clean grid balance and mobile-ready browsing.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/fashion/offset-style-shop/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/fashion/offset-style-shop/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/fashion/offset-style-shop/mobile.webp?v=3',
    liveUrl: 'https://offset-style-shop.lovable.app/',
    liveVerified: true,
    enquiryService: 'Dynamic Website',
    featured: false,
    featuredConcept: true,
    displayOrder: 11,
    published: true,
    accent: '#8a9bff',
  },
  {
    id: 'clothing-brand',
    slug: 'clothing-brand',
    title: 'AURA Atelier',
    subtitle: 'Luxury Minimalist Fashion',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Fashion & Clothing',
    industrySlug: 'fashion',
    description:
      'Minimalist luxury fashion website concept centred on spacious composition, refined typography, and editorial garment display.',
    overview:
      'Sample fashion brand website created to demonstrate how minimalist labels can communicate elegance and exclusivity online.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/fashion/clothing-brand/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/fashion/clothing-brand/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/fashion/clothing-brand/mobile.webp?v=3',
    liveUrl: 'https://clothesbrand-iota.vercel.app/',
    liveVerified: true,
    enquiryService: 'Dynamic Website',
    featured: false,
    displayOrder: 12,
    published: true,
    accent: '#baa5ff',
  },

  // Construction (1)
  {
    id: 'construction-website',
    slug: 'construction-website',
    title: 'Murugan Real Estate & Yogasri Constructions',
    subtitle: 'Chennai Architectural Builders',
    category: 'concepts',
    projectType: 'Website Concept',
    industry: 'Construction',
    industrySlug: 'construction',
    description:
      'Real estate and construction website concept built to showcase architectural builds, credibility, and direct project enquiries.',
    overview:
      'Demonstration site for construction and real estate firms featuring bold architectural framing and straightforward enquiry navigation.',
    status: 'Concept Demo',
    desktopImage: '/portfolio/concepts/construction/construction-website/desktop.webp?v=3',
    fullPageImage: '/portfolio/concepts/construction/construction-website/fullpage.webp?v=3',
    mobileImage: '/portfolio/concepts/construction/construction-website/mobile.webp?v=3',
    liveUrl: 'https://constructionsample-lilac.vercel.app/',
    liveVerified: true,
    enquiryService: 'Static Website',
    featured: false,
    featuredConcept: true,
    displayOrder: 13,
    published: true,
    accent: '#c4a1ff',
  },
];

/**
 * Logo Design Gallery items.
 * Kept published: false until original logo artwork files are placed
 * in public/portfolio/logos/ so unfinished dummy items stay hidden.
 */
export interface LogoGalleryItem {
  id: string;
  title: string;
  style: string;
  src?: string;
  alt: string;
  surface: 'light' | 'dark';
  published: boolean;
}

export const logoGalleryItems: LogoGalleryItem[] = [];

/**
 * Banner & Poster Masonry Gallery items.
 * Kept empty until original banner artwork files are placed
 * in public/portfolio/banners/ so unfinished dummy items stay hidden.
 */
export interface BannerGalleryItem {
  id: string;
  title: string;
  format: string;
  aspect: 'portrait' | 'square' | 'landscape';
  src?: string;
  alt: string;
  accent: string;
  published: boolean;
}

export const bannerGalleryItems: BannerGalleryItem[] = [];

export const getPublishedProjects = () =>
  portfolioProjects
    .filter((p) => p.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);

export const getClientProjects = () =>
  portfolioProjects
    .filter((p) => p.published && p.category === 'client')
    .sort((a, b) => a.displayOrder - b.displayOrder);

export const getConceptProjects = () =>
  portfolioProjects
    .filter((p) => p.published && p.category === 'concepts')
    .sort((a, b) => a.displayOrder - b.displayOrder);

export const getFeaturedConcepts = () =>
  portfolioProjects
    .filter((p) => p.published && p.category === 'concepts' && p.featuredConcept)
    .sort((a, b) => a.displayOrder - b.displayOrder);
