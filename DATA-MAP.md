# Valura Asset Pages — Data Map (FMP wiring spec)

This is the engineering hand-off. Every UI section on every page is listed with the
**exact FMP endpoint(s)** that feed it, the key fields, and any merge/derive logic.
FMP base (Max plan): `https://financialmodelingprep.com/stable/` — append `?apikey=…`.
The prototype uses the same names as the FMP MCP connector (`tool → endpoint`).

Legend: 🟢 single endpoint · 🔷 **merged/derived** (the "financial-engineering" bits) · 🎓 educational/static copy.

---

## 0. Symbol resolution (do this first)

| Need | Endpoint | Notes |
|---|---|---|
| US stock/ETF | use the ticker directly | `AAPL`, `QQQ` |
| **UCITS ETF from broker list** | `search → search-ISIN` `?isin=IE00B3VVMM84` | 🔑 The broker file gives **ISIN**. Resolve ISIN → FMP symbol. One ISIN returns **many listings** (`VFEM.L`, `VFEM.AS`, `VFEM.DE`, `VDEM.L`). Pick the primary (usually `.L`/LSE, largest `marketCap`) and keep the rest for the "Where you can buy it" module. |
| Fuzzy search box | `search → search-symbol` / `search-name` | Autocomplete. |

> The broker's 2,741-row UCITS sheet → for each row, `search-ISIN` maps to FMP symbols. Cache this map; it rarely changes.

---

## 1. Stock page (`stock.html` — NVDA)

