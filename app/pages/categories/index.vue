<script setup lang="ts">
import { useCategoriesViewModel } from "~/viewmodels/catalog.viewmodel";

/**
 * Categories index page displaying the full design kit category catalog.
 */
useSeoMeta({
   title: "Categories — ReplicateKit",
   description: "Browse all UI kit categories available on ReplicateKit.",
});

const { categories, isLoading } = useCategoriesViewModel(1000, "all-categories");
</script>

<template>
   <main class="mt-10">
      <CatalogCategoryGrid
         title="All Categories"
         section-id="all-categories"
         :categories="categories"
         :is-loading="isLoading"
      />
   </main>
</template>
