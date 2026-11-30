# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/).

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
