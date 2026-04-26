/**
 * app.js — Stock Watchlist core logic
 *
 * NOTE: Prices are simulated (seeded from real approximate values).
 * To use live data, replace `initPrices()` and `simulateTick()` with
 * calls to a real market API such as:
 *   - Finnhub  (https://finnhub.io)  — free tier available
 *   - Alpha Vantage (https://www.alphavantage.co) — free tier available
 *   - Polygon.io (https://polygon.io) — free tier available
 */

'use strict';

// ── State ─────────────────────────────────────────────────────────────────────

let watchlist    = ['AAPL', 'GOLD', 'OIL', 'BTC', 'NVDA', 'TSLA'];
let prices       = {};
let selectedTicker = null;
let chartPeriod  = 1;
let chartCache   = {};
let activeTab    = 'all';

// ── Price simulation ───────────────────────────────────────────────────────────

function initPrices() {
  ALL_ASSETS.forEach(asset => {
    const base = SEED_PRICES[asset.ticker] || 100;
    const move = (Math.random() - 0.48) * base * 0.02;
    prices[asset.ticker] = {
      price:  base + move,
      base,
      change: move,
      pct:    move / base * 100,
    };
  });
}

function simulateTick() {
  ALL_ASSETS.forEach(asset => {
    const p = prices[asset.ticker];
    // Crypto is most volatile, commodities mid, stocks least
    const vol = asset.cat === 'crypto'      ? 0.006
              : asset.cat === 'commodities' ? 0.003
              : 0.002;
    const move = (Math.random() - 0.49) * p.base * vol;
    p.price  = Math.max(0.0001, p.price + move);
    p.change = p.price - p.base;
    p.pct    = p.change / p.base * 100;
  });

  renderWatchlist();
  if (selectedTicker) updateChartLive();
  document.getElementById('refresh-time').textContent =
    'Updated ' + new Date().toLocaleTimeString();
}

// ── Formatting ─────────────────────────────────────────────────────────────────

function fmtPrice(price) {
  if (price >= 100000) return '$' + price.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (price >= 1000)   return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (price >= 10)     return '$' + price.toFixed(2);
  if (price >= 1)      return '$' + price.toFixed(3);
  return '$' + price.toFixed(4);
}

// ── Chart ──────────────────────────────────────────────────────────────────────

function generateChartData(ticker, days) {
  const p      = prices[ticker];
  const asset  = ALL_ASSETS.find(a => a.ticker === ticker);
  const points = days === 1 ? 78 : days === 5 ? 40 : 60;
  const vol    = asset && asset.cat === 'crypto'      ? 0.01
               : asset && asset.cat === 'commodities' ? 0.005
               : 0.004;

  let val = p.base * (1 - Math.random() * 0.03);
  const data = [];
  for (let i = 0; i < points; i++) {
    val = Math.max(0.0001, val + (Math.random() - 0.49) * val * vol);
    data.push(val);
  }
  data.push(p.price);
  return data;
}

function drawChart(ticker, days) {
  const canvas = document.getElementById('mini-chart');
  const ctx    = canvas.getContext('2d');
  const dpr    = window.devicePixelRatio || 1;
  const W      = (canvas.offsetWidth || 600) * dpr;
  const H      = 130 * dpr;
  canvas.width  = W;
  canvas.height = H;

  const key = ticker + '_' + days;
  if (!chartCache[key]) chartCache[key] = generateChartData(ticker, days);
  const data = chartCache[key];

  const min   = Math.min(...data) * 0.998;
  const max   = Math.max(...data) * 1.002;
  const range = max - min;
  const pts   = data.map((v, i) => [
    (i / (data.length - 1)) * W,
    H - ((v - min) / range) * (H * 0.85) - H * 0.05,
  ]);

  const isUp  = data[data.length - 1] >= data[0];
  const color = isUp ? '#22c55e' : '#ef4444';

  ctx.clearRect(0, 0, W, H);

  // Line
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  pts.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth   = 2 * dpr;
  ctx.stroke();

  // Fill gradient
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, isUp ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fill();
}

function updateChartLive() {
  const key = selectedTicker + '_' + chartPeriod;
  if (chartCache[key]) {
    chartCache[key][chartCache[key].length - 1] = prices[selectedTicker].price;
  }
  drawChart(selectedTicker, chartPeriod);
}

