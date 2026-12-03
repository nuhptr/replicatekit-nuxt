<script setup lang="ts">
import type { ProductGalleryItem } from "~/models/product.model";

/**
 * Interactive product image gallery with thumbnail selector.
 * Keeps `selectedImage` synchronized whenever the parent `defaultImage` prop changes.
 */
const props = defineProps<{
   /** Primary hero image URL shown initially. */
   defaultImage: string;
   /** Optional list of gallery thumbnail previews. */
   galleries?: readonly ProductGalleryItem[];
}>();

/** Currently focused full-size preview image URL. */
const activeImage = ref(props.defaultImage);

watch(
   () => props.defaultImage,
   (nextDefault) => {
      activeImage.value = nextDefault;
   },
);

/**
 * Switches the main preview image to the clicked gallery thumbnail.
 *
 * @param imageUrl - Target gallery image URL.
 */
function selectImage(imageUrl: string): void {
   activeImage.value = imageUrl;
}
</script>

<template>
   <section id="gallery" aria-label="Product gallery">
      <img
         :src="activeImage"
         alt="Selected product preview"
         class="mt-6 w-full rounded-2xl object-cover lg:h-137.5"
      />

      <div v-if="galleries && galleries.length > 0" class="mt-4 grid grid-cols-4 gap-4">
         <button
            v-for="gallery in galleries"
            :key="gallery.id"
            type="button"
            class="cursor-pointer overflow-hidden rounded-2xl text-left transition-all"
            :class="{ 'ring-2 ring-indigo-500': activeImage === gallery.url }"
            :aria-pressed="activeImage === gallery.url"
            @click="selectImage(gallery.url)"
         >
            <img
               :src="gallery.url"
               alt="Product gallery thumbnail"
               class="w-full object-cover lg:h-32"
               loading="lazy"
            />
         </button>
      </div>
   </section>
</template>
