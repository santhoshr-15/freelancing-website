# MITHOS — Websites, AI Agents & Creative Design

A high-performance, animation-rich freelance digital services website built with **Astro**, **Tailwind CSS**, self-hosted variable typography, and optimized inline HTML5 video demonstrations.

## Services Highlighted

- **Website Design & Development** — Static websites (starting at `₹5,000`) and Dynamic websites (starting at `₹10,000+`)
- **AI Agent Development** — Chatbots, voice agents, support automation, booking and lead workflows
- **Banner Design** — Promotional creatives, social media banners, posters, and product advertisements
- **Logo Design** — Custom marks, typography logos, vector tracing, and brand identity

## Key Features

- **Midnight Hero with 4 Live Service Cards** (`src/components/Midnight/MidnightHero.astro`)
  - Four overlapping, tilted service cards (**Websites**, **AI Agents**, **Banners**, **Logos**) with independently looping, muted, optimized inline WebM/MP4 videos and WebP posters.
- **Animated Services Marquee** (`src/components/sections/ServicesMarquee.astro`)
  - Seamless infinite outlined ticker with gradient hover fills and an accessible pause/resume toggle.
- **Service Toss Interactive Showcase** (`src/components/ServiceToss/ServiceToss.astro`)
  - Custom animated character artwork with wrist/head gestures, ballistic Web Animations card throws, replay button, and reduced-motion support.
- **Interactive Website Solutions Comparison** (`src/components/sections/WebsiteSolutionsSection.astro`)
  - Sliding pill toggle comparing **Static Website** (`16:9` café demo) and **Dynamic Website** (`16:9` sneaker e-commerce demo) with `IntersectionObserver` viewport pause/resume and a discreet opaque play/pause button.
- **Floating Islands Studio Journey** (`src/components/Journey/Journey.astro`)
  - Six-stage lazy-loaded interactive process map (`Discuss`, `Plan`, `Design`, `Develop`, `Refine`, `Launch`) with animated guide character, dialogues, replay, and pause controls.
- **Transparent Pricing** (`src/components/sections/PricingSection.astro`)
  - Static (`₹5,000`) and Dynamic (`₹10,000+`, Most Popular) plans with animated counters, custom-quote service links, and clear quotation disclaimers.
- **Our Work Portfolio & Concept Showcase** (`src/components/sections/OurWorkPreview.astro`, `src/pages/work/index.astro`, `src/data/projects.ts`)
  - Two completed live client websites (**The Brand Threads** & **Eden & Thread**) plus 11 categorised website concepts across Dental & Healthcare, Wedding Halls, Café & Coffee, Fashion & Clothing, and Construction.
  - Real desktop (`1440×900`), full-page, and mobile (`390×844`) WebP screenshots captured directly from the live URLs via `scripts/capture-portfolio.mjs`.
  - Dynamic category and industry filtering, desktop hover full-page scroll previews, and a Desktop/Mobile project detail modal with dynamic enquiry prefill.
- **Why Choose Us & Accessible FAQ**
  - Divided benefit rows and 12 accessible expandable FAQ items.
- **Project Enquiry Form** (`src/components/sections/ContactSection.astro`)
  - Interactive service chips, floating labels, client-side validation, stale-summary clearing, copy-to-clipboard summary, and optional prefilled WhatsApp enquiry links.
- **Performance Optimizations** (`src/styles/responsive.css`, `src/scripts/motion.ts`)
  - Self-hosted WOFF2 fonts (shared Montserrat cache), lazy-loaded below-the-fold Journey JS & artwork, batched `requestAnimationFrame` pointer handling, offscreen/background animation pausing, and reduced-motion accessibility.

## Tech Stack

- [Astro](https://astro.build/) `7.5.2` (Static Site Generation)
- [Tailwind CSS](https://tailwindcss.com/) `4.3.5`
- TypeScript `6.0.3`
- Native Web Animations API, `IntersectionObserver`, and HTML5 `<video>`
- Self-hosted fonts: **Sora**, **Manrope**, and **Montserrat**

## Project Structure

```text
├── public/
│   ├── cafe/                # Static reference WebP images
│   ├── journey/             # Floating Islands artwork & publish animation assets
│   ├── midnight/            # Hero sprite sheet, font, and 4 optimized card video sets
│   ├── portfolio/           # Real client & concept WebP screenshots (desktop/fullpage/mobile)
│   ├── solutions/           # 16:9 Static & Dynamic website demonstration MP4s + posters
│   ├── favicon.svg
│   └── _headers             # Cloudflare static asset policies
├── src/
│   ├── components/
│   │   ├── Journey/         # Six-stage interactive process map + lazy loader
│   │   ├── Midnight/        # Hero header, headline, and 4 live video service cards
│   │   ├── ServiceToss/     # Animated character toss showcase & rhythm CSS
│   │   ├── layout/          # SEO & Footer
│   │   ├── navigation/      # Secondary page navbar
│   │   ├── sections/        # Marquee, Solutions, Pricing, Why Us, FAQ, Contact
│   │   └── ui/              # Brand logo & custom cursor
│   ├── config/
│   │   ├── origin.mjs       # Production origin for sitemap, robots and canonical URLs
│   │   ├── pricing.ts       # Editable starting prices & plan features
│   │   └── site.ts          # Editable brand name, WhatsApp number, email, SEO
│   ├── data/                # Portfolio projects, services, marquee items, process copy, benefits, FAQs
│   ├── layouts/             # BaseLayout
│   ├── pages/               # Home, Privacy Policy, and Custom 404
│   ├── scripts/             # Batched motion & interaction engine
│   └── styles/              # Tokens, global styles, and mobile/GPU responsive CSS
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Customization

1. **Brand details, WhatsApp number, email & site URL:** edit `src/config/site.ts`.
2. **Portfolio projects & concepts:** edit `src/data/projects.ts` and re-run `node scripts/capture-portfolio.mjs` to refresh screenshots.
3. **Starting prices & example feature lists:** edit `src/config/pricing.ts`.
4. **FAQs, marquee labels, benefits & process copy:** edit `src/data/`.

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build static production site into dist/
npm run build
```

## License

Font licenses are preserved inside `licenses/`.

## Publishing changes

- Edit service copy in `src/data/serviceGuides.ts`. The service page template and footer use the same slugs.
- The hero video lifecycle lives in `src/scripts/media/hero.ts`. Keep poster images available for reduced motion and data saving.
- Run `npm ci` and `npm run build`. The build runs `scripts/check-build.mjs` on the generated pages. Deploy the full dist folder including _headers.
- Configure public contact values in the Cloudflare build settings using .env.example. PUBLIC_ values can be read by visitors. Never store private credentials there.
- After deployment verify the enquiry flow and response headers on the deployed origin. Submit /sitemap-index.xml in Google Search Console.

## Phase 1 Customer Acquisition Upgrade

- [Phase 1 Implementation Overview](docs/PHASE_1_IMPLEMENTATION.md)
- [Pricing Configuration Guide](docs/PRICING_CONFIGURATION.md)
- [Customer Testimonials Guide](docs/TESTIMONIALS_GUIDE.md)
- [Analytics & Lead Tracking Setup](docs/ANALYTICS_SETUP.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
