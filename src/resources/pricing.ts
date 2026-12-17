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
   * What a Teleleo site shows next to its prices, in one request: the subscriptions of the cabinet (monthly and yearly, paid per modem) and the products of the store (the modem alone, the modem with months of subscription and the modem with a lifetime subscription), each with its prices in every currency it has one in, and the features the site lists, all named in the language asked for. Look a subscription and a product up by id: keys that never change. The subscriptions and products, their order, prices, url and is_available are the same for every site and lang, which change only the texts. A text without a translation into lang is answered in English. Public, without a key: no auth-key is needed, but a key sent with it must be valid, or the answer is 401; a cache that keeps an answer (Cache-Control) may serve it without checking the key. The prices and texts are kept for 5 minutes; the first request after that is still answered with them while they are read again, and an answer may be kept for a minute more (Cache-Control). When Shopify cannot be read, the last good prices and texts are served for up to 24 hours. Texts of lang that cannot be read are answered in English; when no texts can be read at all, the subscriptions and products are named in English and features is empty. Only when there are no prices to serve the answer is 503 PRICING_UNAVAILABLE. A complete answer carries Cache-Control: public, max-age=60; one that stands in for a better answer (English instead of lang, no texts, or without the prices of a currency that cannot be read now) carries Cache-Control: no-store.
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
