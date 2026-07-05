# Valura — Asset Class Pages (Stocks · ETFs · UCITS)

A design + data prototype for Valura's next-gen asset pages. Built on the **real Valura
design tokens** and wired to **real FMP data** (Max plan, pulled 5 Jul 2026). Goal: pages
that feel *simple and retail-friendly* on the surface but are *quietly intellectual* —
and speak directly to an **Indian / global investor**.

Hand this folder to engineering with [`DATA-MAP.md`](DATA-MAP.md) (the endpoint wiring spec).

---

## Run it

```bash
cd valura-asset-pages
python3 -m http.server 4599      # then open http://localhost:4599
```
Or just open `index.html` in a browser. No build step, no dependencies.

## The four pages

| File | What it is |
|---|---|
| [`index.html`](index.html) | **Markets hub** — one page, all asset classes. Segmented tabs (Stocks / ETFs / UCITS / Bonds), live-style list with sparklines, spotlight + "why people are looking" rail. |
| [`stock.html`](stock.html) | **Stock** (NVDA) — the flagship. Everything the current screen has, plus the new signals. |
| [`etf.html`](etf.html) | **ETF** (Invesco QQQ) — what's inside, cost-in-₹, concentration & overlap. |
| [`ucits.html`](ucits.html) | **UCITS ETF** (Vanguard FTSE Emerging Markets) — the specialised one, with the India angle. |

---

## What makes these different (the "wow", and why retail India loves it)

Every advanced metric is paired with a **plain-English translation** and, where it matters,
a **₹ number**. Nothing is left as jargon.

1. **🎯 Fair Value in one line** — merges *DCF intrinsic value* + *analyst targets* + *live
   price* into "**+26% undervalued**". (NVDA DCF $244.85 vs price $194.83.)
2. **🐋 Smart-Money Radar (13F)** — 6,232 funds own 66% of NVIDIA; last quarter **3,262 added
   vs 2,744 trimmed**. Recognisable holders (Vanguard, BlackRock, Berkshire) with move arrows.
   Nobody in Indian retail apps shows this cleanly.
3. **🏛️ Washington Watch** — US lawmakers' disclosed trades. *"Nancy Pelosi bought $250K–$500K
   of NVDA in January."* Instantly shareable, deeply engaging — merges Senate + House feeds.
4. **❤️ Financial Health, decoded** — academic scores (Piotroski 7/9, Altman-Z 49) turned into
   "fortress balance sheet". Credible *and* simple.
5. **🇮🇳 India Exposure** *(ETFs/UCITS)* — "**₹14.72 of every ₹100 comes home to India**", with the
   actual Indian holdings (Reliance, HDFC Bank, ICICI). This is the emotional hook for the
   Indian investor and it's **real data** from the fund's country/holdings breakdown.
6. **💰 Cost in rupees** — a 0.17% TER becomes "**₹170/year on ₹1,00,000**".
7. **⚖️ Peers in the same theme** — semiconductor stocks vs each other; EM-UCITS funds compared
   on TER / AUM / **India %** / return — the "club peers together" ask.
8. **✨ Ask Val** — an AI one-paragraph verdict that stitches all signals into a human take.
9. **📣 Analyst Desk (live)** — a consensus donut (76% Buy+), price targets *climbing* over time
   ($138 → $277 → $318), and a **live tape of upgrades/downgrades** with the covering firm
   (Morgan Stanley, HSBC…), colour-coded ▲/▼ chips and a blinking "NEW" on the latest action.
10. **🏭 Where the money comes from** — revenue-by-segment bar that tells the story in one glance:
    *Data Center is 90% of NVIDIA, up from $15B → $194B in three years.*

All headline numbers on the pages are **live FMP values**; see `DATA-MAP.md` for the exact
endpoint behind every section.

---

## Built on the Valura design system

The pages consume the real tokens so they drop straight into brand:

```
assets/design/         ← copied Valura design system (tokens, styles.css, logos)
assets/app.css         ← page components built ONLY from those tokens (no stray hexes)
```
- Emerald `--brand #02A24B` reserved for the primary action + positive movement.
- Every number is **JetBrains Mono, tabular** (`--font-mono`); UI is **Plus Jakarta Sans**.
- Soft cards (`--radius-lg`, `--shadow-card`, hairline borders), calm low-contrast surfaces.
- Light theme to match the current stock screen; flip `surface-*` tokens for the dark variant.

## File structure

```
valura-asset-pages/
├── index.html · stock.html · etf.html · ucits.html
├── assets/
│   ├── app.css          # component layer on top of tokens
│   ├── app.js           # helpers + inline-SVG charts (sparkline, area, donut, gauge)
│   ├── data.js          # the real FMP dataset (single source of truth for the demo)
│   └── design/          # Valura design system (tokens + styles.css + logos)
├── DATA-MAP.md          # ← endpoint wiring spec for engineering
└── README.md
```

---

## Implementing in the real Valura app (Next.js)

- **Components → DS kit.** The prototype's CSS classes map 1:1 to Valura components: asset
  rows → `AssetRow`, the ▲▼ pills → `DeltaPill`, tiles → `StatTile`, tabs → `Tabs`, cards →
  `Card`, sparklines → `Sparkline`. Rebuild the layouts with those; the custom bits to port
  are the **gauge**, **range bar**, **weight meter**, **donut** and **flow cells** in `app.js`.
- **Data.** Replace `assets/data.js` with server components / route handlers that call the
  endpoints in `DATA-MAP.md`. Gate US-only modules (DCF, 13F, congress, scores) by asset
  class + country — the templates already assume that.
- **Charts.** Prototype price paths are seeded synthetic series (stable, illustrative).
  Swap for `chart → historical-price-eod-light`; headline numbers are already real.
- **i18n / ₹.** Centralise FX and locale; the app already runs `[locale]` + `ar.json/en.json`.

## Honest caveats

- Price **charts** are synthetic in the prototype (all other numbers are live FMP).
- ₹ conversions use illustrative FX (USD 85.4, GBP 108.2) — wire a live rate.
- Peer *comparison rows* mix live quotes with representative fund figures where a single call
  didn't cover them; `DATA-MAP.md` notes exactly which call to use in prod.
- Congress & 13F are **public, lagged** filings — display the disclosure date and a
  "not advice / not an endorsement" note (already in the footer).