function showChart(ticker) {
  selectedTicker = ticker;
  const panel = document.getElementById('chart-panel');
  const asset  = ALL_ASSETS.find(a => a.ticker === ticker);
  const unit   = asset && asset.unit !== 'USD' ? ` (${asset.unit})` : '';
  document.getElementById('chart-title').textContent =
    (asset ? asset.name : ticker) + unit + ' — Price';

  panel.classList.add('show');
  chartCache = {};
  drawChart(ticker, chartPeriod);

  document.querySelectorAll('.stock-card').forEach(c => c.classList.remove('selected'));
  const card = document.getElementById('card-' + ticker);
  if (card) {
    card.classList.add('selected');
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ── Render ─────────────────────────────────────────────────────────────────────

function renderWatchlist() {
  const container = document.getElementById('watchlist');
  let list = watchlist;

  if (activeTab !== 'all') {
    list = watchlist.filter(ticker => {
      const a = ALL_ASSETS.find(x => x.ticker === ticker);
      return a && a.cat === activeTab;
    });
  }

  if (!list.length) {
    const label = activeTab === 'all' ? '' : activeTab + ' ';
    container.innerHTML = `<div class="empty">No ${label}items in your watchlist.<br>Use the search bar to add some.</div>`;
    return;
  }

  container.innerHTML = list.map(ticker => {
    const asset = ALL_ASSETS.find(a => a.ticker === ticker);
    const p     = prices[ticker];
    if (!p) return '';

    const isPos    = p.pct >= 0;
    const cls      = isPos ? 'pos' : 'neg';
    const arrow    = isPos ? '▲' : '▼';
    const cat      = asset ? asset.cat  : 'stocks';
    const icon     = asset ? asset.icon : '📈';
    const unitHtml = asset && asset.unit !== 'USD'
      ? `<span class="unit-label">${asset.unit}</span>`
      : '';

    return `
      <div class="stock-card${selectedTicker === ticker ? ' selected' : ''}"
           id="card-${ticker}"
           onclick="showChart('${ticker}')">
        <div class="card-top">
          <div class="card-left">
            <div class="ticker-badge ${cat}">${icon}</div>
            <div>
              <div class="ticker-name">${ticker}</div>
              <div class="company-name">${asset ? asset.name : ticker}</div>
            </div>
          </div>
          <div class="card-right">
            <div class="price-wrap">
              <div class="price">${fmtPrice(p.price)}${unitHtml}</div>
              <div class="change ${cls}">${arrow} ${Math.abs(p.pct).toFixed(2)}%</div>
            </div>
            <span class="remove-btn"
                  onclick="event.stopPropagation(); removeStock('${ticker}')"
                  title="Remove from watchlist">×</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ── Watchlist management ────────────────────────────────────────────────────────

function removeStock(ticker) {
  watchlist = watchlist.filter(t => t !== ticker);
  if (selectedTicker === ticker) {
    selectedTicker = null;
    document.getElementById('chart-panel').classList.remove('show');
  }
  renderWatchlist();
}

function addStock(ticker) {
  if (!watchlist.includes(ticker)) {
    watchlist.push(ticker);
    renderWatchlist();
  }
}

// ── Search & suggestions ────────────────────────────────────────────────────────

function doSearch() {
  const raw = document.getElementById('search-input').value.trim().toUpperCase();
  if (!raw) return;

  const match = ALL_ASSETS.find(a =>
    a.ticker === raw || a.name.toUpperCase().includes(raw)
  );

  if (match) {
    addStock(match.ticker);
    document.getElementById('search-input').value = '';
    hideSuggestions();
  } else {
    const input = document.getElementById('search-input');
    input.classList.add('error');
    setTimeout(() => input.classList.remove('error'), 1200);
  }
}

function hideSuggestions() {
  const el = document.getElementById('suggestions');
  el.classList.remove('show');
  el.innerHTML = '';
}

function addFromSuggestion(ticker) {
  addStock(ticker);
  document.getElementById('search-input').value = '';
  hideSuggestions();
}

// ── Event listeners ─────────────────────────────────────────────────────────────

document.getElementById('search-input').addEventListener('input', function () {
  const q    = this.value.trim().toUpperCase();
  const sugg = document.getElementById('suggestions');
  if (!q) { hideSuggestions(); return; }

  const matches = ALL_ASSETS
    .filter(a => a.ticker.startsWith(q) || a.name.toUpperCase().includes(q))
    .slice(0, 6);

  if (!matches.length) { hideSuggestions(); return; }

  sugg.innerHTML = matches.map(m => `
    <div class="suggestion-item" onclick="addFromSuggestion('${m.ticker}')">
      <span>${m.icon} <strong>${m.ticker}</strong> — ${m.name}</span>
      <span class="cat-badge cat-${m.cat}">${m.cat}</span>
    </div>`).join('');
  sugg.classList.add('show');
});

document.getElementById('search-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') doSearch();
});

document.getElementById('add-btn').addEventListener('click', doSearch);

document.addEventListener('click', e => {
  if (!e.target.closest('#suggestions') && !e.target.closest('.search-bar')) {
    hideSuggestions();
  }
});

// Tabs
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWatchlist();
  });
});

// Chart period buttons
document.querySelectorAll('.period-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    chartPeriod = parseInt(btn.dataset.days, 10);
    document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (selectedTicker) { chartCache = {}; drawChart(selectedTicker, chartPeriod); }
  });
});

// ── Boot ───────────────────────────────────────────────────────────────────────

initPrices();
renderWatchlist();
setInterval(simulateTick, 3000);
document.getElementById('refresh-time').textContent =
  'Updated ' + new Date().toLocaleTimeString();
