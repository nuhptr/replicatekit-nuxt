import type { HttpRequestOptions, IHttpClient } from "./contracts";

/**
 * Nuxt `$fetch`-backed implementation of `IHttpClient`.
 *
 * Uses Nitro's built-in `ofetch` engine instead of Axios for smaller bundles,
 * universal SSR/CSR execution, and native JSON serialization.
 */
export class NuxtHttpClient implements IHttpClient {
   private readonly baseUrl: string;

   /**
    * Creates an HTTP client bound to the provided API base URL.
    *
    * @param baseUrl - Root API origin (e.g., `https://zullkit-backend.belajarkoding.com`).
    */
   constructor(baseUrl: string) {
      this.baseUrl = baseUrl.replace(/\/+$/, "");
   }

   /**
    * Performs a typed HTTP GET request via Nuxt's `$fetch`.
    */
   async get<T>(path: string, options?: HttpRequestOptions): Promise<T> {
      return await $fetch<T>(path, {
         baseURL: this.baseUrl,
         method: "GET",
         query: options?.query,
         headers: options?.headers,
      });
   }

   /**
    * Performs a typed HTTP POST request via Nuxt's `$fetch`.
    */
   async post<TResponse, TBody extends Record<string, unknown>>(
      path: string,
      body: TBody,
      options?: HttpRequestOptions,
   ): Promise<TResponse> {
      return await $fetch<TResponse>(path, {
         baseURL: this.baseUrl,
         method: "POST",
         body,
         query: options?.query,
         headers: options?.headers,
      });
   }
}

/**
 * Factory creating a `NuxtHttpClient` configured from Nuxt's `useRuntimeConfig()`.
 * Must be called inside a Nuxt composable, setup function, or Pinia action.
 */
export function createNuxtHttpClient(): IHttpClient {
   const config = useRuntimeConfig();
   return new NuxtHttpClient(String(config.public.apiUrl));
}
