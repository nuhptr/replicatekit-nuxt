<script setup lang="ts">
import { useCategoriesViewModel, useNewItemsViewModel } from "~/viewmodels/catalog.viewmodel";

/**
 * Homepage binder wiring the Top Categories and New Items ViewModels to presentational sections.
 */
useSeoMeta({
   title: "ReplicateKit — Design Better & Faster",
   description: "Explore curated UI kits, icons, and ready-to-use design projects.",
});

const { categories: topCategories, isLoading: isLoadingCategories } = useCategoriesViewModel(
   4,
   "home-top-categories",
);

const { items: newItems, isLoading: isLoadingItems } = useNewItemsViewModel(3);
</script>

<template>
   <main>
      <HomeHeroSection />

      <CatalogCategoryGrid
         title="Top Categories"
         section-id="categories"
         :categories="topCategories"
         :is-loading="isLoadingCategories"
      />

      <section class="rk-section">
         <h2 class="mb-4 text-xl font-medium md:mb-0 md:text-lg">New Items</h2>
         <div class="-mx-1 flex flex-wrap lg:-mx-4">
            <div
               v-if="isLoadingItems"
               class="flex w-full items-center justify-center py-8 text-gray-500"
            >
               Loading items...
            </div>
            <div
               v-else-if="newItems.length === 0"
               class="flex w-full items-center justify-center py-8 text-gray-500"
            >
               No items available right now.
            </div>
            <CatalogProductCard v-else v-for="item in newItems" :key="item.id" :item="item" />
         </div>
      </section>
   </main>
</template>
