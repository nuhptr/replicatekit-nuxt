import type { ProductItem } from "./product.model";

/**
 * Design kit category entity returned by `/api/categories`.
 */
export interface CategoryItem {
   readonly id: number;
   readonly name: string;
   readonly thumbnails: string;
   readonly products_count: number;
}

/**
 * Category detail entity including its child products when `show_product=1` is requested.
 */
export interface CategoryDetail extends CategoryItem {
   readonly products: readonly ProductItem[];
}
