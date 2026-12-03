<script setup lang="ts">
import type { CategoryItem } from "~/models/category.model";
import { formatCategoryItemCount } from "~/viewmodels/catalog.viewmodel";

/**
 * Presentational card displaying a single design kit category with item count.
 */
defineProps<{
   /** Category domain entity rendered by this card. */
   category: CategoryItem;
}>();
</script>

<template>
   <div class="my-1 w-full px-1 md:w-1/2 lg:my-4 lg:w-1/4 lg:px-4">
      <article class="rk-card">
         <NuxtLink :to="`/categories/${category.id}`">
            <div class="m-4 overflow-hidden rounded-xl">
               <img
                  :src="category.thumbnails"
                  :alt="`${category.name} thumbnail`"
                  class="block h-auto w-full object-cover"
                  loading="lazy"
               />
            </div>
         </NuxtLink>

         <header class="mb-4 px-4 leading-tight">
            <h3 class="text-lg">
               <NuxtLink
                  :to="`/categories/${category.id}`"
                  class="font-semibold text-black no-underline hover:underline"
               >
                  {{ category.name }}
               </NuxtLink>
            </h3>
            <span class="block text-sm font-light text-gray-500">
               {{ formatCategoryItemCount(category.products_count) }} items
            </span>
         </header>
      </article>
   </div>
</template>
