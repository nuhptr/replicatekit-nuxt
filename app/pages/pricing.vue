<script setup lang="ts">
import { usePricingViewModel } from "~/viewmodels/pricing.viewmodel";

/**
 * Subscription pricing route (`/pricing`) binding `usePricingViewModel` to `PricingCard` items.
 */
useSeoMeta({
   title: "Pricing — ReplicateKit",
   description: "Friendly pricing for high-quality UI kits and design systems.",
});

const { plans, activeCheckoutPlanId, errorMessage, startCheckout } = usePricingViewModel();
</script>

<template>
   <main class="relative overflow-hidden bg-white">
      <div class="mx-auto">
         <div class="flex w-full flex-col items-center sm:justify-center sm:pt-0">
            <div class="mx-auto mt-10 w-full p-5 md:max-w-7xl">
               <h1 class="mb-4 text-center text-5xl leading-snug! font-bold text-gray-900">
                  Friendly Pricing, <br class="lg:mb-2" />
                  High Quality Design
               </h1>
               <p class="mb-2 text-center text-lg text-gray-500">
                  Working faster and better than before
               </p>
            </div>

            <div v-if="errorMessage" class="mx-auto w-full px-5 md:max-w-4xl">
               <div
                  role="alert"
                  aria-live="polite"
                  class="mb-4 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-center text-sm text-red-700"
               >
                  {{ errorMessage }}
               </div>
            </div>

            <div class="mx-auto mb-10 w-full p-5 md:max-w-4xl">
               <div class="grid grid-cols-1 gap-12 md:grid-cols-2">
                  <PricingCard
                     v-for="plan in plans"
                     :key="plan.id"
                     :plan="plan"
                     :is-processing="activeCheckoutPlanId === plan.id"
                     @checkout="startCheckout"
                  />
               </div>
            </div>
         </div>
      </div>
   </main>
</template>
