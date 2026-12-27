/**
 * ============================================================
 * DETAILED CLIENT CASE STUDIES DATA
 * ============================================================
 * Reuses base metadata & screenshots directly from src/data/projects.ts.
 *
 * STRICT HONESTY RULE:
 * - Only genuine client projects appear here (never demo concepts).
 * - Never invent revenue increases, traffic numbers, Lighthouse scores,
 *   client feedback, completion timelines, or project budgets.
 * - Outcome sections describe verified deliverables & live features only.
 * ============================================================
 */
import { getClientProjects, type PortfolioProject } from './projects';

export interface CaseStudyDetail {
  slug: string;
  businessIntro: string;
  objectives: string[];
  servicesProvided: string[];
  websiteType: string;
  deliverables: string[];
  challenge: string;
  solutionPoints: Array<{ title: string; detail: string }>;
  /** Only confirmed aspects — never assume client tech matches MITHOS stack */
  technologyNotes: string[];
  outcomeFacts: string[];
  calculatorServiceId: 'static-website' | 'dynamic-website';
}

export interface FullCaseStudy {
  project: PortfolioProject;
  detail: CaseStudyDetail;
}

const caseStudyDetails: Record<string, CaseStudyDetail> = {
  'the-brand-threads': {
    slug: 'the-brand-threads',
    businessIntro:
      'The Brand Threads is a menswear and export surplus clothing store in Pammal, Chennai, looking to give local shoppers a clear online storefront to browse collections before visiting.',
    objectives: [
      'Present menswear and export surplus apparel clearly online',
      'Make store browsing effortless on smartphones as well as desktop screens',
      'Provide straightforward navigation so visitors can reach key sections quickly',
    ],
    servicesProvided: [
      'Website Design & Development',
      'Responsive Mobile Layout',
      'Visual Merchandising Structure',
    ],
    websiteType: 'Static Business Website',
    deliverables: [
      'Custom responsive retail storefront',
      'Desktop and mobile optimized layouts',
      'Structured collection showcase sections',
      'Live public website deployment',
    ],
    challenge:
      'Retail apparel stores often rely exclusively on social media feeds where product style, store identity, and key information quickly get buried. The Brand Threads needed a dedicated digital storefront that feels organised and trustworthy across phone and desktop screens.',
    solutionPoints: [
      {
        title: 'Clean Storefront Hierarchy',
        detail:
          'Organised sections with clear typography and spacing so shoppers can scan collections without visual clutter.',
      },
      {
        title: 'Mobile-First Responsiveness',
        detail:
          'Designed layouts and touch targets to feel natural on phones, where local retail discovery frequently begins.',
      },
      {
        title: 'Consistent Brand Presentation',
        detail:
          'Balanced colour and visual framing aligned with The Brand Threads retail identity.',
      },
      {
        title: 'Direct Browsing Flow',
        detail:
          'Reduced friction between landing on the homepage and exploring featured clothing lines and store details.',
      },
    ],
    technologyNotes: [
      'Responsive HTML/CSS & Modern Web Standards',
      'Mobile-First Fluid Layout System',
      'Optimized Web Asset Delivery',
    ],
    outcomeFacts: [
      'Live public website accessible at thebrandthreads.in',
      'Responsive experience across desktop (1440px) and mobile (390px) viewports',
      'Clear presentation of menswear and export surplus collections',
      'Verified reachable storefront included in the MITHOS live client portfolio',
    ],
    calculatorServiceId: 'static-website',
  },
  'eden-and-thread': {
    slug: 'eden-and-thread',
    businessIntro:
      'Eden & Thread is a fashion and lifestyle brand positioned around style woven into everyday life, requiring an elevated digital home that reflects its visual sensibility.',
    objectives: [
      'Establish a cohesive online brand presence for Eden & Thread',
      'Highlight fashion and lifestyle pieces with strong editorial framing',
      'Ensure smooth, responsive browsing across mobile and desktop devices',
    ],
    servicesProvided: [
      'Website Design & Development',
      'Editorial Visual Framing',
      'Responsive Frontend Implementation',
    ],
    websiteType: 'Dynamic Brand Website',
    deliverables: [
      'Custom responsive fashion & lifestyle website',
      'Desktop and mobile optimized browsing experience',
      'Refined editorial visual hierarchy',
      'Live public website deployment',
    ],
    challenge:
      'Fashion and lifestyle labels depend heavily on presentation and atmosphere. Eden & Thread needed a website that puts visual storytelling first while keeping navigation clear and comfortable across different screen sizes.',
    solutionPoints: [
      {
        title: 'Editorial Visual Direction',
        detail:
          'Built generous breathing room and strong typographic contrast so apparel photography takes centre stage.',
      },
      {
        title: 'Cross-Device Refinement',
        detail:
          'Verified layout framing across desktop and mobile screenshots to preserve balance on every viewport.',
      },
      {
        title: 'Intuitive Brand Storytelling',
        detail:
          'Structured the page flow to introduce the brand identity before guiding visitors deeper into featured pieces.',
      },
      {
        title: 'Scalable Foundation',
        detail:
          'Delivered a clean live web presence ready for future collection updates and brand growth.',
      },
    ],
    technologyNotes: [
      'Responsive Modern Web Architecture',
      'Mobile-First Adaptive Layouts',
      'Live HTTPS Web Deployment',
    ],
    outcomeFacts: [
      'Live public website accessible at edenandthread.com',
      'Editorial responsive experience verified on desktop and mobile viewports',
      'Dedicated digital storefront showcasing fashion and lifestyle offerings',
      'Verified reachable brand website included in the MITHOS client portfolio',
    ],
    calculatorServiceId: 'dynamic-website',
  },
};

export function getAllCaseStudies(): FullCaseStudy[] {
  return getClientProjects()
    .filter((project) => Boolean(caseStudyDetails[project.slug]))
    .map((project) => ({
      project,
      detail: caseStudyDetails[project.slug],
    }));
}

export function getCaseStudyBySlug(slug: string): FullCaseStudy | null {
  const project = getClientProjects().find((p) => p.slug === slug);
  const detail = caseStudyDetails[slug];
  if (!project || !detail) return null;
  return { project, detail };
}
