import createClient from 'openapi-fetch'
import type { paths } from './openapi.js'

/** Must match API_BASE_URL in rewardlayers-api/shared/constants.ts */
const DEFAULT_BASE_URL = 'https://api.rewardlayers.com'

export interface RewardLayersOptions {
  /** Your API key (Bearer token) */
  apiKey: string
  /** Base URL override (defaults to https://api.rewardlayers.com) */
  baseUrl?: string
  /** Custom fetch implementation (for testing or Node.js polyfills) */
  fetch?: typeof globalThis.fetch
}

/**
 * RewardLayers API client — type-safe, auto-generated from the OpenAPI spec.
 *
 * @example
 * ```ts
 * const rl = new RewardLayers({ apiKey: 'rl_...' })
 *
 * const { data } = await rl.stores.search({ query: { q: 'nike' } })
 * const { data: rates } = await rl.rates.get('nike')
 * const { data: stack } = await rl.stack.compute({ body: { store: 'nike', cards: ['chase-freedom-flex'] } })
 * ```
 */
export class RewardLayers {
  private client: ReturnType<typeof createClient<paths>>

  constructor(options: RewardLayersOptions) {
    this.client = createClient<paths>({
      baseUrl: options.baseUrl ?? DEFAULT_BASE_URL,
      headers: {
        Authorization: `Bearer ${options.apiKey}`,
      },
      fetch: options.fetch,
    })
  }

  /** Store search and lookup */
  stores = {
    /** Search stores by name */
    search: (params: { query: { q: string; limit?: number; page?: number } }) =>
      this.client.GET('/v1/stores/search', { params }),

    /** Get store details by slug */
    get: (slug: string) => this.client.GET('/v1/stores/{slug}', { params: { path: { slug } } }),

    /** Get store metadata */
    meta: (slug: string) =>
      this.client.GET('/v1/stores/{slug}/meta', { params: { path: { slug } } }),

    /** Get related stores */
    related: (slug: string) =>
      this.client.GET('/v1/stores/{slug}/related', { params: { path: { slug } } }),

    /** Get deal signals for a store */
    signals: (slug: string) =>
      this.client.GET('/v1/stores/{slug}/signals', { params: { path: { slug } } }),

    /** Get reward profile for a store */
    profile: (slug: string) =>
      this.client.GET('/v1/stores/{slug}/profile', { params: { path: { slug } } }),
  }

  /** Portal cashback rates */
  rates = {
    /** Get portal rates for a store */
    get: (slug: string) => this.client.GET('/v1/rates/{slug}', { params: { path: { slug } } }),

    /** Get rate history (Business+) */
    history: (slug: string) =>
      this.client.GET('/v1/rates/{slug}/history', { params: { path: { slug } } }),
  }

  /** Multi-layer cashback stack computation */
  stack = {
    /** Compute optimal stack — pass `cards` for personalized results */
    compute: (params: { body: { store: string; cards?: string[] } }) =>
      this.client.POST('/v1/stack', params),

    /** Optimize card portfolio across multiple stores (Business+) */
    optimize: (params: {
      body: { cards: string[]; stores?: string[]; mode?: 'byStore' | 'byCard' }
    }) => this.client.POST('/v1/optimize', params),
  }

  /** Gift card discounts */
  giftcards = {
    /** Get gift card providers for a store */
    get: (slug: string) => this.client.GET('/v1/giftcards/{slug}', { params: { path: { slug } } }),

    /** Get gift card discount history (Business+) */
    history: (slug: string) =>
      this.client.GET('/v1/giftcards/{slug}/history', { params: { path: { slug } } }),
  }

  /** Card-linked offers */
  clo = {
    /** Get CLO offers for a store */
    get: (slug: string) => this.client.GET('/v1/clo/{slug}', { params: { path: { slug } } }),
  }

  /** Hot deals */
  deals = {
    /** Get trending deals, optionally filtered by store slug */
    hot: (params?: { query?: { slug?: string; limit?: number } }) =>
      this.client.GET('/v1/deals/hot', { params }),
  }

  /** Credit card data */
  cards = {
    /** Search credit cards by name/bank, or filter by bonus category (earnsOn + minRate). */
    search: (params: {
      query: {
        q?: string
        earnsOn?: string
        minRate?: number
        limit?: number
        page?: number
      }
    }) => this.client.GET('/v1/cards', { params }),

    /** Get credit card details */
    get: (id: string) => this.client.GET('/v1/cards/{id}', { params: { path: { id } } }),
  }

  /** Reference data */
  reference = {
    /** List all portals */
    portals: () => this.client.GET('/v1/portals'),

    /** List all categories */
    categories: () => this.client.GET('/v1/categories'),

    /** Get stores in a category */
    category: (slug: string) =>
      this.client.GET('/v1/categories/{slug}', { params: { path: { slug } } }),
  }

  /** API key usage */
  usage = {
    /** Get current usage stats */
    get: () => this.client.GET('/v1/usage'),
  }
}

export type { paths } from './openapi.js'
