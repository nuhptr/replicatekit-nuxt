<script setup lang="ts">
import type { ProductSidebarData } from "~/models/product.model";

/**
 * Sticky product sidebar displaying included design tools (Figma/Sketch),
 * key features, and either a direct download or subscription CTA.
 */
defineProps<{
   /** Narrowed sidebar data contract adhering to ISP. */
   sidebar: ProductSidebarData;
   /** Whether the signed-in user has an active subscription unlocking downloads. */
   canDownload: boolean;
}>();
</script>

<template>
   <aside class="mt-8 w-full px-4 sm:w-1/3 md:mt-0 md:w-1/3">
      <div class="sticky top-24 w-full pt-1 md:mt-24">
         <div class="rounded-2xl border border-gray-200 p-6">
            <div v-if="sidebar.isFigma" class="mb-4">
               <div class="mb-2 flex items-center">
                  <img src="~/assets/img/icon-figma.png" alt="Figma icon" class="w-16" />
                  <div class="ml-4">
                     <h3 class="text-base font-semibold">Figma</h3>
                     <p class="text-sm text-gray-400">Project Included</p>
                  </div>
               </div>
            </div>

            <div v-if="sidebar.isSketch" class="mb-4">
               <div class="mb-2 flex items-center">
                  <img src="~/assets/img/icon-sketch.png" alt="Sketch icon" class="w-16" />
                  <div class="ml-4">
                     <h3 class="text-base font-semibold">Sketch</h3>
                     <p class="text-sm text-gray-400">Project Included</p>
                  </div>
               </div>
            </div>

            <div v-if="sidebar.features.length > 0">
               <h2 class="mt-5 mb-3 text-base font-semibold">Great Features</h2>
               <ul class="mb-6 space-y-4 text-gray-500">
                  <li
                     v-for="feature in sidebar.features"
                     :key="feature"
                     class="flex items-center justify-between gap-2"
                  >
                     <span>{{ feature }}</span>
                     <img
                        src="~/assets/img/icon-check.png"
                        class="size-5 shrink-0"
                        alt=""
                        aria-hidden="true"
                     />
                  </li>
               </ul>
            </div>

            <a
               v-if="canDownload"
               :href="sidebar.downloadUrl"
               rel="noopener noreferrer"
               class="rk-btn rk-btn-primary w-full"
            >
               Download Now
            </a>
            <NuxtLink v-else to="/pricing" class="rk-btn rk-btn-primary w-full">
               Subscribe
            </NuxtLink>
         </div>
      </div>
   </aside>
</template>
