/**
 * ============================================================
 * CENTRALIZED PRIVACY-FIRST ANALYTICS & ATTRIBUTION ADAPTER
 * ============================================================
 * - Zero external dependencies.
 * - Safe no-op when no analytics provider is configured or when
 *   blocked by ad blockers / network issues.
 * - Never sends PII (names, emails, phones, free-text notes,
 *   full WhatsApp messages, or unfiltered query strings).
 * - Waits for explicit user consent before sending GA4 events.
 * ============================================================
 */

export type AnalyticsEventName =
  | 'page_view'
  | 'service_view'
  | 'service_select'
  | 'portfolio_view'
  | 'project_preview'
  | 'case_study_view'
  | 'live_project_click'
  | 'pricing_view'
  | 'pricing_select'
  | 'pricing_category_view'
  | 'package_selected'
  | 'estimate_requested'
  | 'generate_lead'
  | 'calculator_start'
  | 'calculator_feature_select'
  | 'calculator_complete'
  | 'quotation_copy'
  | 'quotation_download'
  | 'quotation_request'
  | 'contact_form_start'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'whatsapp_click'
  | 'email_click'
  | 'faq_open';

export interface AttributionData {
  leadSource: string;
  referringPage: string;
  campaignSource: string;
  campaignMedium: string;
  campaignName: string;
  landingPage: string;
}

const CONSENT_KEY = 'mithos_analytics_consent';
const ATTRIBUTION_KEY = 'mithos_attribution';

// Allow-listed non-sensitive parameter keys only
const ALLOWED_PARAM_KEYS = new Set([
  'service_category',
  'service_id',
  'project_id',
  'page_path',
  'button_location',
  'device_category',
  'estimate_range',
  'campaign_source',
  'campaign_medium',
  'campaign_name',
  'lead_source',
  'faq_index',
  'action_type',
  'addon_id',
  'status',
]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __mithosAnalyticsPageViewSent?: string;
    __mithosAnalyticsConfig?: {
      ga4MeasurementId?: string;
      cfToken?: string;
    };
  }
}

export function getDeviceCategory(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export function getConsentStatus(): 'granted' | 'denied' | 'unset' {
  if (typeof window === 'undefined') return 'unset';
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === 'granted' || val === 'denied') return val;
  } catch {
    // Storage may be unavailable in strict private browsing
  }
  return 'unset';
}

export function setConsentStatus(status: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, status);
  } catch {
    // Ignore storage errors
  }
  if (status === 'granted') {
    loadConfiguredProviders();
    trackPageView();
  }
}

function classifyLeadSource(
  utmSource: string,
  referrer: string
): string {
  const s = utmSource.toLowerCase();
  if (s.includes('google')) return 'Google Search';
  if (s.includes('instagram') || s === 'ig') return 'Instagram';
  if (s.includes('linkedin')) return 'LinkedIn';
  if (s.includes('whatsapp') || s === 'wa') return 'WhatsApp';
  if (utmSource) return utmSource;

  if (!referrer) return 'Direct';
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (host === window.location.hostname) return 'Internal';
    if (host.includes('google.')) return 'Google Search';
    if (host.includes('bing.')) return 'Bing Search';
    if (host.includes('instagram.')) return 'Instagram';
    if (host.includes('linkedin.')) return 'LinkedIn';
    if (host.includes('whatsapp.') || host.includes('wa.me')) return 'WhatsApp';
    if (host.includes('facebook.')) return 'Facebook';
    return `Referral (${host})`;
  } catch {
    return 'Direct';
  }
}

export function captureAttribution(): AttributionData {
  const fallback: AttributionData = {
    leadSource: 'Direct',
    referringPage: '',
    campaignSource: '',
    campaignMedium: '',
    campaignName: '',
    landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
  };
  if (typeof window === 'undefined') return fallback;

  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const params = new URLSearchParams(window.location.search);
    const utmSource = (params.get('utm_source') || '').trim().slice(0, 80);
    const utmMedium = (params.get('utm_medium') || '').trim().slice(0, 80);
    const utmCampaign = (params.get('utm_campaign') || '').trim().slice(0, 80);

    // If new UTM params exist, refresh attribution for this session
    if (utmSource || utmMedium || utmCampaign || !existingRaw) {
      const ref = document.referrer || '';
      const data: AttributionData = {
        leadSource: classifyLeadSource(utmSource, ref),
        referringPage: ref ? ref.split('?')[0].slice(0, 200) : '',
        campaignSource: utmSource,
        campaignMedium: utmMedium,
        campaignName: utmCampaign,
        landingPage: window.location.pathname,
      };
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
      return data;
    }

    return JSON.parse(existingRaw) as AttributionData;
  } catch {
    return fallback;
  }
}

