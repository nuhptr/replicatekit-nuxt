/**
 * Represents an active or historical user subscription record.
 */
export interface UserSubscription {
   readonly id: number;
   readonly status?: string;
}

/**
 * Authenticated user profile returned by `/api/user`.
 */
export interface UserProfile {
   readonly id: number;
   readonly name: string;
   readonly email: string;
   readonly title?: string;
   readonly profile_photo_url: string;
   readonly subscription?: readonly UserSubscription[];
}

/**
 * Narrow user summary slice passed to header/menu UI components (ISP).
 */
export interface UserMenuSummary {
   readonly name: string;
   readonly email: string;
   readonly profilePhotoUrl: string;
}

/**
 * Bearer authentication token pair returned after login or registration.
 */
export interface AuthTokenPair {
   readonly access_token: string;
   readonly token_type: string;
}

/**
 * Credentials submitted to `/api/login`.
 */
export interface LoginCredentials {
   readonly email: string;
   readonly password: string;
}

/**
 * Registration payload submitted to `/api/register`.
 */
export interface RegisterPayload {
   readonly name: string;
   readonly email: string;
   readonly password: string;
   readonly title: string;
}

/**
 * Feature highlight item rendered alongside the registration form.
 */
export interface AuthFeatureHighlight {
   readonly id: string;
   readonly icon: "layer" | "badge" | "book";
   readonly title: string;
   readonly description: string;
}

/**
 * Immutable list of pro benefits showcased on the Sign Up page.
 */
export const AUTH_FEATURE_HIGHLIGHTS: readonly AuthFeatureHighlight[] = Object.freeze([
   {
      id: "customizable",
      icon: "layer",
      title: "Customizable",
      description: "Accelerate your work with our millions of ready-to-use design projects.",
   },
   {
      id: "fortune",
      icon: "badge",
      title: "500 Fortune",
      description: "Accelerate your work with our millions of ready-to-use design projects.",
   },
   {
      id: "documentation",
      icon: "book",
      title: "Documentation",
      description: "Accelerate your work with our millions of ready-to-use design projects.",
   },
]);
