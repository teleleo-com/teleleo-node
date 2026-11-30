// Print the prices of Teleleo. Needs no API key.
//
//     node examples/plans.ts

import Teleleo, { type PlanCatalog, type PlanProduct } from 'teleleo';

const client = new Teleleo({ apiKey: null });
const catalog: PlanCatalog = await client.plans.getCatalog({ currency: 'EUR' });

for (const plan of catalog.subscriptions) {
  console.log(`${plan.name}: ${plan.price} ${catalog.currency} per ${plan.period} ${plan.period_type}`);
  for (const feature of plan.features) console.log(`  - ${feature}`);
}

const included = (product: PlanProduct): string =>
  product.subscription_months === null ? 'modem only' : `${product.subscription_months} months included`;
for (const product of catalog.products) {
  if (!product.is_available) continue;
  console.log(
    `${product.title} (${included(product)}): ${product.price} ${catalog.currency}, ${product.url}`,
  );
}
console.log('prices read at', catalog.updated_at, 'UTC');
