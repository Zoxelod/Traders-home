# 📈 Stock Watchlist

A clean, fully client-side stock watchlist app with live simulated prices, price charts, and support for **stocks**, **commodities**, and **crypto** — all in **metric units**.

![preview](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20dependencies-brightgreen)

---

## ✨ Features

- **Watchlist** — add and remove assets with one click
- **Search** — search by ticker or company name with live suggestions
- **Price charts** — click any asset to see a 1D / 1W / 1M chart
- **Live ticks** — prices update every 3 seconds (simulated)
- **Metric units** — fully metric commodity pricing:
  - Gold, Silver, Platinum → **$/kg**
  - Copper → **$/kg**
  - Crude Oil (WTI) → **$/litre**
  - Natural Gas → **$/GJ**
  - Wheat, Corn → **$/tonne**
- **Dark mode** — respects system preference via `prefers-color-scheme`
- **Filter tabs** — All / Stocks / Commodities / Crypto
- **Zero dependencies** — plain HTML, CSS, and JavaScript

---

## 🚀 Getting started

### Option 1 — Open directly in browser

Just open `index.html` in any modern browser. No build step needed.

### Option 2 — Serve locally

```bash
# Python (built-in)
python3 -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

---

## 📁 File structure

```
stock-watchlist/
├── index.html   # App shell & markup
├── style.css    # All styles (light + dark mode)
├── data.js      # Asset definitions & seed prices
├── app.js       # Core logic (prices, chart, search, render)
└── README.md
```

---

## 🔌 Connecting real market data

Prices are currently **simulated** (seeded from approximate real values). To use live data, replace `initPrices()` and `simulateTick()` in `app.js` with calls to a market API.

### Recommended free APIs

| Provider | Free tier | Notes |
|---|---|---|
| [Finnhub](https://finnhub.io) | 60 req/min | WebSocket support for real-time |
| [Alpha Vantage](https://www.alphavantage.co) | 25 req/day | Good for EOD data |
| [Polygon.io](https://polygon.io) | Delayed 15 min | REST + WebSocket |

### Example (Finnhub REST)

```js
const API_KEY = 'your_finnhub_key';

async function fetchPrice(ticker) {
  const res  = await fetch(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${API_KEY}`);
  const data = await res.json();
  return data.c; // current price in USD
}
```

> ⚠️ Note: Commodity tickers (GOLD, OIL, etc.) use different symbols on each provider.
> You will need to map them manually, e.g. `XAUUSD` for Gold on Finnhub.

---

## 🌍 Metric unit conversion reference

| Commodity | From | To | Factor |
|---|---|---|---|
| Gold / Silver / Platinum | $/troy oz | $/kg | × 32.1507 |
| Copper | $/lb | $/kg | × 2.20462 |
| Crude Oil | $/barrel | $/litre | ÷ 158.987 |
| Natural Gas | $/MMBtu | $/GJ | × 0.9478 |
| Wheat / Corn | $/bushel | $/tonne | × ~36–39 |

---

## 📄 License

MIT — free to use, modify, and distribute.
