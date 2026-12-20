/**
 * ============================================================
 * CENTRALIZED BUSINESS CONFIGURATION
 * Edit your brand name, contact details, and site metadata here.
 * ============================================================
 */
export const siteConfig = {
  // 👇 CUSTOMIZE: Replace with your final business / agency name
  brandName: '[BRAND NAME]',

  // Tagline used in metadata and footer
  tagline: 'Digital Design, Websites & Intelligent AI Solutions',

  // 👇 CUSTOMIZE: Update when connecting your production domain
  url: 'https://example.com',

  /**
   * 👇 CUSTOMIZE: Business contact channels
   * Leave whatsappNumber empty ('') until ready; use international format
   * without '+' or spaces (e.g. '919876543210') so wa.me links work directly.
   */
  contact: {
    whatsappNumber: '',
    whatsappDisplay: 'Configure WhatsApp Number',
    email: '',
    emailDisplay: 'Configure Business Email',
    availability: 'Open for new digital projects',
  },

  // Single-page flagship navigation links
  navigation: [
    { label: 'Home', href: '/#home', sectionId: 'home' },
    { label: 'Services', href: '/#services', sectionId: 'services' },
    { label: 'Process', href: '/#process', sectionId: 'process' },
    { label: 'Pricing', href: '/#pricing', sectionId: 'pricing' },
    { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
    { label: 'Contact', href: '/#contact', sectionId: 'contact' },
  ],

  seo: {
    title: '[BRAND NAME] — Creative Websites, AI Agents & Digital Design',
    description:
      'Premium freelance digital services: custom static & dynamic websites starting at ₹5,000, intelligent AI agent development, banner design, and distinctive logo design.',
    keywords: [
      'Website Design',
      'Static Website',
      'Dynamic Website',
      'AI Agent Development',
      'Banner Design',
      'Logo Design',
      'Business Automation',
      'Freelance Digital Services',
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body?: string): string | null {
  const email = siteConfig.contact.email.trim();
  if (!email) return null;
  const params = new URLSearchParams({ subject });
  if (body) params.set('body', body);
  return `mailto:${email}?${params.toString()}`;
}
