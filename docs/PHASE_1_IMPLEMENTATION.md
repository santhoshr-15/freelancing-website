# MITHOS — Phase 1 Customer Acquisition Upgrade

This document summarizes the five Phase 1 features implemented in the existing MITHOS Astro website while preserving its dark luxury design system, animations, Midnight Hero, and static-site Cloudflare Workers architecture.

## Implemented Features

1. **Instant Price Calculator** (`#calculator`)
   - Files: `src/components/sections/PriceCalculator.astro`, `src/config/calculator.ts`, `src/scripts/calculator.ts`, `src/styles/calculator.css`
   - Reads confirmed Static (`₹5,000`) and Dynamic (`₹10,000+`) base prices directly from `src/config/pricing.ts`.
   - Proposed rates are marked `approved: false` and display `"Custom quotation required"` until approved (never calculated as `₹0`).
   - Supports conditional questions, extra pages stepper/slider, backend-feature upgrade prompts, live animated total, copy summary, print/PDF quotation, WhatsApp prefill, and `#contact` enquiry form prefill.

2. **Detailed Client Case Studies** (`/work/the-brand-threads/`, `/work/eden-and-thread/`)
   - Files: `src/data/caseStudies.ts`, `src/pages/work/[slug].astro`, `src/components/case-studies/*.astro`
   - Reuses real client data and WebP screenshots from `src/data/projects.ts` and `public/portfolio/client-projects/`.
   - Includes Desktop/Mobile/Full-Page interactive gallery with accessible zoom lightbox, factual deliverables (zero fabricated metrics), optional approved testimonial slot, and conversion CTAs.

3. **Customer Testimonials System**
   - Files: `src/data/testimonials.ts`, `src/components/sections/TestimonialsSection.astro`, `src/styles/testimonials.css`
   - Production array is intentionally empty (`[]`) until genuine approved reviews are added. The section hides automatically in production until then.

4. **Lead Tracking, Analytics & Privacy**
   - Files: `src/scripts/analytics.ts`, `src/components/ui/ConsentBanner.astro`, `src/pages/privacy.astro`, `.env.example`
   - Safe no-op adapter when unconfigured. Supports optional GA4 & Cloudflare Web Analytics behind explicit consent.
   - Strict non-PII allow-list prevents sending names, emails, phone numbers, free-text notes, or full WhatsApp messages.
   - Adds best-effort UTM/source attribution and calculator summary to Web3Forms enquiries.

5. **Dedicated Service Page Enhancements**
   - Files: `src/data/serviceGuides.ts`, `src/pages/services/[slug].astro`, `src/components/service-demos/*.astro`
   - Preserves all 4 existing slugs and adds 5 dedicated pages: `static-website`, `dynamic-website`, `ecommerce-development`, `business-automation`, `website-redesign`.
   - Includes Service + BreadcrumbList JSON-LD schemas, accessible Services dropdown in `Navbar.astro`, and lightweight interactive sample demos with zero paid APIs.

## Lead Management Workflow Statuses

Track incoming enquiries from Web3Forms using these stages:
- New Enquiry
- Contacted
- Qualified
- Quotation Sent
- Negotiation
- Converted
- Lost