| UI block | Type | Endpoint(s) → fields | Logic |
|---|---|---|---|
| Header price/Δ | 🟢 | `quote → quote` → `price, change, changePercentage, volume` | ₹ = price × FX(USD→INR). |
| Header identity | 🟢 | `company → profile-symbol` → `companyName, exchange, industry, sector, image, description, ceo, fullTimeEmployees, ipoDate` | |
| **Signal 1 — Fair Value** | 🔷 | `discountedCashFlow → dcf-advanced` (`dcf`) + `quote` (`price`) + `analyst → price-target-consensus` | `upside% = dcf/price − 1`. Verdict: >+15% "undervalued", <−15% "expensive", else "fairly valued". |
| **Signal 2 — Smart Money** | 🔷 | `form13F → positions-summary` `?symbol&year&quarter` → `investorsHolding, ownershipPercent, newPositions, increasedPositions, reducedPositions, closedPositions` | `netFunds = (new+increased) − (reduced+closed)`. Verdict: net>0 "accumulating". Use latest completed quarter (see §Quarters). |
| **Signal 3 — Health** | 🔷 | `statements → financial-scores` (`piotroskiScore`, `altmanZScore`) + `analyst → ratings-snapshot` (`rating`) + `statements → key-metrics-ttm` (`returnOnEquityTTM`) | Piotroski 0–9, Altman Z>3 = safe. Compose one plain-English verdict. |
| **Ask Val summary** | 🔷 | *All of the above* | Template string (or LLM) that stitches DCF upside + fund flows + a standout congress trade + Piotroski + beta caveat. In prod, pass the merged JSON to "Ask Val". |
| Fair Value range bar | 🟢 | `analyst → price-target-consensus` → `targetLow, targetConsensus, targetHigh, targetMedian` | Domain = `[min(price,low)*0.96 , high]`; plot markers. |
| **Analyst Desk — consensus donut** | 🟢 | `analyst → grades-summary` → `strongBuy, buy, hold, sell, strongSell, consensus` | The buy/hold/sell breakdown (matches the current screen's "Analyst Breakdown"). `buy%+strongBuy%` in the centre. |
| **Analyst Desk — targets climbing** | 🟢 | `analyst → price-target-summary` → `allTimeAvgPriceTarget/Count`, `lastYearAvgPriceTarget/Count`, `lastQuarterAvgPriceTarget/Count` | Ascending bars show conviction rising over time ($138 → $277 → $318). |
| **🔴 Analyst Desk — live actions tape** | 🟢 | `analyst → grades` (`limit`) → `date, gradingCompany, previousGrade, newGrade, action` | 🔑 The upgrades/downgrades feed. `action ∈ {upgrade, downgrade, initiate, maintain}`; colour-code the chip. Newest row gets the pulsing "NEW" treatment. Tally upgrades vs downgrades over 90d. **Analyst = firm** (`gradingCompany`); individual analyst *names* + per-call targets need the paid **TipRanks add-on** (`tipranks-*`), not in Max. |
| **🏛️ Washington Watch** | 🔷 | `senate → senate-trading` `?symbol` **+** `senate → house-trading` `?symbol` | Merge both, sort by `disclosureDate` desc, dedupe. Flag `amount ≥ $250K` as "BIG BUY". Tally buys vs sells over trailing 6m. |
| **🐋 Smart Money flows** | 🟢 | `form13F → positions-summary` | The 4 flow cells + put/call = `putCallRatio` (`<1` bullish). |
| Top holders | 🟢 | `form13F → filings-extract-with-analytics-by-holder` `?symbol&year&quarter` → `investorName, sharesNumber, changeInSharesNumberPercentage, weight, isNew` | Sort by `marketValue` desc, take top 6–10. |
| 👔 Insider Pulse | 🟢 | `insiderTrades → insider-trade-statistics` → per-quarter `acquiredTransactions, disposedTransactions` | Last 4 quarters, buy vs sell bars. |
| Momentum (52w) | 🟢 | `quote` → `yearHigh, yearLow, price`, `company/profile` → `beta` | `pctOfRange = (price−low)/(high−low)`. |
| Compare with Peers | 🔷 | `company → peers` → symbols; then `quote → batch-quote` for those + `statements/metrics-ratios-ttm` for P/E | One batch call for all peers. |
| Performance chart | 🟢 | `chart → historical-price-eod-light` `?symbol&from` | Range tabs change `from`. |
| Earnings & Revenue | 🟢 | `statements → income-statement` `?symbol&period=annual&limit=1` → `revenue, costOfRevenue, grossProfit, operatingExpenses, netIncome` | |
| **🏭 Where the money comes from** | 🔷 | `statements → revenue-product-segmentation` `?symbol&period=annual` (latest FY = mix; earlier FYs = the growth story) | Stacked bar + meter of `data{segment: value}`. Derive the segment's multi-year growth (e.g. Data Center $15B→$194B) for the callout. `revenue-geographic-segments` gives the by-country cut too. |
| Financial Estimates | 🟢 | `analyst → financial-estimates` `?symbol&period=annual` → `revenueLow/High/Avg`, `ebitda…`, `netIncome…` | |
| Key Metrics (rail) | 🔷 | `quote` + `company/profile` + `statements → key-metrics-ttm` + `metrics-ratios-ttm` + `marketPerformance → sector-PE-snapshot` (sector P/E) | Assemble the vitals grid. |
| News | 🟢 | `news → search-stock-news` `?symbols=NVDA` | |

---

## 2. ETF page (`etf.html` — QQQ)

| UI block | Type | Endpoint(s) → fields | Logic |
|---|---|---|---|
| Header | 🟢 | `quote → quote` + `etfAndMutualFunds → information` (`name, isin, domicile`) | |
| **Signal — Cost** | 🔷 | `etfAndMutualFunds → information` → `expenseRatio` | `₹/yr on ₹1L = expenseRatio% × 100000`. This rupee-translation is the retail hook. |
| **Signal — Concentration** | 🔷 | `etfAndMutualFunds → holdings` (top-10 Σ weight) + `sector-weighting` (top sector) | `top10% = Σ first 10 weightPercentage`. Warn if >40% or one sector >50%. |
| Signal — Track record | 🟢 | `chart → historical-price-eod-light` (1y ago vs now) | `ret1y`. |
| Ask Val | 🔷 | information + holdings + sectors | template. |
| What's Inside (donut) | 🟢 | `etfAndMutualFunds → sector-weighting` → `[{sector, weightPercentage}]` | Donut + meter. |
| Top 10 Holdings | 🟢 | `etfAndMutualFunds → holdings` → `asset, name, weightPercentage` | ⚠️ Filter out `CASH`, futures, empty `asset` rows before ranking. |
| **Overlap heads-up** | 🔷 | `holdings` (this ETF) ∩ user's other holdings / other ETFs | Prototype hard-codes the note; prod = intersect top holdings with the user's portfolio & other funds. High-value feature. |
| Cost module | 🔷 | `information → expenseRatio` | ₹/yr and 10-yr drag. |
| Similar funds | 🔷 | curated peer list (or `etf-asset-exposure` reverse-lookup) → `information` (expenseRatio, aum) + `chart` (return) | Compare TER / AUM / return. |
| Performance / News | 🟢 | `chart → historical-price-eod-light` · `news → search-stock-news` | |
| Fund facts (rail) | 🟢 | `etfAndMutualFunds → information` → `issuer/etfCompany, index?, domicile, expenseRatio, assetsUnderManagement, holdingsCount, inceptionDate, isin` | |

---

## 3. UCITS ETF page (`ucits.html` — VFEM Emerging Markets)

Same skeleton as ETF **plus** the UCITS-specific + India modules that make it differentiated.

| UI block | Type | Endpoint(s) → fields | Logic |
|---|---|---|---|
| Header (UCITS badges) | 🟢 | `search-ISIN` (resolve) → `quote` + `etfAndMutualFunds → information` (`domicile=IE`, `assetClass`) | Badge "UCITS · Ireland" from `domicile`. Distributing/Accumulating: infer from `name` (`Dist`/`Acc`) or ETF metadata. |
| **🇮🇳 Your India Inside** | 🔷 | `etfAndMutualFunds → country-weighting` (find `India`) **+** `holdings` (filter `.BO`/`.NS` or country=India) | **The flagship module.** `indiaWeight` from country-weighting; list top Indian holdings (Reliance, HDFC, ICICI…). `₹ into India = indiaWeight% × investment`. |
| **🌏 Where in the World** | 🟢 | `etfAndMutualFunds → country-weighting` → `[{country, weightPercentage}]` | Donut + meter; highlight India row. |
| Top Holdings | 🟢 | `etfAndMutualFunds → holdings` | Tag each row's country; highlight Indian names. |
| 🎓 What's a UCITS | 🎓 | *static educational copy* | Distributing vs Accumulating, Irish domicile tax angle, GIFT-City relevance. Keep as CMS copy. |
| **Peers in same theme** | 🔷 | curated EM-UCITS set → `quote → batch-quote` + `information` (expenseRatio, holdingsCount) + `country-weighting` (india%) | Compare TER / AUM / holdings / **India %** / return. The "club peers in same theme" ask. Group by index family (FTSE EM vs MSCI EM). |
| **Where you can buy it** | 🔷 | `search → search-ISIN` → all listings for the ISIN | Show every `{symbol, exchange, currency}` for the same fund. |
| Performance / News / Facts | 🟢 | `chart` · `news` · `information` | Facts add `structure=UCITS, shareClass, replication, index`. |

---

## Operational notes

- **13F quarter selection.** 13F filings land ~45 days after quarter-end. On any date, compute the latest *filed* quarter: if today ≥ (quarter-end + 45d) use it, else use the prior quarter. Prototype used **2026-Q1**. `form13F → form-13f-filings-dates` can confirm availability.
- **Big responses.** `holdings` (2,300-row EM fund) and holder-level 13F are large — request server-side, keep top-N, cache per day. Don't ship raw to the client.
- **Non-US coverage.** European UCITS symbols (`.L`, `.DE`, `.AS`, `.MI`) are covered for `quote`, `information`, `holdings`, `sector/country-weighting`. Fundamentals-heavy endpoints (DCF, scores, 13F, congress) are **US-only** — hide those modules for non-US assets (the page templates already gate by asset class).
- **Caching.** quotes ~15m · profiles/fund info daily · 13F/insider/congress on filing cadence (daily poll) · estimates/targets daily.
- **FX.** Centralise USD/GBP/EUR→INR; the ₹ translations are illustrative in the prototype (`FX` in `assets/data.js`).
- **Add-ons.** `tipranks` endpoints need the paid TipRanks add-on (not in Max) — the analyst modules here use core `analyst/*` instead, so no extra entitlement required.
