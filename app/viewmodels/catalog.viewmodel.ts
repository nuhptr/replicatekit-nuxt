import type { CategoryDetail, CategoryItem } from "~/models/category.model";
import type { ProductItem } from "~/models/product.model";
import { createCatalogRepository } from "~/services/catalog.repository";
import type { ICatalogRepository } from "~/services/contracts";

/**
 * Formats a numeric item count with locale-aware thousand separators (e.g., `1,250`).
 *
 * @param count - Total number of items in a category.
 */
export function formatCategoryItemCount(count: number): string {
   return new Intl.NumberFormat("en-US").format(count);
}

/**
 * ViewModel fetching a bounded list of categories using Nuxt's SSR-safe `useAsyncData`.
 *
 * @param limit - Maximum number of categories to retrieve.
 * @param cacheKey - Unique Nuxt payload key preventing duplicate hydration requests.
 * @param catalogRepository - Injectable catalog repository (DIP).
 */
export function useCategoriesViewModel(
   limit: number,
   cacheKey: string,
   catalogRepository: ICatalogRepository = createCatalogRepository(),
) {
   const { data, status, error, refresh } = useAsyncData<readonly CategoryItem[]>(
      cacheKey,
      () => catalogRepository.getCategories(limit),
      {
         default: () => [],
      },
   );

   const categories = computed(() => data.value ?? []);
   const isLoading = computed(() => status.value === "pending");

   return {
      categories,
      isLoading,
      error,
      refresh,
   };
}

/**
 * ViewModel fetching featured/newest products for the homepage showcase.
 *
 * @param limit - Maximum number of products to retrieve.
 * @param catalogRepository - Injectable catalog repository (DIP).
 */
export function useNewItemsViewModel(
   limit = 3,
   catalogRepository: ICatalogRepository = createCatalogRepository(),
) {
   const { data, status, error, refresh } = useAsyncData<readonly ProductItem[]>(
      `catalog-products-${limit}`,
      () => catalogRepository.getProducts(limit),
      {
         default: () => [],
      },
   );

   const items = computed(() => data.value ?? []);
   const isLoading = computed(() => status.value === "pending");

   return {
      items,
      isLoading,
      error,
      refresh,
   };
}

/**
 * ViewModel fetching a single category together with its child products.
 *
 * @param categoryId - Reactive or static route category identifier.
 * @param catalogRepository - Injectable catalog repository (DIP).
 */
export function useCategoryDetailViewModel(
   categoryId: MaybeRefOrGetter<string>,
   catalogRepository: ICatalogRepository = createCatalogRepository(),
) {
   const resolvedId = computed(() => toValue(categoryId));

   const { data, status, error, refresh } = useAsyncData<CategoryDetail | null>(
      () => `category-detail-${resolvedId.value}`,
      () => catalogRepository.getCategoryDetail(resolvedId.value),
      {
         default: () => null,
         watch: [resolvedId],
      },
   );

   const category = computed(() => data.value);
   const items = computed(() => data.value?.products ?? []);
   const isLoading = computed(() => status.value === "pending");

   return {
      category,
      items,
      isLoading,
      error,
      refresh,
   };
}
