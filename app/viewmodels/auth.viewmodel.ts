import {
   AUTH_FEATURE_HIGHLIGHTS,
   type AuthFeatureHighlight,
   type LoginCredentials,
   type RegisterPayload,
} from "~/models/auth.model";
import { createAuthRepository } from "~/services/auth.repository";
import type { IAuthRepository, ITokenStorage } from "~/services/contracts";
import { createCookieTokenStorage } from "~/services/token.service";
import { useAuthStore } from "~/stores/auth.store";

/**
 * ViewModel orchestrating Sign In form state, validation, and authentication flow.
 *
 * @param authRepository - Injectable authentication repository (DIP).
 * @param tokenStorage - Injectable token storage adapter (DIP).
 */
export function useLoginViewModel(
   authRepository: IAuthRepository = createAuthRepository(),
   tokenStorage: ITokenStorage = createCookieTokenStorage(),
) {
   const authStore = useAuthStore();

   /** Reactive login form values bound to the Sign In form inputs. */
   const form = reactive<{ email: string; password: string }>({
      email: "",
      password: "",
   });

   /** True while the login request is in flight (prevents duplicate submissions). */
   const isSubmitting = ref(false);

   /** Human-readable error message announced via an accessible `aria-live` region. */
   const errorMessage = ref<string | null>(null);

   /** Clears any active error message when the user edits an input field. */
   function clearError(): void {
      errorMessage.value = null;
   }

   /**
    * Validates credentials, invokes `IAuthRepository.login`, hydrates the Pinia auth store,
    * and redirects the user to the home page.
    */
   async function submitLogin(): Promise<void> {
      if (!form.email.trim() || !form.password) {
         errorMessage.value = "Please enter both your email address and password.";
         return;
      }

      isSubmitting.value = true;
      errorMessage.value = null;

      try {
         const credentials: LoginCredentials = {
            email: form.email.trim(),
            password: form.password,
         };
         const tokens = await authRepository.login(credentials);
         await authStore.establishSession(tokens, authRepository, tokenStorage);
         await navigateTo("/");
      } catch {
         errorMessage.value = "Invalid email or password. Please try again.";
      } finally {
         isSubmitting.value = false;
      }
   }

   return {
      form,
      isSubmitting,
      errorMessage,
      clearError,
      submitLogin,
   };
}

/**
 * ViewModel orchestrating Sign Up form state, feature highlights, and account creation flow.
 *
 * @param authRepository - Injectable authentication repository (DIP).
 * @param tokenStorage - Injectable token storage adapter (DIP).
 */
export function useRegisterViewModel(
   authRepository: IAuthRepository = createAuthRepository(),
   tokenStorage: ITokenStorage = createCookieTokenStorage(),
) {
   const authStore = useAuthStore();

   /** Immutable list of benefits rendered next to the registration form. */
   const featureHighlights: readonly AuthFeatureHighlight[] = AUTH_FEATURE_HIGHLIGHTS;

   /** Reactive registration form fields. */
   const form = reactive<{ name: string; email: string; password: string; title: string }>({
      name: "",
      email: "",
      password: "",
      title: "Member",
   });

   /** True while the registration request is in flight. */
   const isSubmitting = ref(false);

   /** Human-readable error message announced when registration fails. */
   const errorMessage = ref<string | null>(null);

   /** Clears any displayed validation or server error on input edit. */
   function clearError(): void {
      errorMessage.value = null;
   }

   /**
    * Validates registration fields, creates the account via `IAuthRepository.register`,
    * establishes the authenticated session, and navigates home.
    */
   async function submitRegister(): Promise<void> {
      if (!form.name.trim() || !form.email.trim() || !form.password) {
         errorMessage.value = "Please complete your name, email address, and password.";
         return;
      }

      isSubmitting.value = true;
      errorMessage.value = null;

      try {
         const payload: RegisterPayload = {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            title: form.title,
         };
         const tokens = await authRepository.register(payload);
         await authStore.establishSession(tokens, authRepository, tokenStorage);
         await navigateTo("/");
      } catch {
         errorMessage.value =
            "Unable to create your account. Please verify your details and retry.";
      } finally {
         isSubmitting.value = false;
      }
   }

   return {
      featureHighlights,
      form,
      isSubmitting,
      errorMessage,
      clearError,
      submitRegister,
   };
}
