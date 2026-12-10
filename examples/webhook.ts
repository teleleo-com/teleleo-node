// Receive the modem webhook: check the signature over the raw body, then read the event.
//
//     export TELELEO_SIGNING_SECRET=whsec_...   # from client.webhooks.rotateSigningSecret()
//     node examples/webhook.ts                  # listens on port 3000

import { createHmac, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';

import type { DongleNetworkWebhookEvent } from 'teleleo';

const secret = process.env.TELELEO_SIGNING_SECRET ?? '';
if (!secret) throw new Error('Set TELELEO_SIGNING_SECRET: without a secret any request would pass the check');

// v1=<hex>: HMAC-SHA256 of "<timestamp>.<raw body>" with the whole secret string as the key. For 24 hours
// after a rotation the header carries a second v1= made with the previous secret.
function isValid(rawBody: Buffer, timestamp: string, signature: string): boolean {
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

const seen = new Set<string>();

createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on('data', (chunk: Buffer) => chunks.push(chunk));
  req.on('end', () => {
    const rawBody = Buffer.concat(chunks);
    const timestamp = String(req.headers['x-teleleo-timestamp'] ?? '');
    const signature = String(req.headers['x-teleleo-signature'] ?? '');
    if (!isValid(rawBody, timestamp, signature)) {
      res.writeHead(401).end();
      return;
    }
    const event = JSON.parse(rawBody.toString('utf8')) as DongleNetworkWebhookEvent;
    // The same event can arrive more than once, and events can arrive out of order.
    if (!seen.has(event.event_id)) {
      seen.add(event.event_id);
      console.log(event.occurred_at, event.event, event.dongle.dongle_id, event.dongle.name);
    }
    res.writeHead(204).end();
  });
}).listen(3000);
