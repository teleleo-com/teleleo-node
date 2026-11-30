// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import { APIResource } from '../resource.js';
import type { PlanCatalog } from '../types/models.js';
import type { PlansGetCatalogParams } from '../types/params.js';
/**
 * Prices of Teleleo: the subscriptions of the cabinet and the products of the store. Public, without a key.
 */
export class PlansResource extends APIResource {
  /**
   * List plans and prices.
   *
   * The prices of Teleleo and what each plan or product includes, in one currency: the subscriptions of the cabinet (monthly and yearly, paid per modem) and the products of the store (the modem alone and the modem with months of subscription). Public, the one operation without a key: no auth-key is needed, but a key sent with it must be valid, or the answer is 401. A subscription costs what the cabinet charges for it; a product costs what the store asks in that currency, with the store page in url. The answer is cached for 5 minutes, so a new price shows within 5 minutes. When the prices cannot be read, the last good answer is served for up to 24 hours (updated_at tells how old it is); with none, 503 PLAN_CATALOG_UNAVAILABLE.
   *
   * Error codes (`errorMessage`): PLAN_CURRENCY_NOT_SUPPORTED, PLAN_CATALOG_UNAVAILABLE.
   *
   * Needs no API key: a client made with `apiKey: null` can call it. A key the client has is sent, and it must be valid.
   */
  getCatalog(params: PlansGetCatalogParams = {}, options?: RequestOptions): Promise<PlanCatalog> {
    return this._client
      .request('GET', '/plan', { query: { currency: params.currency }, keyOptional: true, options })
      .then((data) => data as PlanCatalog);
  }
}
