import { origin } from './origin.mjs';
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
const ga4MeasurementId = (import.meta.env.PUBLIC_GA4_MEASUREMENT_ID ?? '').trim();
const cfWebAnalyticsToken = (import.meta.env.PUBLIC_CF_WEB_ANALYTICS_TOKEN ?? '').trim();

export const siteConfig = {
  // Official business brand name
  brandName: 'MITHOS',

  // Tagline used in metadata and footer
  tagline: 'A freelance web design team in Chennai building websites, AI agents, logos and banners for small businesses.',

  // Production site URL
  url: origin,

  /**
   * Optional build-time analytics configuration.
   * When left empty, no external analytics scripts load.
   */
  analytics: {
    ga4MeasurementId,
    cfWebAnalyticsToken,
  },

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
    title: 'Freelance Web Design & Development in Chennai | MITHOS',
    description:
      'Get a custom business website from ₹5,000 with MITHOS in Chennai. Explore client work, compare static and dynamic websites, or request a quote for AI automation.',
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
