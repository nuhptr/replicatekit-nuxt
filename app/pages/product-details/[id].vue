<script setup lang="ts">
import { useProductDetailViewModel } from "~/viewmodels/product.viewmodel";

/**
 * Dynamic product detail route (`/product-details/:id`) wiring `useProductDetailViewModel`
 * to `ProductGallery`, sanitized description output, and `ProductSidebar`.
 */
const route = useRoute();
const productId = computed(() => String(route.params.id ?? ""));

const { product, isLoading, canDownload, sidebarData, descriptionContainerRef } =
   useProductDetailViewModel(productId);

useSeoMeta({
   title: () =>
      product.value?.name ? `${product.value.name} — ReplicateKit` : "Product — ReplicateKit",
   description: () => product.value?.subtitle ?? "Design kit product details on ReplicateKit.",
});
</script>

<template>
   <div v-if="isLoading" class="flex h-dvh w-dvw items-center justify-center text-gray-500">
      Loading product details...
   </div>

   <div v-else-if="product" class="container mx-auto my-10 max-w-7xl p-2">
      <div class="flex flex-row flex-wrap py-4">
         <main class="w-full px-4 pt-1 sm:w-2/3 md:w-2/3">
            <h1
               class="mb-2 text-3xl leading-normal font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
               {{ product.name }}
            </h1>
            <p class="text-gray-500">{{ product.subtitle }}</p>

            <ProductGallery :default-image="product.thumbnails" :galleries="product.galleries" />

            <section id="product-about">
               <h2 class="mt-8 mb-3 text-lg font-semibold">About</h2>
               <div ref="descriptionContainerRef" class="leading-loose text-gray-500" />
            </section>
         </main>

         <ProductSidebar v-if="sidebarData" :sidebar="sidebarData" :can-download="canDownload" />
      </div>
   </div>

   <div v-else class="flex min-h-96 items-center justify-center text-gray-500">
      Product not found.
   </div>
</template>
