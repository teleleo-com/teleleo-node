# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/).

## [0.4.0] - 2026-12-03

Supports Teleleo API 1.5.0: 88 operations.

### Added

- `pricing.get(params?)` (`GET /pricing`): what a Teleleo site shows next to its prices, the subscriptions of the cabinet, the products of the store and the features of the site, named in English, Spanish, French or simplified Chinese (`site`: `'main'`, `'corp'`, `'ai'`, `'it'`; `lang`: `'en'`, `'es'`, `'fr'`, `'zh-CN'`), with the `Pricing`, `PricingSubscription`, `PricingProduct`, `PricingPrices`, `PricingTrial`, `PricingPrepaid` and `PricingFeature` types. One answer carries the prices of every currency as decimal strings (`prices: { GBP: '10.00', EUR: '12.00' }`). It needs no API key. Another `site` or `lang` throws `BadRequestError` with `PRICING_SITE_NOT_SUPPORTED` or `PRICING_LANGUAGE_NOT_SUPPORTED`; a 503 `PRICING_UNAVAILABLE` is repeated after `Retry-After` within `maxRetries`, then throws `InternalServerError`.
- `plans.getCatalog()`: `prices` of every subscription and product, the price in every currency as `{ currency, value }` (`PlanPrice`, `value` a number), and `trial`, the free trial of a new modem (`PlanTrial`).
- `examples/pricing.ts`, in place of `examples/plans.ts`.
- The doc of a query parameter names its default.

### Changed

- `plans.getCatalog()` follows the answer of API 1.4.1: `price` is `null` when the item has no price in the currency asked for, and is typed `string | null`; the subscriptions and products are the same whatever `currency` is asked for; `plan` and `handle` are keys that never change, and `handle` no longer follows the address of the store page.

### Deprecated

- `plans.getCatalog()`: use `pricing.get()`, which lists the same subscriptions and products with the same prices. The method is `@deprecated`; the API removes `GET /plan` in v2, not before 2027-03-10. Its `currency` parameter and the `price` fields are `@deprecated` as well: read `prices`.
- `PlanCatalog.currency`: the API no longer sends it (since 1.4.1), so it is `undefined`. The type keeps it as an optional, `@deprecated` field.
- `mailings.create()` and `public_vpn_endpoint` of modems are `@deprecated`, as the API has deprecated them since 1.0.0: use `mailings.createSms()` or `mailings.createCall()`, and `public_vpn_server.address`.

## [0.3.0] - 2026-12-02

Supports Teleleo API 1.3.0: 87 operations.

### Added

- `plans.getCatalog(params?)` (`GET /plan`): the prices of Teleleo in GBP (default) or EUR (`currency`), the subscriptions of the cabinet and the products of the store, with the `PlanCatalog`, `PlanSubscription` and `PlanProduct` types. Prices are decimal strings (`'10.00'`). It needs no API key: `new Teleleo({ apiKey: null })` makes a client without a key, even when `TELELEO_API_KEY` is set, and any other method of that client throws `TeleleoError` before anything is sent.
- `dongles.updateWifiIsolation(dongleId, { is_enabled })` (`PUT /dongle/{dongle_id}/setting/wifi-isolation`) and `dongles.updateUsbGateway(dongleId, { is_enabled })` (`PUT /dongle/{dongle_id}/setting/usb-gateway`), from modem firmware 5.1.0. `dongle_setting` carries `is_wifi_isolation_enabled` and `is_usb_gateway_enabled`.
- `is_lifetime` on `Dongle` and `DongleListItem`: the modem has a lifetime subscription.
- Modems from `dongles.get()` and `dongles.update()` carry `dongle_setting`, `public_vpn_server` and `public_vpn_endpoint`, as in `dongles.list()`.
- README sections Plans and prices and Subscription, and `examples/plans.ts`.

### Changed

