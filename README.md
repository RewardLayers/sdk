# @rewardlayers/sdk

TypeScript SDK for the [RewardLayers API](https://rewardlayers.com) — cashback & rewards intelligence.

## Install

```bash
npm install @rewardlayers/sdk
```

## Usage

```typescript
import { RewardLayers } from '@rewardlayers/sdk'

const rl = new RewardLayers({ apiKey: 'rb_YOUR_API_KEY' })

// Search stores
const { data: stores } = await rl.stores.search({ query: { q: 'nike' } })

// Get portal cashback rates
const { data: rates } = await rl.rates.get('nike')

// Compute a multi-layer stack
const { data: stack } = await rl.stack.compute({
  body: { store: 'nike', cards: ['chase-freedom-flex'] },
})

// Get hot deals
const { data: deals } = await rl.deals.hot({ query: { limit: 5 } })

// Search credit cards by bonus category
const { data: cards } = await rl.cards.search({
  query: { earnsOn: 'Groceries', minRate: 3 },
})
```

## API Reference

Full documentation: [docs.rewardlayers.com](https://docs.rewardlayers.com)

## Regenerating Types

The SDK types are auto-generated from the API's OpenAPI spec:

```bash
pnpm generate   # regenerate src/openapi.d.ts
pnpm build      # generate + bundle
```

Requires `../rewardlayers-api/openapi.json` to exist (run the API's OpenAPI generator first).

## License

MIT
