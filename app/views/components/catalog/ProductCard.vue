<script setup lang="ts">
import type { ProductItem } from "~/models/product.model";

/**
 * Presentational card displaying a single design kit product preview.
 */
defineProps<{
   /** Product domain entity rendered by this card. */
   item: ProductItem;
}>();
</script>

<template>
   <div class="my-1 w-full px-1 md:w-1/2 lg:my-4 lg:w-1/3 lg:px-4">
      <article class="rk-card">
         <NuxtLink :to="`/product-details/${item.id}`">
            <div class="m-4 overflow-hidden rounded-xl">
               <img
                  :src="item.thumbnails"
                  :alt="`${item.name} preview`"
                  class="block h-auto w-full object-cover"
                  loading="lazy"
               />
            </div>
         </NuxtLink>

         <header class="mb-4 px-4 leading-tight">
            <h3 class="text-lg">
               <NuxtLink
                  :to="`/product-details/${item.id}`"
                  class="font-semibold text-black no-underline hover:underline"
               >
                  {{ item.name }}
               </NuxtLink>
            </h3>
            <span class="block text-sm font-light text-gray-500">{{ item.subtitle }}</span>
         </header>
      </article>
   </div>
</template>
