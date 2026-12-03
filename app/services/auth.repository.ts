import type { ApiResponse } from "~/models/api.model";
import type {
   AuthTokenPair,
   LoginCredentials,
   RegisterPayload,
   UserProfile,
} from "~/models/auth.model";
import type { IAuthRepository, IHttpClient, ITokenStorage } from "./contracts";
import { createNuxtHttpClient } from "./http.service";
import { createCookieTokenStorage } from "./token.service";

/**
 * Concrete repository handling authentication and profile endpoints.
 *
 * Depends strictly on `IHttpClient` and `ITokenStorage` abstractions (DIP).
 */
export class AuthRepository implements IAuthRepository {
   constructor(
      private readonly http: IHttpClient,
      private readonly tokenStorage: ITokenStorage,
   ) {}

   /**
    * Signs in a user via `POST /api/login` and returns the issued token pair.
    */
   async login(credentials: LoginCredentials): Promise<AuthTokenPair> {
      const response = await this.http.post<ApiResponse<AuthTokenPair>, Record<string, unknown>>(
         "/api/login",
         {
            email: credentials.email,
            password: credentials.password,
         },
      );
      return response.data;
   }

   /**
    * Creates a new account via `POST /api/register` and returns the issued token pair.
    */
   async register(payload: RegisterPayload): Promise<AuthTokenPair> {
      const response = await this.http.post<ApiResponse<AuthTokenPair>, Record<string, unknown>>(
         "/api/register",
         {
            name: payload.name,
            email: payload.email,
            password: payload.password,
            title: payload.title,
         },
      );
      return response.data;
   }

   /**
    * Fetches the signed-in user's profile via `GET /api/user` using the stored bearer token.
    */
   async fetchProfile(): Promise<UserProfile> {
      const authorization = this.tokenStorage.getAuthorizationHeader();
      if (!authorization) {
         throw new Error("No authentication token available.");
      }

      const response = await this.http.get<ApiResponse<UserProfile>>("/api/user", {
         headers: { Authorization: authorization },
      });
      return response.data;
   }
}

/**
 * Factory wiring `AuthRepository` with the default Nuxt HTTP client and cookie token storage.
 */
export function createAuthRepository(
   http: IHttpClient = createNuxtHttpClient(),
   tokenStorage: ITokenStorage = createCookieTokenStorage(),
): IAuthRepository {
   return new AuthRepository(http, tokenStorage);
}
