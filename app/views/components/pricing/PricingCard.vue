<script setup lang="ts">
import type { PricingPlan } from "~/models/pricing.model";

/**
 * Presentational subscription plan card supporting `"primary"` and `"secondary"` button variants (OCP).
 */
defineProps<{
   /** Subscription plan domain object supplied by `usePricingViewModel`. */
   plan: PricingPlan;
   /** True while this specific plan is executing checkout. */
   isProcessing: boolean;
}>();

const emit = defineEmits<{
   /** Emitted when the user initiates checkout for this plan. */
   checkout: [plan: PricingPlan];
}>();
</script>

<template>
   <article class="flex h-full flex-col justify-between rounded-3xl border border-gray-200 p-8">
      <div>
         <p class="text-5xl font-semibold text-gray-900">
            {{ plan.formattedPrice }}
            <span class="text-xl font-light text-gray-500">{{ plan.billingInterval }}</span>
         </p>
         <h2 class="mt-7 text-lg font-semibold text-gray-900">{{ plan.name }}</h2>
         <p class="mb-6 text-gray-500">{{ plan.subtitle }}</p>

         <ul class="mb-8 space-y-4 text-gray-700">
            <li v-for="feature in plan.features" :key="feature" class="flex items-center gap-2">
               <img
                  src="~/assets/img/icon-check.png"
                  class="size-6 shrink-0"
                  alt=""
                  aria-hidden="true"
               />
               <span>{{ feature }}</span>
            </li>
         </ul>
      </div>

      <button
         type="button"
         :disabled="isProcessing"
         class="rk-btn w-full"
         :class="plan.variant === 'primary' ? 'rk-btn-primary' : 'rk-btn-secondary'"
         @click="emit('checkout', plan)"
      >
         {{ isProcessing ? "Processing..." : `Checkout ${plan.formattedPrice}` }}
      </button>
   </article>
</template>
