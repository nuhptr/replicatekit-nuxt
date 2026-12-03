/**
 * Single preview image belonging to a product gallery.
 */
export interface ProductGalleryItem {
   readonly id: number;
   readonly url: string;
}

/**
 * Design kit product entity returned by `/api/products`.
 */
export interface ProductItem {
   readonly id: number;
   readonly name: string;
   readonly subtitle: string;
   readonly description: string;
   readonly thumbnails: string;
   readonly file: string;
   readonly features: string;
   readonly is_figma: number | boolean;
   readonly is_sketch: number | boolean;
   readonly galleries?: readonly ProductGalleryItem[];
}

/**
 * Narrow sidebar view slice required by the ProductSidebar component (ISP).
 */
export interface ProductSidebarData {
   readonly isFigma: boolean;
   readonly isSketch: boolean;
   readonly features: readonly string[];
   readonly downloadUrl: string;
}
