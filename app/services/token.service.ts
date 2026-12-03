import type { AuthTokenPair } from "~/models/auth.model";
import type { ITokenStorage } from "./contracts";

/** Default cookie lifetime: 7 days in seconds. */
const TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

/**
 * SSR-safe token storage powered by Nuxt's `useCookie` composable.
 *
 * Unlike `localStorage`, cookies are readable during both server-side rendering
 * and client hydration without hydration mismatches.
 */
export class CookieTokenStorage implements ITokenStorage {
   private readonly accessTokenCookie = useCookie<string | null>("rk_access_token", {
      default: () => null,
      maxAge: TOKEN_MAX_AGE_SECONDS,
      sameSite: "lax",
   });

   private readonly tokenTypeCookie = useCookie<string | null>("rk_token_type", {
      default: () => "Bearer",
      maxAge: TOKEN_MAX_AGE_SECONDS,
      sameSite: "lax",
   });

   /**
    * Builds the `Authorization` HTTP header string when a token exists.
    */
   getAuthorizationHeader(): string | null {
      const token = this.accessTokenCookie.value;
      if (!token) {
         return null;
      }

      const type = this.tokenTypeCookie.value || "Bearer";
      return `${type} ${token}`;
   }

   /**
    * Persists the access token and token type in cookies.
    */
   saveTokens(tokens: AuthTokenPair): void {
      this.accessTokenCookie.value = tokens.access_token;
      this.tokenTypeCookie.value = tokens.token_type || "Bearer";
   }

   /**
    * Clears both authentication cookies on logout or invalid session.
    */
   clearTokens(): void {
      this.accessTokenCookie.value = null;
      this.tokenTypeCookie.value = null;
   }

   /**
    * Checks whether an access token is currently stored.
    */
   hasToken(): boolean {
      return Boolean(this.accessTokenCookie.value);
   }
}

/**
 * Factory creating a cookie-backed `ITokenStorage` instance.
 */
export function createCookieTokenStorage(): ITokenStorage {
   return new CookieTokenStorage();
}
