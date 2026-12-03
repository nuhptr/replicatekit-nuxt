<script setup lang="ts">
/**
 * Guest call-to-action buttons (Sign In / Sign Up) displayed in the header when signed out.
 */
defineProps<{
   /** Whether the mobile menu drawer is currently expanded. */
   isMobileOpen: boolean;
}>();

const emit = defineEmits<{
   /** Toggles the mobile navigation drawer on small screens. */
   toggleMobileMenu: [];
}>();
</script>

<template>
   <div class="flex items-center gap-2 md:order-2">
      <NuxtLink to="/login" class="rk-btn rk-btn-secondary px-6 py-2 text-sm md:px-8">
         Sign In
      </NuxtLink>
      <NuxtLink to="/register" class="rk-btn rk-btn-navy px-6 py-2 text-sm md:px-8">
         Sign Up
      </NuxtLink>

      <button
         type="button"
         class="ml-1 inline-flex items-center rounded-lg p-2 text-sm text-gray-500 hover:bg-gray-100 lg:hidden"
         aria-controls="primary-navigation"
         :aria-expanded="isMobileOpen"
         @click="emit('toggleMobileMenu')"
      >
         <span class="sr-only">Toggle navigation menu</span>
         <svg class="size-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path
               v-if="!isMobileOpen"
               fill-rule="evenodd"
               d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
               clip-rule="evenodd"
            />
            <path
               v-else
               fill-rule="evenodd"
               d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
               clip-rule="evenodd"
            />
         </svg>
      </button>
   </div>
</template>
