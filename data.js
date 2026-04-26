/**
 * data.js — Asset definitions and seed prices
 *
 * Units used (fully metric):
 *   Stocks       → USD per share
 *   Gold/Silver/Platinum → USD per kg
 *   Copper       → USD per kg
 *   Oil (WTI)    → USD per litre  (1 bbl = 158.987 L)
 *   Natural Gas  → USD per GJ
 *   Wheat/Corn   → USD per tonne
 *   Crypto       → USD
 */

const ALL_ASSETS = [
  // ── Stocks ──────────────────────────────────────────────
  { ticker: 'AAPL',  name: 'Apple Inc.',             cat: 'stocks',      icon: '🍎', unit: 'USD' },
  { ticker: 'MSFT',  name: 'Microsoft Corp.',         cat: 'stocks',      icon: '🪟', unit: 'USD' },
  { ticker: 'GOOGL', name: 'Alphabet Inc.',           cat: 'stocks',      icon: '🔍', unit: 'USD' },
  { ticker: 'AMZN',  name: 'Amazon.com Inc.',         cat: 'stocks',      icon: '📦', unit: 'USD' },
  { ticker: 'NVDA',  name: 'NVIDIA Corp.',            cat: 'stocks',      icon: '🎮', unit: 'USD' },
  { ticker: 'META',  name: 'Meta Platforms',          cat: 'stocks',      icon: '👤', unit: 'USD' },
  { ticker: 'TSLA',  name: 'Tesla Inc.',              cat: 'stocks',      icon: '⚡', unit: 'USD' },
  { ticker: 'JPM',   name: 'JPMorgan Chase',          cat: 'stocks',      icon: '🏦', unit: 'USD' },
  { ticker: 'V',     name: 'Visa Inc.',               cat: 'stocks',      icon: '💳', unit: 'USD' },
  { ticker: 'NFLX',  name: 'Netflix Inc.',            cat: 'stocks',      icon: '🎬', unit: 'USD' },
  { ticker: 'AMD',   name: 'Advanced Micro Devices',  cat: 'stocks',      icon: '💻', unit: 'USD' },
  { ticker: 'DIS',   name: 'Walt Disney Co.',         cat: 'stocks',      icon: '🏰', unit: 'USD' },
  { ticker: 'BA',    name: 'Boeing Co.',              cat: 'stocks',      icon: '✈️', unit: 'USD' },
  { ticker: 'UBER',  name: 'Uber Technologies',       cat: 'stocks',      icon: '🚗', unit: 'USD' },

  // ── Commodities (metric units) ───────────────────────────
  { ticker: 'GOLD',   name: 'Gold',            cat: 'commodities', icon: '🥇', unit: '$/kg'    },
  { ticker: 'SILVER', name: 'Silver',          cat: 'commodities', icon: '🥈', unit: '$/kg'    },
  { ticker: 'OIL',    name: 'Crude Oil (WTI)', cat: 'commodities', icon: '🛢️', unit: '$/L'     },
  { ticker: 'NATGAS', name: 'Natural Gas',     cat: 'commodities', icon: '🔥', unit: '$/GJ'    },
  { ticker: 'COPPER', name: 'Copper',          cat: 'commodities', icon: '🟤', unit: '$/kg'    },
  { ticker: 'PLAT',   name: 'Platinum',        cat: 'commodities', icon: '⬜', unit: '$/kg'    },
  { ticker: 'WHEAT',  name: 'Wheat',           cat: 'commodities', icon: '🌾', unit: '$/tonne' },
  { ticker: 'CORN',   name: 'Corn',            cat: 'commodities', icon: '🌽', unit: '$/tonne' },

  // ── Crypto ───────────────────────────────────────────────
  { ticker: 'BTC',  name: 'Bitcoin',      cat: 'crypto', icon: '₿',  unit: 'USD' },
  { ticker: 'ETH',  name: 'Ethereum',     cat: 'crypto', icon: 'Ξ',  unit: 'USD' },
  { ticker: 'SOL',  name: 'Solana',       cat: 'crypto', icon: '◎',  unit: 'USD' },
  { ticker: 'BNB',  name: 'Binance Coin', cat: 'crypto', icon: '🔶', unit: 'USD' },
  { ticker: 'XRP',  name: 'Ripple',       cat: 'crypto', icon: '✕',  unit: 'USD' },
  { ticker: 'ADA',  name: 'Cardano',      cat: 'crypto', icon: '₳',  unit: 'USD' },
  { ticker: 'DOGE', name: 'Dogecoin',     cat: 'crypto', icon: '🐶', unit: 'USD' },
  { ticker: 'AVAX', name: 'Avalanche',    cat: 'crypto', icon: '🔺', unit: 'USD' },
];

/**
 * Seed prices in metric units.
 *
 * Conversion references used:
 *   Gold/Silver/Platinum: price_per_oz × 32.1507  (troy oz → kg)
 *   Copper:               price_per_lb × 2.20462  (lb → kg)
 *   Oil:                  price_per_bbl ÷ 158.987 (bbl → litre)
 *   Natural Gas:          price_per_MMBtu × 0.9478 (MMBtu → GJ)
 *   Wheat/Corn:           price_per_bushel × ~36–39 (bu → tonne, crop-specific)
 */
const SEED_PRICES = {
  // Stocks (approx. USD/share)
  AAPL: 212,  MSFT: 415,  GOOGL: 171, AMZN: 202,
  NVDA: 875,  META: 505,  TSLA: 180,  JPM:  205,
  V:    280,  NFLX: 625,  AMD:  155,  DIS:  112,
  BA:   165,  UBER: 77,

  // Commodities (metric)
  GOLD:   106800,   // ~$3320/troy oz → $/kg
  SILVER:   1061,   // ~$33/troy oz   → $/kg
  OIL:      0.522,  // ~$83/bbl       → $/L
  NATGAS:   1.99,   // ~$2.10/MMBtu   → $/GJ
  COPPER:   9.92,   // ~$4.50/lb      → $/kg
  PLAT:   33757,    // ~$1050/troy oz → $/kg
  WHEAT:    213,    // ~$5.80/bu      → $/tonne
  CORN:     173,    // ~$4.40/bu      → $/tonne

  // Crypto (USD)
  BTC:  95000, ETH:  3200, SOL: 185, BNB: 620,
  XRP:  0.58,  ADA:  0.45, DOGE: 0.18, AVAX: 38,
};
