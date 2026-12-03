import type { ApiResponse, PaginatedPayload } from "~/models/api.model";
import type { CategoryDetail, CategoryItem } from "~/models/category.model";
import type { ProductItem } from "~/models/product.model";
import type { ICatalogRepository, IHttpClient } from "./contracts";
import { createNuxtHttpClient } from "./http.service";

/**
 * Concrete repository for querying design kit categories and products.
 */
export class CatalogRepository implements ICatalogRepository {
   constructor(private readonly http: IHttpClient) {}

   /**
    * Retrieves up to `limit` categories from `GET /api/categories`.
    */
   async getCategories(limit: number): Promise<readonly CategoryItem[]> {
      const response = await this.http.get<ApiResponse<PaginatedPayload<CategoryItem>>>(
         "/api/categories",
         { query: { limit } },
      );
      return response.data.data;
   }

   /**
    * Retrieves a category along with all of its products from `GET /api/categories?id=&show_product=1`.
    */
   async getCategoryDetail(categoryId: string | number): Promise<CategoryDetail> {
      const response = await this.http.get<ApiResponse<CategoryDetail>>("/api/categories", {
         query: { id: categoryId, show_product: 1 },
      });
      return response.data;
   }

   /**
    * Retrieves up to `limit` products from `GET /api/products`.
    */
   async getProducts(limit: number): Promise<readonly ProductItem[]> {
      const response = await this.http.get<ApiResponse<PaginatedPayload<ProductItem>>>(
         "/api/products",
         { query: { limit } },
      );
      return response.data.data;
   }

   /**
    * Retrieves a single product's full details from `GET /api/products?id=`.
    */
   async getProductDetail(productId: string | number): Promise<ProductItem> {
      const response = await this.http.get<ApiResponse<ProductItem>>("/api/products", {
         query: { id: productId },
      });
      return response.data;
   }
}

/**
 * Factory wiring `CatalogRepository` with the default Nuxt HTTP client.
 */
export function createCatalogRepository(
   http: IHttpClient = createNuxtHttpClient(),
): ICatalogRepository {
   return new CatalogRepository(http);
}
