import { PRICING_PLANS, type PricingPlan } from "~/models/pricing.model";
import { createCheckoutRepository } from "~/services/checkout.repository";
import type { ICheckoutRepository } from "~/services/contracts";
import { useAuthStore } from "~/stores/auth.store";

/**
 * ViewModel for the Pricing page.
 *
 * Supplies immutable subscription plans and coordinates authenticated checkout
 * initiation with external payment gateway redirection.
 *
 * @param checkoutRepository - Injectable checkout repository (DIP).
 */
export function usePricingViewModel(
   checkoutRepository: ICheckoutRepository = createCheckoutRepository(),
) {
   const authStore = useAuthStore();

   /** Immutable catalog of subscription plans rendered as pricing cards. */
   const plans: readonly PricingPlan[] = PRICING_PLANS;

   /** ID of the plan currently being checked out, or `null` when idle. */
   const activeCheckoutPlanId = ref<string | null>(null);

   /** Human-readable error message shown if checkout fails. */
   const errorMessage = ref<string | null>(null);

   /**
    * Initiates subscription checkout for the selected plan.
    * Redirects unauthenticated visitors to `/login` before calling the API.
    *
    * @param plan - The pricing plan chosen by the user.
    */
   async function startCheckout(plan: PricingPlan): Promise<void> {
      errorMessage.value = null;

      if (!authStore.isAuthenticated) {
         await navigateTo("/login");
         return;
      }

      activeCheckoutPlanId.value = plan.id;
      try {
         const response = await checkoutRepository.createCheckout(plan.priceAmount);
         if (import.meta.client && response.payment_url) {
            window.location.href = response.payment_url;
         }
      } catch {
         errorMessage.value = "Unable to start checkout right now. Please sign in again or retry.";
      } finally {
         activeCheckoutPlanId.value = null;
      }
   }

   return {
      plans,
      activeCheckoutPlanId,
      errorMessage,
      startCheckout,
   };
}
