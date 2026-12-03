<script setup lang="ts">
import { useCategoryDetailViewModel } from "~/viewmodels/catalog.viewmodel";

/**
 * Dynamic category detail route (`/categories/:id`) listing products in the selected category.
 */
const route = useRoute();
const categoryId = computed(() => String(route.params.id ?? ""));

const { category, items, isLoading } = useCategoryDetailViewModel(categoryId);

useSeoMeta({
   title: () =>
      category.value?.name ? `${category.value.name} — ReplicateKit` : "Category — ReplicateKit",
});
</script>

<template>
   <main class="rk-section">
      <h1 class="mb-4 text-xl font-medium md:mb-0 md:text-lg">
         {{ category?.name ?? "Category" }}
      </h1>

      <div class="-mx-1 flex flex-wrap lg:-mx-4">
         <div v-if="isLoading" class="flex w-full items-center justify-center py-8 text-gray-500">
            Loading items...
         </div>
         <div
            v-else-if="items.length === 0"
            class="flex w-full items-center justify-center py-8 text-gray-500"
         >
            No products found in this category.
         </div>
         <CatalogProductCard v-else v-for="item in items" :key="item.id" :item="item" />
      </div>
   </main>
</template>
