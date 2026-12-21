# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/).

## [0.7.0] - 2026-12-23

Supports Teleleo API 1.10.0 (99 operations).

### Added

- `sipAccounts` resource: `list()`, `create()`, `get()`, `update()`, `delete()` and `regeneratePassword()` for the SIP accounts of an integration (`/sip-account`). An organization API key of type standard with `call.make` creates a SIP account for a person without a Teleleo account (`name`, `dongle_ids`); the answer carries the login, the password and `pbx_sip_connections` to register at, and the SIP login of each bound modem to dial `<pbx_sip_user>#<number>`. The legacy user key is refused. Model `SipAccount`; `PbxSipConnection` has `pbx_sip_protocol` `WSS` in it.
- `sim_state_id` 5, no mobile network, is reported now: another SIM card than the one on record that is still not on the mobile network at the second check in a row.

### Changed

- Phone numbers with formatting are normalised by the API: `+7 (993) 611-51-89` is stored as `+79936115189` in contacts, outgoing SMS, calls, call scenarios, mailings and `dongles.setNumber()`. A contact whose number exists in another format is refused with `CONTACT_ERROR_IDENTIFIER_ALREADY_EXISTS_SAME_NUMBER`. See the API 1.10.0 changelog.

## [0.6.0] - 2026-12-17

Supports Teleleo API 1.8.0 and 1.9.0 (93 operations). No method is added or removed.

### Added

- `sim_state_id` on modems in `dongles.list()` (not with `is_short: true`), `dongles.get()`, `dongles.update()` and the modem of a mailing: what the modem said about its SIM card at the last check, 1 ready, 2 no SIM card, 3 PIN required, 4 PUK required (5 no mobile network, 6 not readable and 7 unknown are reserved, not reported yet). `null` until the first check or when the firmware of the modem cannot tell. Whether SMS, calls and USSD go through stays `is_sim_inserted`.

### Changed

- `pricing.get()` resolves to the answer instead of throwing `InternalServerError` when no texts can be read at all: the subscriptions and products are named in English and `features` is empty. `InternalServerError` with `PRICING_UNAVAILABLE` now means that there are no prices to serve. The API sends `Cache-Control` with the answer (`public, max-age=60`, or `no-store` for an answer that stands in for a better one); the library does not cache.
- `publicVpn.enable()` documents `DONGLE_PUBLIC_VPN_TUNNEL_CONFLICT_EXCEPTION`: when another VPN tunnel on the server points at the address of the modem, it throws `ConflictError` with a sentence for the user in `errorDetails`, instead of `InternalServerError`.

### Fixed

- `pricing.get()` no longer returns a product with `prepaid` of 0 months: the modem alone has `prepaid` `null`, and a product with months of subscription is left out while the store has 0 months for it.

## [0.5.0] - 2026-12-10

Supports Teleleo API 1.7.0 (93 operations).

### Added

