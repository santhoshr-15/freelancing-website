# Deployment Guide

## 1. Local Verification
```bash
npm ci
npm run build
node --test tests/calculator.test.mjs
npm run preview
```

`npm run build` runs `astro build && node scripts/check-build.mjs`, which verifies all sitemap URLs, canonical tags, single `<h1>`, unique `<title>`, `404.html` noindex, and strict CSP header rules.

## 2. Environment Variables (Cloudflare Workers)
Configure these public build-time values in Cloudflare:
- `PUBLIC_WEB3FORMS_ACCESS_KEY`
- `PUBLIC_BUSINESS_EMAIL`
- `PUBLIC_WHATSAPP_NUMBER`
- `PUBLIC_GA4_MEASUREMENT_ID` *(optional)*
- `PUBLIC_CF_WEB_ANALYTICS_TOKEN` *(optional)*

Never store private API secrets in `PUBLIC_` variables.

## 3. Deploy Static Output
Deploy the generated `dist/` folder including `dist/_headers` using your existing Cloudflare Workers static assets setup.

## 4. Post-Deploy Checks
1. Verify homepage, `/work/`, `/work/the-brand-threads/`, `/work/eden-and-thread/`, `/services/web-design/`, `/services/ai-agent-development/`, and `/privacy/`.
2. Test calculator interaction and verify "Request Final Quote" prefills the contact form.
3. Submit one real test enquiry to confirm Web3Forms delivery.
4. Confirm security headers in browser DevTools Network tab.
