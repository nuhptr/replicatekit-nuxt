/**
 * Standard API response wrapper returned by the ReplicateKit backend.
 *
 * @template T - The domain payload type carried inside `data`.
 */
export interface ApiResponse<T> {
   /** Metadata describing HTTP status and human-readable message. */
   readonly meta?: {
      readonly code: number;
      readonly status: string;
      readonly message: string;
   };
   /** The typed response payload. */
   readonly data: T;
}

/**
 * Paginated collection envelope returned by list endpoints (categories, products).
 *
 * @template T - The item type contained in the `data` array.
 */
export interface PaginatedPayload<T> {
   /** Current page index (1-based). */
   readonly current_page: number;
   /** List of items on the current page. */
   readonly data: readonly T[];
   /** Total number of matching records across all pages. */
   readonly total: number;
}
