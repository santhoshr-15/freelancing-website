# Pricing Configuration Guide

## Confirmed Base Prices
Edit `src/config/pricing.ts` to update the confirmed starting prices for:
- **Static Website** (`priceAmount: 5000`)
- **Dynamic Website** (`priceAmount: 10000`)

The Instant Price Calculator (`src/config/calculator.ts`) imports these values automatically so you never have to update them in two places.

## Approving Proposed Add-on & Service Prices
Inside `src/config/calculator.ts`, every proposed service, add-on, and extra-page rate has an `approved` boolean flag:

```ts
export const extraPagePricing = {
  pricePerPage: 750,
  approved: false, // Change to true once you approve this rate
  minPages: 1,
  maxPages: 25,
};
```

- When `approved: false`, visitors see **"Custom quotation required"** and unknown prices are never counted as `₹0`.
- When you flip `approved: true`, the rate is immediately included in live INR calculations using `Intl.NumberFormat('en-IN')`.

## Adding a New Service or Add-on
1. Add the entry to `calculatorServices` or `calculatorAddons` in `src/config/calculator.ts`.
2. Specify `compatibleServices` so it only shows where relevant.
3. Set `requiresBackend: true` if selecting it on a Static Website should display the Dynamic upgrade recommendation.
4. Run `npm run build` and `node --test tests/calculator.test.mjs` to verify.
