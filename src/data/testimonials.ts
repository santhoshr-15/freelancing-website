/**
 * ============================================================
 * CENTRALIZED CUSTOMER TESTIMONIALS DATA
 * ============================================================
 * IMPORTANT: Only genuine, approved customer testimonials with
 * explicit permissionToPublish = true are rendered in production.
 *
 * When this array is empty, TestimonialsSection automatically
 * hides itself on the live website.
 *
 * See docs/TESTIMONIALS_GUIDE.md for instructions on adding
 * real customer reviews.
 * ============================================================
 */

export interface TestimonialEntry {
  id: string;
  customerName: string;
  businessName: string;
  designation?: string;
  testimonial: string;
  /** Optional rating (1–5) — ONLY include when explicitly supplied by client */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Optional authorized client photo or logo path */
  image?: string;
  /** Optional matching slug in src/data/caseStudies.ts */
  projectSlug?: string;
  service: string;
  date: string;
  approved: boolean;
  permissionToPublish: boolean;
}

/**
 * Production testimonials list.
 * Kept empty until verified, approved client feedback is collected.
 */
export const testimonials: TestimonialEntry[] = [];

export function getApprovedTestimonials(): TestimonialEntry[] {
  return testimonials.filter(
    (item) => item.approved && item.permissionToPublish && item.testimonial.trim().length > 0
  );
}

export function getTestimonialForProject(slug: string): TestimonialEntry | null {
  return (
    getApprovedTestimonials().find((item) => item.projectSlug === slug) ?? null
  );
}
