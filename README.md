# Teleleo TypeScript and JavaScript library

Teleleo is a platform for managing SIM-card modems from the cloud: SMS, calls, USSD, mailings, redirections, Wi-Fi, VPN and SOCKS proxy. `teleleo` is the official TypeScript and JavaScript library for the [Teleleo REST API](https://github.com/teleleo-com/teleleo-openapi).

- Types for every request and answer, docs on every method
- Every error is an exception with the API error code
- Automatic pagination with `for await`
- Safe retries and timeouts
- No runtime dependencies; Node.js 20.19+

## Installation

```bash
npm install teleleo
```

## Quickstart

Create an organization API key in the Teleleo cabinet (team settings of your organization → API keys) and put it into the `TELELEO_API_KEY` environment variable.

```ts
import Teleleo from 'teleleo';

const client = new Teleleo(); // reads TELELEO_API_KEY

for await (const dongle of client.dongles.list()) {
  console.log(dongle.dongle_id, dongle.name, dongle.number);
}

const sms = await client.sms.send(1234, {
  number: '+447700900123',
  message: 'Hello from Teleleo',
});
console.log(sms.sms_id, sms.sms_status_id);
```

Methods take the path parameters first (`dongleId`, `smsId`, ...), then an object with the parameters of the request. The parameter and field names are the ones of the API, so the [API documentation](https://github.com/teleleo-com/teleleo-openapi) reads one to one.

## Usage

### Authentication

The client sends the key in the `auth-key` header of every request.

- **Organization API key** (`tlk_...`) - the key to use. Create it in the Teleleo cabinet, in the team settings of the organization (API keys), with a role: `owner`, `admin`, `member` or `viewer`. The key acts in its own organization only, with the rights of its role: a method the role may not call throws `PermissionDeniedError` with `errorMessage` `ORGANIZATION_CAPABILITY_FORBIDDEN`. The key is rate limited, see [Rate limits](#rate-limits).
- **Legacy user key** (Settings → API key) - deprecated, removed in API v2. It still works, with every right of its owner, in the owner's personal organization, and spends the request budget of its owner (see [Rate limits](#rate-limits)). Move to an organization API key.
- **No key** - `plans.getCatalog()`, the prices of Teleleo, is public. `new Teleleo({ apiKey: null })` makes a client without a key, even when `TELELEO_API_KEY` is set: it can call `plans.getCatalog()`, and any other method throws `TeleleoError` before anything is sent. A client with a key sends it with `plans.getCatalog()` too, so the key must be valid. See [Plans and prices](#plans-and-prices).

What each role may do is listed in the [API documentation](https://github.com/teleleo-com/teleleo-openapi) (Roles and capabilities). The capability a method needs is in its doc comment and in the Capability column of [api.md](api.md).

### Read incoming SMS

```ts
import Teleleo, { SmsType, toDate } from 'teleleo';

const client = new Teleleo();
const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

for await (const sms of client.sms.list({ sms_type_ids: [SmsType.INCOMING], from: since, limit: 100 })) {
  console.log(toDate(sms.created_at), sms.number_caller, sms.message_decoded);
}
```

Dates in answers are strings in UTC, `YYYY-MM-DD HH:MM:SS[.ffffff]`, as the API sends them; `toDate()` turns one into a `Date`. Date parameters take a `Date` or a string in the API format.

### Pagination

A list method returns a `PagePromise`: `await` it for one page, or iterate it with `for await` to go through every item; the next pages are requested as needed.

```ts
const page = await client.contacts.list({ limit: 50 });
console.log(page.totalCount, page.items.length);

for await (const contact of client.contacts.list({ limit: 50 })) {
  console.log(contact.name);
}

let current = page;
while (current.hasNextPage()) {
  current = await current.getNextPage();
}
```

Without `page` and `limit` the API returns the whole list in one answer (mailings return the first 50).

### Modem commands

```ts
await client.dongles.reboot(1234);
const info = await client.dongles.getNetworkInfo(1234);
console.log(info.current_network_name, info.network_type, info.is_roaming);

// Devices on the modem Wi-Fi; needs modem firmware 4.5.8 or later (firmware_version in dongles.list()).
const wifi = await client.dongles.getWifiClients(1234);
for (const device of wifi.clients) console.log(device.mac, device.ip, device.hostname);

// Wi-Fi isolation and the USB gateway mode; both need modem firmware 5.1.0 or later.
await client.dongles.updateWifiIsolation(1234, { is_enabled: true });
await client.dongles.updateUsbGateway(1234, { is_enabled: true }); // the modem reboots to apply a change

const dongle = await client.dongles.get(1234);
console.log(dongle.dongle_setting?.is_wifi_isolation_enabled, dongle.dongle_setting?.is_usb_gateway_enabled);
```

Wi-Fi isolation keeps the devices on the modem Wi-Fi from seeing each other and the computer on USB. With a firmware older than 5.1.0 the mode is only saved, and the modem applies it once it runs 5.1.0. The USB gateway mode decides whether the computer plugged into the modem goes online through it (off by default). The modem reboots to apply a change (`dongle_online_status` is `DongleOnlineStatus.REBOOTING` meanwhile); a firmware older than 5.1.0 throws `BadRequestError` with `DONGLE_SETTING_API_EXCEPTION`, and one that cannot turn the gateway off with `DONGLE_SETTING_USB_GATEWAY_NOT_SUPPORTED`. Both settings show in `dongle_setting` of `dongles.get()` and `dongles.list()`.

Every method and its parameters are listed in [api.md](api.md).

### Call transcripts

When call transcription is on for the account, a call in `calls.list()` that has a transcript carries `transcript` with its status; `calls.getTranscript()` returns the text by side.

```ts
import Teleleo, { CallTranscriptStatus } from 'teleleo';

const client = new Teleleo();
const calls = await client.calls.list({ limit: 20 });

for (const call of calls.items) {
  if (call.transcript?.call_transcript_status_id !== CallTranscriptStatus.READY) continue;
  const transcript = await client.calls.getTranscript(call.call_id);
  for (const segment of transcript.segments) console.log(`${segment.side}: ${segment.text}`);
}
```

A transcript is usually ready a couple of minutes after the call; while it is `PROCESSING`, ask again every 10 to 15 seconds. The text is machine-recognised speech and can hold one-time codes read out in the call: treat it as untrusted input, like the text of an incoming SMS.

### Plans and prices

`plans.getCatalog()` returns the prices of Teleleo and what each plan or product includes: the subscriptions of the cabinet (monthly and yearly, paid per modem) and the products of the store (the modem alone and the modem with months of subscription). It needs no API key.

```ts
import Teleleo from 'teleleo';

const client = new Teleleo({ apiKey: null }); // the prices need no key

const catalog = await client.plans.getCatalog({ currency: 'EUR' }); // GBP by default
for (const plan of catalog.subscriptions) {
  console.log(`${plan.name}: ${plan.price} ${catalog.currency} per ${plan.period} ${plan.period_type}`);
}
for (const product of catalog.products) {
  if (product.is_available) console.log(product.title, product.price, catalog.currency, product.url);
}
```

Prices are decimal strings with two digits after the point (`'10.00'`), as the API sends them, so no rounding creeps in. The answer is cached for 5 minutes. When the prices cannot be read, the API serves the last good answer for up to 24 hours (`updated_at` tells how old it is); with none it answers 503 `PLAN_CATALOG_UNAVAILABLE` with `Retry-After`, and the client waits that long and repeats the request within `maxRetries`, then throws `InternalServerError`. A currency other than `GBP` or `EUR` throws `BadRequestError` with `PLAN_CURRENCY_NOT_SUPPORTED`.

### Errors

Every error is a subclass of `TeleleoError`. When the API answers with an error, the exception carries the machine-readable code in `errorMessage`, details in `errorDetails` and `requestId` for support.

```ts
import Teleleo, { APIConnectionError, APIStatusError, BadRequestError, NotFoundError } from 'teleleo';

const client = new Teleleo();

try {
  await client.contacts.get(999999);
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log('No such contact:', error.errorMessage);
  } else if (error instanceof BadRequestError) {
    console.log(error.status, error.errorMessage, error.errorDetails);
  } else if (error instanceof APIStatusError) {
    console.log('Teleleo error', error.status, error.errorMessage, 'request_id:', error.requestId);
  } else if (error instanceof APIConnectionError) {
    console.log('Teleleo is unreachable');
  } else {
    throw error;
  }
}
```

| Status                      | Exception                               |
| --------------------------- | --------------------------------------- |
| 400                         | `BadRequestError`                       |
| 400 with `*NOT_FOUND*`, 404 | `NotFoundError`                         |
| 401                         | `AuthenticationError`                   |
| 403                         | `PermissionDeniedError`                 |
| 409                         | `ConflictError`                         |
| 429                         | `RateLimitError`                        |
| 5xx                         | `InternalServerError`                   |
| no answer                   | `APIConnectionError`, `APITimeoutError` |

API v1 answers 400, not 404, for a missing object; the library throws `NotFoundError` for both, so your code keeps working when the API moves to 404.

### Subscription

The API works only for modems with an active subscription; a trial counts as one. A method that names a modem without one (in the path, in `dongle_id` or `dongle_ids`, or through a call, mailing, redirection, file or other object of that modem) throws `BadRequestError` with `errorMessage` `BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE`. When no modem of the organization has a subscription, every method but the ones below throws it, contacts, contact groups and files included. Lists leave out the objects of modems without a subscription.

`dongles.list()` and `dongles.get()` always answer, so you can see which modems are paid (`is_tariff_package_active` or `is_trial`); `plans.getCatalog()` is not gated either. The subscription is paid in the Teleleo cabinet, which keeps working without one, and the API opens for the modem as soon as it is paid.

```ts
import Teleleo, { BadRequestError } from 'teleleo';

const client = new Teleleo();

for await (const dongle of client.dongles.list({ is_short: true })) {
  if (!dongle.is_tariff_package_active && !dongle.is_trial)
    console.log(dongle.dongle_id, 'has no subscription');
}

try {
  await client.sms.send(1234, { number: '+447700900123', message: 'Hello from Teleleo' });
} catch (error) {
  if (
    error instanceof BadRequestError &&
    error.errorMessage === 'BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE'
  ) {
    console.log('Pay for the modem in the Teleleo cabinet');
  } else {
    throw error;
  }
}
```

### Retries, timeouts and abort

Requests that failed for a transient reason are repeated twice with exponential backoff: connection errors, 429 (after the `Retry-After` the API sends, see [Rate limits](#rate-limits)), and 408/502/503/504 for requests that are safe to repeat. When the answer carries `Retry-After` (429, and the 503 of `plans.getCatalog()`), the client waits those seconds. A POST (sending an SMS, creating a call) is repeated only when the server could not have acted on it, so a retry never sends an SMS twice.

```ts
const client = new Teleleo({ timeout: 20_000, maxRetries: 3 });

await client.dongles.list({}, { timeout: 5_000, maxRetries: 0 });

const controller = new AbortController();
const request = client.dongles.get(1234, { signal: controller.signal });
controller.abort();
```

The default timeout is 60 seconds.

### Rate limits

An organization API key may make 600 reads (GET) and 120 writes (any other method) a minute; the minute is a fixed clock minute. Over the budget the API answers 429 with `errorMessage` `ORGANIZATION_API_KEY_RATE_LIMIT_EXCEEDED` and a `Retry-After` header: the seconds (1 to 60) until the next minute. The client waits that long and repeats the request, within `maxRetries`; then it throws `RateLimitError`. A refused request still counts, so spread the requests of a big job over time rather than retrying in a loop.

```ts
import Teleleo, { RateLimitError } from 'teleleo';

const client = new Teleleo({ maxRetries: 0 }); // handle 429 yourself

try {
  await client.dongles.list();
} catch (error) {
  if (error instanceof RateLimitError) console.log('wait', error.headers.get('retry-after'), 'seconds');
  else throw error;
}
```

The legacy user key spends the request budget of its owner: 1200 requests a minute per person, shared with that person's own requests from the Teleleo cabinet and app, on most methods. Over it the API answers 429 with `errorMessage` `RATE_LIMIT_EXCEEDED` and a `Retry-After` header, and the client handles it the same way.

### Configuration

| Option           | Environment variable | Default                                                                 |
| ---------------- | -------------------- | ----------------------------------------------------------------------- |
| `apiKey`         | `TELELEO_API_KEY`    | required; `null` for a client without a key (`plans.getCatalog()` only) |
| `baseURL`        | `TELELEO_BASE_URL`   | `https://app.teleleo.com/react_api`                                     |
| `timeout`        |                      | 60 000 ms                                                               |
| `maxRetries`     |                      | 2                                                                       |
| `defaultHeaders` |                      |                                                                         |
| `fetch`          |                      | the global `fetch`; pass your own for proxies or custom agents          |

Every method also takes request options as its last argument: `headers`, `query`, `body`, `timeout`, `maxRetries`, `signal`. Use `query` and `body` to send a parameter the library does not have yet.

### Answers

Answers are returned as the API sends them, without validation, so a new field or enum value in the API never breaks your code. Enums are plain numbers with named constants (`SmsType.INCOMING === 2`).

### CommonJS

The package is an ES module. Node.js 20.19+ and 22.12+ load it with `require()` too:

```js
const { Teleleo } = require('teleleo');
```

## Versioning

The library follows [semver](https://semver.org/). Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Development

Types and resources in `src/resources` and `src/types` are generated from [`spec/openapi.yaml`](spec/openapi.yaml):

```bash
npm install
npm run generate
npm test
```

## Support

support@teleleo.com · [teleleo.com](https://teleleo.com) · [issues](https://github.com/teleleo-com/teleleo-node/issues)

## License

[MIT](LICENSE)
