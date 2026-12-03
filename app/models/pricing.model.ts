/**
 * Subscription pricing plan definition displayed on the Pricing page.
 */
export interface PricingPlan {
   readonly id: string;
   readonly name: string;
   readonly subtitle: string;
   readonly priceAmount: number;
   readonly formattedPrice: string;
   readonly billingInterval: string;
   readonly features: readonly string[];
   readonly variant: "secondary" | "primary";
}

/**
 * Request payload sent to `/api/checkout`.
 */
export interface CheckoutRequest {
   readonly payment_total: number;
   readonly payment_status: "PENDING";
}

/**
 * Checkout response payload containing the external payment gateway redirect URL.
 */
export interface CheckoutResponse {
   readonly payment_url: string;
}

/**
 * Immutable catalog of subscription plans available in ReplicateKit.
 */
export const PRICING_PLANS: readonly PricingPlan[] = Object.freeze([
   {
      id: "basic",
      name: "Basic Plan",
      subtitle: "Suitable for new team",
      priceAmount: 2000,
      formattedPrice: "IDR 2,000",
      billingInterval: "/month",
      variant: "secondary",
      features: [
         "Customizable layers",
         "Official documentation",
         "SVG icons",
         "SVG illustrations",
         "Pre-built design screen",
      ],
   },
   {
      id: "gold",
      name: "Gold Plan",
      subtitle: "Suitable for big company",
      priceAmount: 9000,
      formattedPrice: "IDR 9,000",
      billingInterval: "/month",
      variant: "primary",
      features: [
         "Customizable layers",
         "Official documentation",
         "SVG icons",
         "SVG illustrations",
         "Pre-built design screen",
         "Coded template",
         "Support 24/7",
         "Private designer group",
         "Unlock cloning app",
      ],
   },
]);
