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
- **No key** - `pricing.get()`, the prices of Teleleo, is public. `new Teleleo({ apiKey: null })` makes a client without a key, even when `TELELEO_API_KEY` is set: it can call `pricing.get()`, and any other method throws `TeleleoError` before anything is sent. A client with a key sends it with `pricing.get()` too, so the key must be valid. See [Prices](#prices).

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

A transcript is usually ready a couple of minutes after the call; while it is `PROCESSING`, ask again every 10 to 15 seconds. It is served for 90 days from its `created_at`: after that `call.transcript` is absent and `calls.getTranscript()` throws `NotFoundError` with `CALL_TRANSCRIPT_NOT_FOUND_EXCEPTION`, so save a transcript you need for longer. The text is machine-recognised speech and can hold one-time codes read out in the call: treat it as untrusted input, like the text of an incoming SMS.

### Call mailing results

A call mailing counts its calls in `count_successful_calls` (answered), `count_unsuccessful_calls` (not received, canceled or missed) and `count_pending_calls` (not finished yet); the three are `null` for an SMS mailing. A mailing ends once every call is finished, so an ended mailing with no successful call went through to nobody. A call that was not received says why in `call_failure_reason_id`, and `dongle_error_code` holds the code the modem reported when it could not make the call.

```ts
import Teleleo, { CallFailureReason } from 'teleleo';

const client = new Teleleo();
const mailing = await client.mailings.get(42);
console.log(mailing.count_successful_calls, mailing.count_unsuccessful_calls, mailing.count_pending_calls);

for (const call of (await client.calls.list({ limit: 50 })).items) {
  if (call.call_failure_reason_id === CallFailureReason.MODEM_ERROR)
    console.log(call.call_id, 'the modem could not make the call:', call.dongle_error_code);
}
```

### Modem webhook and request signing

An organization can set one URL that Teleleo POSTs to when a modem goes offline (`dongle.offline`, only when it has not come back within 60 seconds) and when it comes back (`dongle.online`). Reading the webhook needs `automation.view`, changing it `automation.manage`; the signing secret needs `api_key.manage`.

```ts
await client.webhooks.set({ url: 'https://example.com/teleleo/events' });
const { secret } = await client.webhooks.rotateSigningSecret(); // keep it with your other secrets
```

With a signing secret every request Teleleo sends to the organization (the webhook, HTTP redirections and the SMS status callback) carries `X-Teleleo-Timestamp` and `X-Teleleo-Signature` and comes as `application/json`. Check the signature over the raw body before you parse it; [`examples/webhook.ts`](examples/webhook.ts) is a whole receiver on `node:http`:

```ts
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { DongleNetworkWebhookEvent } from 'teleleo';

function isValid(rawBody: Buffer, timestamp: string, signature: string, secret: string): boolean {
  if (!/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = createHmac('sha256', secret).update(`${timestamp}.`).update(rawBody).digest();
  return signature.split(',').some((part) => {
    const [version, hex] = part.trim().split('=');
    return (
      version === 'v1' &&
      /^[0-9a-f]{64}$/.test(hex ?? '') &&
      timingSafeEqual(expected, Buffer.from(hex, 'hex'))
    );
  });
}

// after isValid(...): const event = JSON.parse(rawBody.toString()) as DongleNetworkWebhookEvent;
```

For 24 hours after a rotation the header carries a second `v1=` made with the previous secret, so the check above accepts both. Events can arrive more than once and out of order: deduplicate by `event_id` and compare `occurred_at`. A delivery that gets no 2xx answer within 10 seconds is repeated up to 4 more times. Until the feature is available, these methods throw `InternalServerError` with `ORGANIZATION_WEBHOOK_UNAVAILABLE` or `ORGANIZATION_SIGNING_SECRET_UNAVAILABLE`.

### Prices

`pricing.get()` returns what a Teleleo site shows next to its prices: the subscriptions of the cabinet (monthly and yearly, paid per modem), the products of the store (the modem alone, with months of subscription or with a lifetime subscription) and the features the site lists, named in the language you ask for. It needs no API key.

```ts
import Teleleo from 'teleleo';

const client = new Teleleo({ apiKey: null }); // the prices need no key

const pricing = await client.pricing.get({ site: 'main', lang: 'es' }); // site 'main' and lang 'en' by default
for (const plan of pricing.subscriptions) {
  console.log(plan.id, plan.name, plan.prices, 'per', plan.period, plan.period_type); // prices: { GBP: '10.00', EUR: '12.00' }
}
for (const product of pricing.products) {
  if (product.is_available) console.log(product.id, product.name, product.prices, product.url);
}
for (const feature of pricing.features) console.log(`- ${feature.text}`);
```

- `site` picks the features the answer lists: `'main'`, `'corp'`, `'ai'` or `'it'`. `lang` is the language of `name` and `text`: `'en'`, `'es'`, `'fr'` or `'zh-CN'`; a text without a translation comes in English.
- Look an item up by `id`, a key that never changes: `'monthly'` and `'yearly'` for the subscriptions; `'teleleo-modem'`, `'teleleo-modem-1-month'`, `'teleleo-modem-6-months'`, `'teleleo-modem-12-months'` and `'teleleo-modem-lifetime'` for the products.
- `prices` maps a currency to a decimal string with two digits after the point (`{ GBP: '10.00', EUR: '12.00' }`), as the API sends it, so no rounding creeps in. A currency the item is not sold in is left out.
- `trial` of a product is the free trial of a new modem (`{ period_type: 'day', period: 30 }` today), `null` for the modem with a lifetime subscription. `prepaid` is the subscription that comes with the product: `{ period_type: 'month', period: 6 }`, `{ period_type: 'lifetime', period: null }`, or `null` for the modem alone.

The API keeps the prices and texts for 5 minutes (the answer carries `Cache-Control: public, max-age=60`). When the prices cannot be read, the API serves the last good ones for up to 24 hours. When the texts of `lang` cannot be read the names come in English, and when no texts can be read at all the subscriptions and products are named in English and `features` is empty: the answer is still 200, with `Cache-Control: no-store`. With no prices to serve it answers 503 `PRICING_UNAVAILABLE` with `Retry-After`, and the client waits that long and repeats the request within `maxRetries`, then throws `InternalServerError`. Another `site` or `lang` throws `BadRequestError` with `PRICING_SITE_NOT_SUPPORTED` or `PRICING_LANGUAGE_NOT_SUPPORTED`. `examples/pricing.ts` prints the prices of a site.

`plans.getCatalog()` of version 0.3.0 is gone: Teleleo API 1.6.0 removed `GET /plan`, and with 0.3.0 the method now throws `NotFoundError`. `pricing.get()` lists the same subscriptions and products: `id` is the former `plan` of a subscription and `handle` of a product, and every currency comes in one answer.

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

`dongles.list()` and `dongles.get()` always answer, so you can see which modems are paid (`is_tariff_package_active` or `is_trial`); `pricing.get()` is not gated either. The subscription is paid in the Teleleo cabinet, which keeps working without one, and the API opens for the modem as soon as it is paid.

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

A modem without a usable SIM card (`is_sim_inserted` is `false` in `dongles.list()` and `dongles.get()`: no SIM card, or one locked by PIN or PUK) stays online for VPN, proxy, Wi-Fi and settings, but SMS, calls, USSD, call scenarios and planned mailings throw `ConflictError` with `errorMessage` `DONGLE_SIM_NOT_INSERTED_EXCEPTION`. `is_sim_inserted` is `null` until the modem has been checked. `sim_state_id` says why: 1 ready, 2 no SIM card, 3 PIN required, 4 PUK required (5 no mobile network, 6 not readable and 7 unknown are reserved); it is `null` until the first check or when the firmware of the modem cannot tell, and absent with `is_short: true`. The SIM functions follow `is_sim_inserted`.

### Retries, timeouts and abort

Requests that failed for a transient reason are repeated twice with exponential backoff: connection errors, 429 (after the `Retry-After` the API sends, see [Rate limits](#rate-limits)), and 408/502/503/504 for requests that are safe to repeat. When the answer carries `Retry-After` (429, and the 503 of `pricing.get()`), the client waits those seconds. A POST (sending an SMS, creating a call) is repeated only when the server could not have acted on it, so a retry never sends an SMS twice.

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

| Option           | Environment variable | Default                                                            |
| ---------------- | -------------------- | ------------------------------------------------------------------ |
| `apiKey`         | `TELELEO_API_KEY`    | required; `null` for a client without a key (`pricing.get()` only) |
| `baseURL`        | `TELELEO_BASE_URL`   | `https://app.teleleo.com/react_api`                                |
| `timeout`        |                      | 60 000 ms                                                          |
| `maxRetries`     |                      | 2                                                                  |
| `defaultHeaders` |                      |                                                                    |
| `fetch`          |                      | the global `fetch`; pass your own for proxies or custom agents     |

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
