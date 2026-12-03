<script setup lang="ts">
import type { AuthFeatureHighlight } from "~/models/auth.model";

/**
 * Presentational list of pro membership highlights rendered on the registration page.
 */
defineProps<{
   /** Immutable feature highlights supplied by `useRegisterViewModel`. */
   highlights: readonly AuthFeatureHighlight[];
}>();
</script>

<template>
   <div class="space-y-8">
      <div v-for="highlight in highlights" :key="highlight.id">
         <div class="mb-2 flex items-center">
            <AuthFeatureIcon :name="highlight.icon" />
            <h3 class="ml-3 text-lg font-semibold text-gray-900">{{ highlight.title }}</h3>
         </div>
         <p class="mt-2 text-lg text-gray-500">{{ highlight.description }}</p>
      </div>
   </div>
</template>
