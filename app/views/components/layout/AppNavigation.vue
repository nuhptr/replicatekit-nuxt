<script setup lang="ts">
import type { NavigationItem } from "~/models/navigation.model";

/**
 * Primary navigation bar list supporting desktop horizontal layout and mobile drawer visibility.
 */
defineProps<{
   /** Immutable list of navigation links supplied by the Header ViewModel. */
   items: readonly NavigationItem[];
   /** Controls whether the navigation list is visible on mobile viewports. */
   isMobileOpen: boolean;
}>();

const emit = defineEmits<{
   /** Emitted when a link is clicked so mobile drawers collapse automatically. */
   navigate: [];
}>();
</script>

<template>
   <div
      id="primary-navigation"
      class="w-full items-center justify-between md:order-1 md:w-auto md:pl-2 lg:flex"
      :class="isMobileOpen ? 'flex' : 'hidden'"
   >
      <ul class="mt-4 flex w-full flex-col md:mt-0 md:flex-row md:space-x-8 md:text-sm">
         <li v-for="item in items" :key="item.to">
            <NuxtLink
               :to="item.to"
               exact-active-class="rounded bg-indigo-600 text-white md:bg-transparent md:text-indigo-600"
               class="block border-b border-gray-100 py-2 pr-4 pl-3 text-gray-800 hover:bg-gray-50 md:border-0 md:p-0 md:hover:bg-transparent md:hover:text-indigo-600"
               @click="emit('navigate')"
            >
               {{ item.label }}
            </NuxtLink>
         </li>
      </ul>
   </div>
</template>