- `webhooks.get()`, `webhooks.set({ url })` and `webhooks.delete()`: the modem webhook of the organization, one URL that gets `dongle.offline` and `dongle.online` of its modems (type `OrganizationWebhook`). `DongleNetworkWebhookEvent` types the body Teleleo POSTs there. Reading needs `automation.view`, changing `automation.manage`.
- `webhooks.getSigningSecret()`, `webhooks.rotateSigningSecret()` and `webhooks.deleteSigningSecret()`: the secret that signs every request Teleleo sends to the organization, the webhook, HTTP redirections and the SMS status callback (type `OrganizationSigningSecret`, capability `api_key.manage`). The [README](README.md#modem-webhook-and-request-signing) and [`examples/webhook.ts`](examples/webhook.ts) show how to check `X-Teleleo-Signature`. Until the API has these features, the six methods throw `InternalServerError` with `ORGANIZATION_WEBHOOK_UNAVAILABLE` or `ORGANIZATION_SIGNING_SECRET_UNAVAILABLE`.
- `call_failure_reason_id` (`CallFailureReason`) and `dongle_error_code` on calls of a call mailing that ended as not received, in `calls.list()`, `calls.get()` and `calls.create()`: nobody answered, the modem could not make the call (with the code it reported), the modem did not confirm the call, or it sent no result within 30 minutes. Both are `null` for any other call.
- `count_successful_calls`, `count_unsuccessful_calls` and `count_pending_calls` on call mailings, `null` for an SMS mailing.
- `is_sim_inserted` on modems in `dongles.list()` (also with `is_short: true`), `dongles.get()`, `dongles.update()` and the modem of a mailing: whether the modem can use its SIM card. Without one, SMS, USSD, calls, call scenarios, planned mailings and `dongles.setNumber()` throw `ConflictError` with `DONGLE_SIM_NOT_INSERTED_EXCEPTION`.

### Changed

- `files.download()` throws `NotFoundError` with `FILE_CONTENT_NOT_FOUND` when the file is known but its content is missing from the storage; it was `InternalServerError`.
- `dongles.enableWifiExtender()` and `dongles.disableWifiExtender()` resolve to `true` when the command reached the modem but its answer was lost, instead of throwing `BadRequestError` with `DONGLE_API_CONNECTION_EXCEPTION`, which now means the command was not sent. `is_wifi_extender_processing` stays `true` until the outcome.
- `dongles.updateWifiIsolation()` and `dongles.updateUsbGateway()` change the mode of a modem one request at a time: a request waits up to 10 seconds for another change of the same modem, then throws `BadRequestError` (`DONGLE_WIFI_API_EXCEPTION` or `DONGLE_SETTING_API_EXCEPTION`). A lost answer of the modem is checked by asking it again for up to 25 seconds.
- A transcript is served for 90 days from its `created_at`: after that `transcript` of the call is absent in `calls.list()` and `calls.getTranscript()` throws `NotFoundError` with `CALL_TRANSCRIPT_NOT_FOUND_EXCEPTION` instead of returning it. Save a transcript you need for longer. Call recordings are not affected.
- `callback_url` of `sms.send()` and `params.url` of HTTP redirections refuse more URLs that do not lead to a public host, such as percent-encoding in the host or a host that turns into a private address once normalized.

### Fixed

- `call_scenario_delivery_error_id` of a call scenario is typed `CallScenarioDeliveryError | null`: the API sends `null` when there is no error, and the spec declares it nullable on the enum. A field whose enum is nullable gets `| null` the same way.

## [0.4.0] - 2026-12-03

Supports Teleleo API 1.6.0: 87 operations.

### Added

- `pricing.get(params?)` (`GET /pricing`): what a Teleleo site shows next to its prices, the subscriptions of the cabinet, the products of the store and the features of the site, named in English, Spanish, French or simplified Chinese (`site`: `'main'`, `'corp'`, `'ai'`, `'it'`; `lang`: `'en'`, `'es'`, `'fr'`, `'zh-CN'`), with the `Pricing`, `PricingSubscription`, `PricingProduct`, `PricingPrices`, `PricingTrial`, `PricingPrepaid` and `PricingFeature` types. One answer carries the prices of every currency as decimal strings (`prices: { GBP: '10.00', EUR: '12.00' }`). It needs no API key. Another `site` or `lang` throws `BadRequestError` with `PRICING_SITE_NOT_SUPPORTED` or `PRICING_LANGUAGE_NOT_SUPPORTED`; a 503 `PRICING_UNAVAILABLE` is repeated after `Retry-After` within `maxRetries`, then throws `InternalServerError`.
- `examples/pricing.ts`, in place of `examples/plans.ts`.
- The doc of a query parameter names its default.

### Removed

- `plans.getCatalog()` with the `PlanCatalog`, `PlanSubscription`, `PlanProduct` and `PlansGetCatalogParams` types: Teleleo API 1.6.0 removed `GET /plan`, which now answers 404, so with 0.3.0 the method throws `NotFoundError`. Use `pricing.get()`: the same subscriptions and products with the same prices, `id` is the former `plan` of a subscription and `handle` of a product, and every currency comes in one answer. `pricing.get()` is now the one method that needs no API key.

### Deprecated

- `mailings.create()` and `public_vpn_endpoint` of modems are `@deprecated`, as the API has deprecated them since 1.0.0: use `mailings.createSms()` or `mailings.createCall()`, and `public_vpn_server.address`. What the API deprecates is marked `@deprecated` in the types and doc comments, and [api.md](api.md) marks the deprecated methods.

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
