import type { ProductItem, ProductSidebarData } from "~/models/product.model";
import { createCatalogRepository } from "~/services/catalog.repository";
import type { ICatalogRepository, IHtmlSanitizer } from "~/services/contracts";
import { createHtmlSanitizer } from "~/services/sanitizer.service";
import { useAuthStore } from "~/stores/auth.store";

/**
 * ViewModel for the Product Detail page.
 *
 * Loads the product via SSR-safe `useAsyncData`, manages active gallery image state,
 * derives the narrowed sidebar contract (ISP), checks subscription access via Pinia,
 * and sanitizes the product HTML description before DOM insertion.
 *
 * @param productId - Reactive or static route product identifier.
 * @param catalogRepository - Injectable catalog repository (DIP).
 * @param htmlSanitizer - Injectable HTML sanitizer (DIP).
 */
export function useProductDetailViewModel(
   productId: MaybeRefOrGetter<string>,
   catalogRepository: ICatalogRepository = createCatalogRepository(),
   htmlSanitizer: IHtmlSanitizer = createHtmlSanitizer(),
) {
   const authStore = useAuthStore();
   const resolvedId = computed(() => toValue(productId));

   const { data, status, error } = useAsyncData<ProductItem | null>(
      () => `product-detail-${resolvedId.value}`,
      () => catalogRepository.getProductDetail(resolvedId.value),
      {
         default: () => null,
         watch: [resolvedId],
      },
   );

   /** Loaded product entity, or `null` when unavailable. */
   const product = computed(() => data.value);

   /** True while the product payload is being fetched. */
   const isLoading = computed(() => status.value === "pending");

   /** Whether the signed-in user can download the design kit directly. */
   const canDownload = computed(() => authStore.hasActiveSubscription);

   /** Parsed list of feature strings from the backend's comma-separated `features` field. */
   const parsedFeatures = computed<readonly string[]>(() => {
      const raw = product.value?.features;
      if (!raw) {
         return [];
      }

      return raw
         .split(",")
         .map((entry) => entry.trim())
         .filter(Boolean);
   });

   /** Narrowed sidebar data slice adhering to the Interface Segregation Principle (ISP). */
   const sidebarData = computed<ProductSidebarData | null>(() => {
      if (!product.value) {
         return null;
      }

      return {
         isFigma: Number(product.value.is_figma) === 1 || product.value.is_figma === true,
         isSketch: Number(product.value.is_sketch) === 1 || product.value.is_sketch === true,
         features: parsedFeatures.value,
         downloadUrl: product.value.file,
      };
   });

   /** Template ref pointing to the description container where sanitized HTML is mounted. */
   const descriptionContainerRef = ref<HTMLElement | null>(null);

   /**
    * Renders the product's HTML description into `descriptionContainerRef` using
    * the injected `IHtmlSanitizer` (native Sanitizer API with lazy DOMPurify fallback).
    */
   async function syncSanitizedDescription(): Promise<void> {
      if (!import.meta.client || !descriptionContainerRef.value) {
         return;
      }

      await htmlSanitizer.renderSafeHtml(
         descriptionContainerRef.value,
         product.value?.description ?? "",
      );
   }

   watch(
      [() => product.value?.description, descriptionContainerRef],
      () => {
         void syncSanitizedDescription();
      },
      { flush: "post" },
   );

   onMounted(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      void authStore.fetchUser();
      void syncSanitizedDescription();
   });

   return {
      product,
      isLoading,
      error,
      canDownload,
      sidebarData,
      descriptionContainerRef,
   };
}
