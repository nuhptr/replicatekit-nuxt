import type { ApiResponse } from "~/models/api.model";
import type { CheckoutResponse } from "~/models/pricing.model";
import type { ICheckoutRepository, IHttpClient, ITokenStorage } from "./contracts";
import { createNuxtHttpClient } from "./http.service";
import { createCookieTokenStorage } from "./token.service";

/**
 * Concrete repository handling subscription checkout creation.
 */
export class CheckoutRepository implements ICheckoutRepository {
   constructor(
      private readonly http: IHttpClient,
      private readonly tokenStorage: ITokenStorage,
   ) {}

   /**
    * Submits a pending checkout order to `POST /api/checkout` and returns the gateway URL.
    */
   async createCheckout(paymentTotal: number): Promise<CheckoutResponse> {
      const authorization = this.tokenStorage.getAuthorizationHeader();
      if (!authorization) {
         throw new Error("Please sign in before starting checkout.");
      }

      const response = await this.http.post<ApiResponse<CheckoutResponse>, Record<string, unknown>>(
         "/api/checkout",
         {
            payment_total: paymentTotal,
            payment_status: "PENDING",
         },
         {
            headers: { Authorization: authorization },
         },
      );

      return response.data;
   }
}

/**
 * Factory wiring `CheckoutRepository` with the default Nuxt HTTP client and cookie token storage.
 */
export function createCheckoutRepository(
   http: IHttpClient = createNuxtHttpClient(),
   tokenStorage: ITokenStorage = createCookieTokenStorage(),
): ICheckoutRepository {
   return new CheckoutRepository(http, tokenStorage);
}
