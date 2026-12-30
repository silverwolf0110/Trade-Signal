# Stock Signals — Local Stock-Recommendation Dashboard

A **static website** (plain HTML/CSS/JS — no build step, no frameworks, no internet
connection needed) that displays stock recommendations in a trading-dashboard layout:
market strip, filterable/sortable recommendation cards, sparklines, a details view, and
a personal watchlist saved in the browser.

> ⚠️ **The bundled data is sample data for demonstration only** — prices, scores, and
> picks are static placeholders in `js/data.js`. Nothing here is financial advice.

---

## What's inside

| File | Purpose |
|---|---|
| `index.html` | The page — open this |
| `css/styles.css` | Dark dashboard theme |
| `js/data.js` | **The data source.** Edit this to change the recommendations |
| `js/app.js` | Rendering + filtering + watchlist logic (no need to touch) |
| `performance.json` | AI track record — created by the pipeline; the Performance tab shows an empty state until it exists |
| `js/loader.js` | Data loading + auto-polling (no need to touch) |
| `start-server.bat` | Optional: starts a local web server on Windows |
| `deploy-github.bat` | Optional: publishes/updates the site on GitHub Pages |
| `GITHUB-DEPLOY.md` | Step-by-step guide for free web hosting |
| `README.md` | This file |

---

## Run it on a Windows PC

### Option A — simplest (no install at all)
Copy the whole `stock-recommender` folder to the target PC and
**double-click `index.html`**. Everything works — including the watchlist — because the
data is embedded in a JavaScript file rather than fetched, so no web server is required.

### Option B — proper local web server (recommended for daily use)
Requires [Python](https://www.python.org/downloads/) (any 3.x) on the target PC.

1. Double-click **`start-server.bat`**.
2. Open **http://localhost:8000** in your browser.
3. Stop the server with `Ctrl+C` in the console window.

Or run the command manually from the folder:

```bat
py -m http.server 8000
```

> Port already in use? Pick another, e.g. `py -m http.server 8080`, and open
> http://localhost:8080 instead.

### Option C — view it from other devices on your home network (LAN)
From the folder, run:

```bat
py -m http.server 8000 --bind 0.0.0.0
```

Then:

1. Find the PC's IP: `ipconfig` → look for *IPv4 Address* (e.g. `192.168.1.42`).
2. Allow the port through Windows Firewall once (run in an **Administrator** prompt):
   ```bat
   netsh advfirewall firewall add rule name="Stock Signals 8000" dir=in action=allow protocol=TCP localport=8000
   ```
3. On any device on the same network, open `http://192.168.1.42:8000`.

**Security note:** this serves the folder to your whole local network without a password.
Only do this on a trusted home network, and remove the firewall rule when done
(`netsh advfirewall firewall delete rule name="Stock Signals 8000"`).

### Option D — free hosting on the web (GitHub Pages)

See **[GITHUB-DEPLOY.md](GITHUB-DEPLOY.md)**: a one-time ~5-minute setup turns this
folder into a live website at `https://YOUR-USERNAME.github.io/REPO-NAME/` — and
publishing new AI results afterwards is a single double-click.

---

## Updating the recommendations

All displayed content comes from **`js/data.js`**. Edit it (any text editor), save, and
reload the page. Your research pipeline (a Python script, an LLM export, etc.) can also
write this file programmatically — it just has to remain valid JavaScript.

Top level:

| Field | Type | Meaning |
|---|---|---|
| `asOf` | string | "Data as of" date shown in the header, e.g. `"2026-12-30"` |
| `sample` | boolean | `true` while you are still on placeholder data |
| `indices` | array | Market-overview tiles: `{ name, ticker, value, change, spark }` |
| `stocks` | array | The recommendation cards (schema below) |

Each entry in `stocks`:

| Field | Type | Meaning |
|---|---|---|
| `symbol` | string | Ticker, e.g. `"NVDA"` |
| `name` | string | Company name |
| `sector` | string | Sector label — populates the sector filter |
| `action` | `"strong_buy"` \| `"buy"` \| `"watch"` | Recommendation tag |
| `score` | number 0–100 | Composite score — drives the default sort and the score bar |
| `risk` | `"low"` \| `"medium"` \| `"high"` | Risk tag — populates the risk filter |
| `price` | number | Reference price |
| `target` | number | Price target (upside % is computed and displayed) |
| `stopLow` | number | Stop-loss level |
| `entryZone` | `[low, high]` | Suggested entry range (shown in details) |
| `horizonDays` | number | Suggested holding horizon in trading days |
| `factors` | object | `{ momentum, trend, volatility, catalyst }`, each 0–100 (details bars) |
| `rationale` | string | One-line thesis on the card |
| `catalysts` | string[] | "Catalysts to watch" bullets (details) |
| `risks` | string[] | "Key risks" bullets (details) |
| `spark` | number[] | Sparkline series, ≥ 2 numbers (last value should ≈ `price`) |

Notes:

- The **watchlist** (★) is saved per browser via `localStorage` — no cookies, no server.
- If `js/data.js` is missing or malformed, the page shows an error message instead of a
  broken dashboard.
- HTML in data strings is escaped automatically, but keep strings plain text anyway.

### Automatic updates via the AI pipeline

Pair this site with the **`ai-pipeline`** folder (see its README — place it next to
this folder on the host PC). It fetches real market data (Yahoo first, Stooq
fallback), asks an LLM for a market-status read and stock verdicts, validates
everything, and rewrites `data.json` + `js/data.js`. Served over HTTP, the site
auto-polls `data.json` every 5 minutes and shows a "New AI analysis available" toast
when fresh data lands; opened from `file://`, a simple page refresh picks it up.

The pipeline also maintains a **track record**: every run's picks are snapshotted
and later resolved against real bars (hit target / stopped out / time exit / open),
feeding the **Performance** tab — win rate, average R, per-symbol stats, and
call-by-call outcomes.

---

## Disclaimer

Educational software. The authors accept no liability for trading losses. The bundled
picks are invented samples; verify any real recommendation against your own research
before acting on it.
