# Customer Testimonials Guide

MITHOS never displays fabricated customer reviews. The production testimonials array in `src/data/testimonials.ts` is intentionally empty (`[]`), and the homepage section automatically hides itself until genuine approved feedback is added.

## How to Add a Real Testimonial
Open `src/data/testimonials.ts` and add an object to `testimonials`:

```ts
export const testimonials: TestimonialEntry[] = [
  {
    id: 'client-unique-id',
    customerName: 'Real Client Name',
    businessName: 'Business Name',
    designation: 'Owner', // optional
    testimonial: 'Exact quoted feedback approved by the client.',
    rating: 5, // optional (1-5) — include ONLY if client supplied it
    image: '/portfolio/clients/avatar.webp', // optional, authorized only
    projectSlug: 'the-brand-threads', // optional link to case study
    service: 'Static Website',
    date: '2026-12-26',
    approved: true,
    permissionToPublish: true,
  },
];
```

Both `approved: true` and `permissionToPublish: true` are required before a testimonial renders publicly.
- **1 approved testimonial**: renders as a single clean featured card (no carousel arrows).
- **2+ approved testimonials**: automatically enables the accessible carousel with navigation buttons and dots.
