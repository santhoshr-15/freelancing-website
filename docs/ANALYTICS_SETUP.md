# Analytics & Lead Tracking Setup

The analytics adapter (`src/scripts/analytics.ts`) is **disabled by default** and safely does nothing until you configure environment variables.

## Optional Environment Variables
Add these in your Cloudflare Workers build settings (or local `.env`, never commit `.env`):

```env
PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_CF_WEB_ANALYTICS_TOKEN=your_cloudflare_token
```

## Privacy & Consent
- The consent banner (`src/components/ui/ConsentBanner.astro`) only appears when at least one analytics ID is configured.
- External analytics scripts load **only after** a visitor clicks **"Allow Analytics"**.
- Only allow-listed non-PII parameters (`service_id`, `project_id`, `page_path`, `button_location`, `device_category`, `estimate_range`, UTM fields) are emitted.
- Names, emails, phone numbers, free-text project notes, and full WhatsApp messages are **never** sent to analytics.

## CSP Note
If you activate GA4 or Cloudflare Web Analytics in production, review `public/_headers` and add only the specific origins required (e.g., `https://www.googletagmanager.com`, `https://www.google-analytics.com`, `https://static.cloudflareinsights.com`, `https://cloudflareinsights.com`) before deploying.

## Google Search Console
After deploying, verify your site in Google Search Console and submit:
`https://mithos.webcrew.workers.dev/sitemap-index.xml`