export function getStoredAttribution(): AttributionData {
  return captureAttribution();
}

function sanitizeParams(
  raw?: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    device_category: getDeviceCategory(),
  };

  if (!raw) return clean;
  for (const [key, value] of Object.entries(raw)) {
    if (!ALLOWED_PARAM_KEYS.has(key) || value === undefined || value === '') {
      continue;
    }
    clean[key] =
      typeof value === 'string' ? value.slice(0, 120) : value;
  }
  return clean;
}

function getProviders(): { ga4Id: string; cfToken: string } {
  if (typeof document === 'undefined') return { ga4Id: '', cfToken: '' };
  const root = document.documentElement;
  const ga4Id = (root.dataset.ga4Id || '').trim();
  const cfToken = (root.dataset.cfToken || '').trim();
  return { ga4Id, cfToken };
}

export function hasConfiguredAnalytics(): boolean {
  const { ga4Id, cfToken } = getProviders();
  return Boolean(ga4Id || cfToken);
}

let providersLoaded = false;

export function loadConfiguredProviders(): void {
  if (typeof window === 'undefined' || providersLoaded) return;
  if (getConsentStatus() !== 'granted') return;

  const { ga4Id, cfToken } = getProviders();

  if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, {
      anonymize_ip: true,
      send_page_view: false, // Sent manually with dedup guard
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    script.referrerPolicy = 'strict-origin-when-cross-origin';
    document.head.appendChild(script);
  }

  if (cfToken && /^[a-z0-9]+$/i.test(cfToken)) {
    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    script.setAttribute('data-cf-beacon', JSON.stringify({ token: cfToken }));
    document.head.appendChild(script);
  }

  providersLoaded = true;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined') return;
  try {
    const safeParams = sanitizeParams(params);
    const { ga4Id } = getProviders();

    // Only dispatch externally when a provider is configured AND consent is granted
    if (ga4Id && getConsentStatus() === 'granted' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, safeParams);
    }

    // Dispatch local CustomEvent for debugging / automated test inspection (no PII)
    window.dispatchEvent(
      new CustomEvent('mithos:analytics', {
        detail: { event: eventName, params: safeParams },
      })
    );
  } catch {
    // Analytics must never break site functionality
  }
}

export function trackPageView(): void {
  if (typeof window === 'undefined') return;
  const path = window.location.pathname;
  if (window.__mithosAnalyticsPageViewSent === path) return;
  window.__mithosAnalyticsPageViewSent = path;

  const attr = captureAttribution();
  trackEvent('page_view', {
    page_path: path,
    lead_source: attr.leadSource,
    campaign_source: attr.campaignSource,
    campaign_medium: attr.campaignMedium,
    campaign_name: attr.campaignName,
  });
}

let globalsBound = false;

export function initAnalytics(): void {
  if (typeof window === 'undefined') return;
  captureAttribution();

  if (getConsentStatus() === 'granted') {
    loadConfiguredProviders();
  }

  trackPageView();

  if (globalsBound) return;
  globalsBound = true;

  // Delegated non-PII interaction listeners
  document.addEventListener('click', (ev) => {
    const target = (ev.target as Element | null)?.closest<HTMLElement>('a, button');
    if (!target) return;

    const href = target.getAttribute('href') || '';
    if (href.includes('wa.me/')) {
      trackEvent('whatsapp_click', {
        button_location: target.dataset.trackLocation || 'general',
      });
    } else if (href.startsWith('mailto:')) {
      trackEvent('email_click', {
        button_location: target.dataset.trackLocation || 'general',
      });
    } else if (target.dataset.trackLive === 'true') {
      trackEvent('live_project_click', {
        project_id: target.dataset.projectId || 'unknown',
      });
    } else if (target.dataset.selectService) {
      trackEvent('service_select', {
        service_category: target.dataset.selectService,
        button_location: target.dataset.trackLocation || 'cta',
      });
    }
  });

  // Track FAQ opens once per toggle
  document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((details, idx) => {
    details.addEventListener('toggle', () => {
      if (details.open) {
        trackEvent('faq_open', { faq_index: idx + 1 });
      }
    });
  });

  // Section impression tracking (single-fire per element)
  if ('IntersectionObserver' in window) {
    const sectionMap: Array<[string, AnalyticsEventName]> = [
      ['#our-work', 'portfolio_view'],
      ['#pricing', 'pricing_view'],
      ['#services', 'service_view'],
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = sectionMap.find(([sel]) => entry.target.matches(sel));
          if (match) {
            trackEvent(match[1], { page_path: window.location.pathname });
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );
    sectionMap.forEach(([sel]) => {
      const el = document.querySelector(sel);
      if (el) observer.observe(el);
    });
  }
}
