import { defineStore } from "pinia";

import type { AuthTokenPair, UserMenuSummary, UserProfile } from "~/models/auth.model";
import { createAuthRepository } from "~/services/auth.repository";
import type { IAuthRepository, ITokenStorage } from "~/services/contracts";
import { createCookieTokenStorage } from "~/services/token.service";

/**
 * Pinia Setup Store managing the global authenticated user session.
 *
 * Uses `@pinia/nuxt` for automatic SSR hydration and accepts injectable repository
 * and token storage dependencies (DIP) for clean testing and extensibility.
 */
export const useAuthStore = defineStore("auth", () => {
   /** Currently authenticated user profile, or `null` when signed out. */
   const user = ref<UserProfile | null>(null);

   /** True while an asynchronous profile fetch is in flight. */
   const isLoading = ref(false);

   /** Whether a valid user session is currently active. */
   const isAuthenticated = computed(() => user.value !== null);

   /** Whether the signed-in user holds at least one active subscription. */
   const hasActiveSubscription = computed(() => (user.value?.subscription?.length ?? 0) > 0);

   /** Narrow user summary slice tailored for header/menu views (ISP). */
   const menuSummary = computed<UserMenuSummary | null>(() => {
      if (!user.value) {
         return null;
      }

      return {
         name: user.value.name,
         email: user.value.email,
         profilePhotoUrl: user.value.profile_photo_url,
      };
   });

   /**
    * Fetches and hydrates the authenticated user profile when a token cookie exists.
    * Clears invalid or expired sessions automatically on failure.
    */
   async function fetchUser(
      authRepository: IAuthRepository = createAuthRepository(),
      tokenStorage: ITokenStorage = createCookieTokenStorage(),
   ): Promise<void> {
      if (!tokenStorage.hasToken()) {
         user.value = null;
         return;
      }

      isLoading.value = true;
      try {
         user.value = await authRepository.fetchProfile();
      } catch {
         user.value = null;
      } finally {
         isLoading.value = false;
      }
   }

   /**
    * Persists freshly issued tokens and immediately hydrates the user profile.
    */
   async function establishSession(
      tokens: AuthTokenPair,
      authRepository: IAuthRepository = createAuthRepository(),
      tokenStorage: ITokenStorage = createCookieTokenStorage(),
   ): Promise<void> {
      tokenStorage.saveTokens(tokens);
      await fetchUser(authRepository, tokenStorage);
   }

   /**
    * Clears all authentication cookies and resets the in-memory user profile.
    */
   function clearSession(tokenStorage: ITokenStorage = createCookieTokenStorage()): void {
      tokenStorage.clearTokens();
      user.value = null;
   }

   return {
      user,
      isLoading,
      isAuthenticated,
      hasActiveSubscription,
      menuSummary,
      fetchUser,
      establishSession,
      clearSession,
   };
});
