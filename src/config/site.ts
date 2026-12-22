/**
 * ============================================================
 * CENTRALIZED BUSINESS CONFIGURATION
 * Environment variables are injected at build time from
 * Cloudflare Workers / local .env (never commit .env files).
 * ============================================================
 */
const web3formsAccessKey = (import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY ?? '').trim();
const businessEmail = (import.meta.env.PUBLIC_BUSINESS_EMAIL ?? '').trim();
const whatsappNumber = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').trim();

export const siteConfig = {
  // Official business brand name
  brandName: 'MITHOS',

  // Tagline used in metadata and footer
  tagline: 'Digital Design, Websites & Intelligent AI Solutions',

  // Production site URL
  url: 'https://mithos.webcrew.workers.dev',

  /**
   * Public build-time contact configuration.
   * WhatsApp messages only — never render the business phone number as text
   * and never create tel: / Call Now links.
   */
  contact: {
    web3formsAccessKey,
    whatsappNumber,
    whatsappNote: 'WhatsApp messages only. No calls, please.',
    email: businessEmail,
    availability: 'Open for new digital projects',
  },

  // Single-page flagship navigation links + dedicated /work portfolio page
  navigation: [
    { label: 'Services', href: '/#services', sectionId: 'services' },
    { label: 'Our Work', href: '/work', sectionId: 'work' },
    { label: 'Process', href: '/#process', sectionId: 'process' },
    { label: 'Pricing', href: '/#pricing', sectionId: 'pricing' },
    { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
  ],

  seo: {
    title: 'MITHOS — Websites, AI Agents & Creative Design',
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
