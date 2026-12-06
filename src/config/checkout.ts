/**
 * Public Waffo hosted-checkout details for HVAC Calculators Monthly.
 * Override the URL with NEXT_PUBLIC_WAFFO_CHECKOUT_URL if the live product link changes.
 * Never put API keys or webhook secrets here.
 */
const DEFAULT_CHECKOUT_URL =
  "https://pancake.waffo.ai/store/praxora-mqxtwuna/product/PROD_6xrJ40PUa52HqsaUDliIdi?type=subscription&currency=USD";

export const checkoutConfig = {
  productName: "HVAC Calculators Monthly",
  productId: "PROD_6xrJ40PUa52HqsaUDliIdi",
  priceLabel: "$49.90",
  priceAmount: 49.9,
  currency: "USD",
  interval: "month",
  billingSummary: "$49.90 USD per month, auto-renewing. No free trial.",
  get checkoutUrl() {
    const fromEnv = process.env.NEXT_PUBLIC_WAFFO_CHECKOUT_URL?.trim();
    return fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_CHECKOUT_URL;
  },
} as const;
