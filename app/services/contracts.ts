import type {
   AuthTokenPair,
   LoginCredentials,
   RegisterPayload,
   UserProfile,
} from "~/models/auth.model";
import type { CategoryDetail, CategoryItem } from "~/models/category.model";
import type { CheckoutResponse } from "~/models/pricing.model";
import type { ProductItem } from "~/models/product.model";

/**
 * Options accepted by HTTP client requests.
 */
export interface HttpRequestOptions {
   /** Optional query string parameters appended to the request path. */
   readonly query?: Record<string, string | number | boolean | undefined>;
   /** Optional HTTP request headers (e.g., Authorization). */
   readonly headers?: Record<string, string>;
}

/**
 * Low-level HTTP transport abstraction (Dependency Inversion Principle).
 * Enables swapping `$fetch` with mock or custom clients in tests without touching repositories.
 */
export interface IHttpClient {
   /**
    * Executes an HTTP GET request and returns the parsed JSON response.
    *
    * @template T - Expected response payload type.
    * @param path - Endpoint path relative to the configured API base URL.
    * @param options - Optional query parameters and headers.
    */
   get<T>(path: string, options?: HttpRequestOptions): Promise<T>;

   /**
    * Executes an HTTP POST request with a JSON body and returns the parsed response.
    *
    * @template TResponse - Expected response payload type.
    * @template TBody - Request payload type.
    * @param path - Endpoint path relative to the configured API base URL.
    * @param body - Serializable payload sent in the request body.
    * @param options - Optional query parameters and headers.
    */
   post<TResponse, TBody extends Record<string, unknown>>(
      path: string,
      body: TBody,
      options?: HttpRequestOptions,
   ): Promise<TResponse>;
}

/**
 * Abstraction for persisting and reading bearer authentication tokens across SSR and client.
 */
export interface ITokenStorage {
   /** Returns the formatted `Authorization` header value (e.g., `"Bearer <token>"`), or `null` when absent. */
   getAuthorizationHeader(): string | null;
   /** Saves a newly issued token pair. */
   saveTokens(tokens: AuthTokenPair): void;
   /** Removes all stored authentication tokens. */
   clearTokens(): void;
   /** Returns `true` when an access token is currently stored. */
   hasToken(): boolean;
}

/**
 * Repository contract dedicated to authentication and user profile operations (ISP).
 */
export interface IAuthRepository {
   /** Authenticates a user with email and password, returning a token pair. */
   login(credentials: LoginCredentials): Promise<AuthTokenPair>;
   /** Registers a new user account, returning a token pair. */
   register(payload: RegisterPayload): Promise<AuthTokenPair>;
   /** Fetches the currently authenticated user's profile. */
   fetchProfile(): Promise<UserProfile>;
}

/**
 * Repository contract dedicated to read-only design kit catalog queries (ISP).
 */
export interface ICatalogRepository {
   /** Fetches categories up to the specified maximum count. */
   getCategories(limit: number): Promise<readonly CategoryItem[]>;
   /** Fetches a single category together with its associated products. */
   getCategoryDetail(categoryId: string | number): Promise<CategoryDetail>;
   /** Fetches featured/newest design kit products up to the specified limit. */
   getProducts(limit: number): Promise<readonly ProductItem[]>;
   /** Fetches full details for a single design kit product by ID. */
   getProductDetail(productId: string | number): Promise<ProductItem>;
}

/**
 * Repository contract dedicated to subscription checkout initiation (ISP).
 */
export interface ICheckoutRepository {
   /** Initiates a pending subscription checkout and returns the payment redirect URL. */
   createCheckout(paymentTotal: number): Promise<CheckoutResponse>;
}

/**
 * Abstraction for safely rendering untrusted HTML into a DOM element (XSS defense).
 */
export interface IHtmlSanitizer {
   /**
    * Sanitizes an untrusted HTML string and writes the safe result into `target`.
    *
    * @param target - Live DOM element that will receive the sanitized HTML.
    * @param rawHtml - Potentially untrusted HTML string from the backend.
    */
   renderSafeHtml(target: HTMLElement, rawHtml: string): Promise<void>;
}
