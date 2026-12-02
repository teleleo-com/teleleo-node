// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import { APIResource } from '../resource.js';
import type { PlanCatalog } from '../types/models.js';
import type { PlansGetCatalogParams } from '../types/params.js';
/**
 * Prices of Teleleo: the subscriptions of the cabinet and the products of the store. Public, without a key. Deprecated: use Pricing.
 */
export class PlansResource extends APIResource {
  /**
   * List plans and prices.
   *
   * Deprecated since 1.5.0: use GET /pricing, which answers the same subscriptions and products with their prices in every currency, named in the language of a Teleleo site, with the features of the site. Removed in v2, not before 2027-03-10. The prices of Teleleo and what each plan or product includes: the subscriptions of the cabinet (monthly and yearly, paid per modem) and the products of the store (the modem alone, the modem with months of subscription and the modem with a lifetime subscription), each with its price in every currency it has one in (prices: GBP, then EUR), and the free trial of a new modem (trial). Look a subscription up by plan and a product by handle: keys that never change. The subscriptions and products, their order and their prices are the same whatever currency is asked for. Public, without a key, as GET /pricing: no auth-key is needed, but a key sent with it must be valid, or the answer is 401. A subscription costs what the cabinet charges for it; a product costs what the store asks in the market of that currency, with the store page in url. The deprecated currency parameter picks only the currency of the deprecated field price; read the price in the currency you need from prices instead. The answer is cached for 5 minutes, so a new price shows within 5 minutes. When the prices of a currency cannot be read, its last good prices are served for up to 24 hours (updated_at tells how old the oldest of them is). A currency with no prices of the last 24 hours is left out of prices and the answer still comes with what the other currency lists; only when no currency has prices to serve the answer is 503 PLAN_CATALOG_UNAVAILABLE.
   *
   * Error codes (`errorMessage`): PLAN_CURRENCY_NOT_SUPPORTED, PLAN_CATALOG_UNAVAILABLE.
   *
   * Needs no API key: a client made with `apiKey: null` can call it. A key the client has is sent, and it must be valid.
   *
   * @deprecated Use `pricing.get()`. `GET /plan` is removed in Teleleo API v2, not before 2027-03-10.
   */
  getCatalog(params: PlansGetCatalogParams = {}, options?: RequestOptions): Promise<PlanCatalog> {
    return this._client
      .request('GET', '/plan', { query: { currency: params.currency }, keyOptional: true, options })
      .then((data) => data as PlanCatalog);
  }
}
