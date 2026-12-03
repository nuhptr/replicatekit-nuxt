<script setup lang="ts">
import type { UserMenuSummary } from "~/models/auth.model";

/**
 * Authenticated user avatar button, account dropdown menu, and mobile drawer toggle.
 * Receives only the narrow `UserMenuSummary` slice (Interface Segregation Principle).
 */
defineProps<{
   /** Minimal user profile data required for greeting and avatar display. */
   user: UserMenuSummary;
   /** Whether the user account dropdown is expanded. */
   isDropdownOpen: boolean;
   /** Whether the mobile navigation menu is expanded. */
   isMobileOpen: boolean;
}>();

const emit = defineEmits<{
   /** Toggles the user account dropdown. */
   toggleDropdown: [];
   /** Closes the user account dropdown after navigation. */
   closeDropdown: [];
   /** Toggles the mobile navigation drawer. */
   toggleMobileMenu: [];
   /** Triggers user sign-out in the Header ViewModel. */
   logout: [];
}>();
</script>

<template>
   <div class="relative flex items-center md:order-2">
      <div class="flex items-center">
         <span class="mr-2 text-sm text-gray-800">Halo, {{ user.name }}</span>
         <button
            id="user-menu-button"
            type="button"
            class="mr-3 flex rounded-full bg-gray-800 text-sm md:mr-0"
            aria-controls="user-account-dropdown"
            :aria-expanded="isDropdownOpen"
            @click="emit('toggleDropdown')"
         >
            <span class="sr-only">Open user menu</span>
            <img
               class="size-8 rounded-full object-cover"
               :src="user.profilePhotoUrl"
               :alt="`${user.name} avatar`"
            />
         </button>
      </div>

      <div
         v-if="isDropdownOpen"
         id="user-account-dropdown"
         class="absolute top-12 right-0 z-50 w-52 divide-y divide-gray-100 rounded-xl border border-gray-100 bg-white text-base shadow-lg"
      >
         <div class="px-4 py-3">
            <span class="block text-sm font-medium text-gray-900">{{ user.name }}</span>
            <span class="block truncate text-sm text-gray-500">{{ user.email }}</span>
         </div>

         <ul class="py-1" aria-labelledby="user-menu-button">
            <li>
               <NuxtLink
                  to="/pricing"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  @click="emit('closeDropdown')"
               >
                  Subscriptions
               </NuxtLink>
            </li>
            <li>
               <button
                  type="button"
                  class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                  @click="emit('logout')"
               >
                  Sign out
               </button>
            </li>
         </ul>
      </div>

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
