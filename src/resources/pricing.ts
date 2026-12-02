// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import { APIResource } from '../resource.js';
import type { Pricing } from '../types/models.js';
import type { PricingGetParams } from '../types/params.js';
/**
 * Prices and texts of a Teleleo site: the subscriptions, the products and the features, in the language of the site. Public, without a key.
 */
export class PricingResource extends APIResource {
  /**
   * Prices and texts of a Teleleo site.
   *
   * What a Teleleo site shows next to its prices, in one request: the subscriptions of the cabinet (monthly and yearly, paid per modem) and the products of the store (the modem alone, the modem with months of subscription and the modem with a lifetime subscription), each with its prices in every currency it has one in, and the features the site lists, all named in the language asked for. Look a subscription and a product up by id: keys that never change, the plan and handle of GET /plan. The subscriptions and products, their order, prices, url and is_available are those of GET /plan; site and lang change only the texts. A text without a translation into lang is answered in English. Public, without a key: no auth-key is needed, but a key sent with it must be valid, or the answer is 401. The answer is cached for 5 minutes, so a new price or text shows within 5 minutes; when Shopify cannot be read, the last good prices and texts are served for up to 24 hours, and texts of lang that cannot be read are answered in English. Only when there are no prices, or no texts in lang nor in English, to serve the answer is 503 PRICING_UNAVAILABLE.
   *
   * Error codes (`errorMessage`): PRICING_SITE_NOT_SUPPORTED, PRICING_LANGUAGE_NOT_SUPPORTED, PRICING_UNAVAILABLE.
   *
   * Needs no API key: a client made with `apiKey: null` can call it. A key the client has is sent, and it must be valid.
   */
  get(params: PricingGetParams = {}, options?: RequestOptions): Promise<Pricing> {
    return this._client
      .request('GET', '/pricing', {
        query: { site: params.site, lang: params.lang },
        keyOptional: true,
        options,
      })
      .then((data) => data as Pricing);
  }
}
