<script setup lang="ts">
import type { CategoryItem } from "~/models/category.model";

/**
 * Reusable section grid rendering a titled list of `CatalogCategoryCard` components (OCP).
 */
defineProps<{
   /** Heading rendered above the category grid. */
   title: string;
   /** Optional HTML anchor ID for in-page navigation (e.g., `#categories`). */
   sectionId?: string;
   /** List of categories to display. */
   categories: readonly CategoryItem[];
   /** Loading flag displayed while data is being fetched. */
   isLoading: boolean;
}>();
</script>

<template>
   <section :id="sectionId" class="rk-section">
      <h2 class="mb-4 text-xl font-medium md:text-lg">{{ title }}</h2>
      <div class="-mx-1 flex flex-wrap lg:-mx-4">
         <div v-if="isLoading" class="flex w-full items-center justify-center py-8 text-gray-500">
            Loading categories...
         </div>
         <div
            v-else-if="categories.length === 0"
            class="flex w-full items-center justify-center py-8 text-gray-500"
         >
            No categories available right now.
         </div>
         <CatalogCategoryCard
            v-else
            v-for="category in categories"
            :key="category.id"
            :category="category"
         />
      </div>
   </section>
</template>