- `ClientOptions.apiKey` takes `null`, and `client.apiKey` is `string | null`: it is `null` only for a client made with `apiKey: null`. Without `apiKey` and without `TELELEO_API_KEY` the constructor still throws.
- The API works only for modems with an active subscription; a trial counts as one. A method that names a modem without one throws `BadRequestError` with `BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE`, and so does every method but `dongles.list()`, `dongles.get()` and `plans.getCatalog()` when no modem of the organization has one. Lists leave out the objects of modems without a subscription. Reading, rebooting, the Wi-Fi hotspot, switching a function off and deleting need the subscription too. The mailing methods throw this code instead of `MAILING_MANAGEMENT_DONGLE_TARIFF_INVALID`, and `calls.create()` and `sms.update()` throw it (a `BadRequestError`) instead of `NotFoundError` with `DONGLE_ERROR_DONGLE_NOT_FOUND`.
- The legacy user key spends the request budget of its owner, 1200 requests a minute shared with the cabinet and the app, on most methods. Over it a method throws `RateLimitError` with `RATE_LIMIT_EXCEEDED`, after the client waited for `Retry-After` within `maxRetries`, as for the organization API key.
- `callback_url` of `sms.send()` and `params.url` of a redirection of type 4 or 5 must be an http or https URL of a public host, otherwise `BadRequestError` with `SMS_ERROR_IDENTIFIER_INVALID_CALLBACK_URL` or `PARAMS_NOT_VALID_EXCEPTION`. An e-mail address of a redirection with a control character in it is refused with `PARAMS_NOT_VALID_EXCEPTION`.
- `dongles.get()` and `dongles.update()` with the legacy user key of an account that is not active throw `AuthenticationError` with `UNAUTHORIZED_EXCEPTION` instead of `USER_NOT_ACTIVE`.

### Fixed

- `withOptions({ apiKey: undefined })` keeps the key of the client. It used to read `TELELEO_API_KEY` again, so a copy could get another key or none.
- Modems from `dongles.get()` and `dongles.update()` carry the real `sms_outgoing`, `sms_incoming`, `call_outgoing`, `call_incoming` and `is_wifi_extender_processing`; they were always `0` and `false`.
- `dongles.update()` with an empty `name`, a `name` longer than 255 characters or a `number` longer than 50 throws `BadRequestError` with `REQUEST_VALIDATION_EXCEPTION`, as its doc comment says, instead of `DONGLE_ERROR_ERROR_WHILE_SAVING`. Its doc comment names `DONGLE_ERROR_CALL_SCENARIO_NOT_REMOVED`.
- A modem is `DongleOnlineStatus.UPDATING`, and sending refused with `DONGLE_FIRMWARE_UPDATING_EXCEPTION`, only while it installs a firmware update, no longer from the moment a new firmware is assigned to it.

## [0.2.0] - 2026-11-30

Supports Teleleo API 1.2.0: 84 operations.

### Added

- `calls.getTranscript(callId)` (`GET /call/{call_id}/transcript`): the text of a call by side, with the `CallTranscript` and `CallTranscriptSegment` types and the `CallTranscriptStatus` enum. Calls from `calls.list()` carry `transcript` (`CallTranscriptSummary`) when they have one.
- `dongles.getWifiClients(dongleId)` (`GET /dongle/{dongle_id}/wifi/clients`): the devices on the modem Wi-Fi, from modem firmware 4.5.8. Modems from `dongles.list()` carry `firmware_version`.
- Organization API key (`tlk_...`) in the docs: the key to use, created in the Teleleo cabinet in the team settings of the organization, with a role, sent in the `auth-key` header. A method the role may not call throws `PermissionDeniedError` with `ORGANIZATION_CAPABILITY_FORBIDDEN`.
- The doc comment of every method names the capability the role of an organization API key needs and, where the operation depends on it, the lowest modem firmware; `api.md` has a Capability column.
- Rate limits in the docs and tests: an organization API key over its 600 reads or 120 writes a minute gets 429 `ORGANIZATION_API_KEY_RATE_LIMIT_EXCEEDED`; the client repeats the request after the `Retry-After` seconds within `maxRetries`, then throws `RateLimitError` with that `errorMessage`.

### Changed

- Types and method docs follow API 1.2.0: SMS delivery statuses, new error codes, and the fields that come as `null` or absent when the role of the key lacks a capability.

### Deprecated

- The legacy user key (Settings → API key) still works but is deprecated by the API and will be removed in API v2. Move to an organization API key.

## [0.1.0] - 2026-11-10

First release: a typed client for the 82 operations of Teleleo API v1.0.0, exceptions with API error codes, automatic pagination with `for await`, safe retries and timeouts.
