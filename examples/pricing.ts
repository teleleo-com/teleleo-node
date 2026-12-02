// Print the prices of a Teleleo site in Spanish. Needs no API key.
//
//     node examples/pricing.ts

import Teleleo, { type Pricing, type PricingPrices, type PricingProduct } from 'teleleo';

const client = new Teleleo({ apiKey: null });
const pricing: Pricing = await client.pricing.get({ site: 'main', lang: 'es' });

// Prices are decimal strings by currency; a currency the item is not sold in is left out.
const prices = (p: PricingPrices): string =>
  Object.entries(p)
    .map(([currency, amount]) => `${amount} ${currency}`)
    .join(' / ');

for (const plan of pricing.subscriptions) {
  console.log(`${plan.id}: ${plan.name}, ${prices(plan.prices)} per ${plan.period} ${plan.period_type}`);
}

const included = (product: PricingProduct): string => {
  if (product.prepaid === null) return 'modem only';
  if (product.prepaid.period_type === 'lifetime') return 'lifetime subscription';
  return `${product.prepaid.period} months included`;
};
for (const product of pricing.products) {
  if (!product.is_available) continue;
  const trial = product.trial ? `, ${product.trial.period}-${product.trial.period_type} trial` : '';
  console.log(`${product.id}: ${product.name} (${included(product)}${trial}): ${prices(product.prices)}`);
  console.log(`  ${product.url}`);
}

for (const feature of pricing.features) console.log(`- ${feature.text}`);
