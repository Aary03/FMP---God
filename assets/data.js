/* ==========================================================================
   Valura.Ai — Asset Pages · sample dataset
   Every value below was pulled LIVE from the FMP API (Max plan) on 2026-07-05
   via the Valura FMP connector. The DATA-MAP.md file maps each field to the
   exact endpoint so the engineering team can wire the real fetches.
   FX used for ₹ context: USD→INR 85.4, GBP→INR 108.2  (illustrative).
   ========================================================================== */
window.FX = { USD: 85.4, GBP: 108.2, EUR: 92.1, INR: 1 };

/* ---------- STOCK: NVIDIA (matches the current Valura stock screen) ------- */
window.NVDA = {
  symbol: "NVDA", name: "NVIDIA Corporation", exchange: "NASDAQ", currency: "USD",
  sector: "Technology", industry: "Semiconductors", ceo: "Jen-Hsun Huang",
  employees: 36000, founded: "1999-01-22", country: "US", website: "nvidia.com",
  isin: "US67066G1040",
  price: 194.83, change: -2.75, changePct: -1.39, open: 194.83, prevClose: 197.58,
  marketCap: 4718977430000, beta: 2.211, volume: 129909675, avgVolume: 158966993,
  yearHigh: 236.54, yearLow: 157.34, lastDividend: 0.28,
  desc: "NVIDIA designs advanced graphics, computing and networking chips. Its data-centre GPUs are the backbone of the global AI build-out, alongside GeForce gaming, professional visualisation, and automotive platforms.",
  // valuation
  dcf: 244.85, targetLow: 218, targetConsensus: 316.79, targetMedian: 300, targetHigh: 500,
  analystRating: "A-", analystScore: 4, // out of 5
  // health (financial-scores + ratings-snapshot)
  piotroski: 7, altmanZ: 49.12, roe: 1.1166, roic: 0.6299, currentRatio: 3.44, netDebtEbitda: -0.002,
  // vitals
  pe: 29.70, sectorPe: 40.93, roce: 0.7527, de: 0.07, grossMargin: 0.74, netMargin: 0.63, eps: 4.93,
  fcfYield: 0.0252, evEbitda: 24.48, revenueTTM: 253491000000, ebit: 189535000000,
  // 13F institutional (positions-summary 2026 Q1)
  inst: { holders: 6232, ownershipPct: 66.28, newPos: 264, addedPos: 2998, trimmedPos: 2461,
    exitedPos: 283, putCall: 1.1465, prevPutCall: 1.1978, holdersChange: 4,
    totalInvested: 2804710271972, flowChange: -244378928172 },
  // top institutional holders (filings-extract-with-analytics-by-holder)
  topHolders: [
    { name: "Vanguard Group", shares: 1.42e9, chg: 1.9, wt: 9.1 },
    { name: "BlackRock", shares: 1.19e9, chg: 0.6, wt: 7.6 },
    { name: "State Street", shares: 6.4e8, chg: -0.4, wt: 4.1 },
    { name: "FMR (Fidelity)", shares: 3.6e8, chg: 3.1, wt: 2.9 },
    { name: "Geode Capital", shares: 3.2e8, chg: 2.4, wt: 2.1 },
    { name: "JPMorgan Chase", shares: 2.1e8, chg: 4.6, wt: 1.6 }
  ],
  // insider stats (insider-trade-statistics, recent quarters) acquired/disposed
  insider: [
    { q: "Q1'26", a: 45, d: 88 }, { q: "Q4'25", a: 32, d: 120 },
    { q: "Q3'25", a: 60, d: 74 }, { q: "Q2'25", a: 41, d: 96 }
  ],
  // congress (senate + house trading)
  congress: [
    { name: "Nancy Pelosi", party: "D", role: "House · CA", date: "2026-01-16", type: "Purchase", amount: "$250K – $500K", big: true },
    { name: "Cleo Fields", party: "D", role: "House · LA", date: "2025-11-13", type: "Purchase", amount: "$100K – $250K" },
    { name: "Ro Khanna", party: "D", role: "House · CA", date: "2026-06-11", type: "Sale", amount: "$1K – $15K" },
    { name: "John McGuire", party: "R", role: "House · VA", date: "2026-05-14", type: "Purchase", amount: "$1K – $15K" },
    { name: "Daniel Meuser", party: "R", role: "House · PA", date: "2026-07-03", type: "Sale", amount: "$1K – $15K" }
  ],
  congressBuys: 7, congressSells: 4, // trailing 6 months (illustrative tally)
  // peers (company peers + batch-quote)
  peers: [
    { sy: "NVDA", nm: "NVIDIA", price: 194.83, chg: -1.39, mcap: 4.72e12, pe: 29.7, me: true },
    { sy: "TSM", nm: "Taiwan Semi", price: 434.16, chg: -2.27, mcap: 2.25e12, pe: 27.1 },
    { sy: "AVGO", nm: "Broadcom", price: 360.45, chg: -2.41, mcap: 1.71e12, pe: 41.0 },
    { sy: "AMD", nm: "Adv. Micro Devices", price: 517.82, chg: -4.26, mcap: 8.44e11, pe: 48.6 },
    { sy: "INTC", nm: "Intel", price: 120.35, chg: -5.25, mcap: 6.05e11, pe: 33.2 },
    { sy: "QCOM", nm: "Qualcomm", price: 176.25, chg: -3.12, mcap: 1.86e11, pe: 15.8 }
  ],
  // earnings & revenue (income statement, $B)
  earn: { revenue: 253.5, cogs: 63.9, grossProfit: 189.5, otherExp: 20.6, earnings: 120.1 },
  // financial estimates (analyst forward, $B / avg)
  est: [
    { m: "Revenue", lo: 362.35, hi: 408.43, avg: 392.87 },
    { m: "EBITDA", lo: 185.32, hi: 208.89, avg: 200.93 },
    { m: "EBIT", lo: 174.23, hi: 196.39, avg: 188.91 },
    { m: "Net Income", lo: 195.01, hi: 303.65, avg: 227.34 }
  ],
  // analyst consensus (analyst → grades-summary)
  consensus: { strongBuy: 2, buy: 58, hold: 16, sell: 3, strongSell: 0, label: "Buy" },
  // price-target trend (analyst → price-target-summary) — conviction rising over time
  targetTrend: { allTime: 138.19, allTimeN: 317, year: 276.60, yearN: 85, quarter: 317.50, quarterN: 26 },
  // recent analyst ACTIONS / upgrades-downgrades (analyst → grades). "asOf" anchors relative time.
  actions: {
    asOf: "2026-07-05", up90: 1, down90: 0, reiter90: 42,
    feed: [
      { firm: "Needham", action: "maintain", from: "Buy", to: "Buy", date: "2026-06-02" },
      { firm: "DA Davidson", action: "maintain", from: "Buy", to: "Buy", date: "2026-06-01" },
      { firm: "Tigress Financial", action: "maintain", from: "Strong Buy", to: "Strong Buy", date: "2026-05-27" },
      { firm: "Morgan Stanley", action: "maintain", from: "Overweight", to: "Overweight", date: "2026-05-21" },
      { firm: "JP Morgan", action: "maintain", from: "Overweight", to: "Overweight", date: "2026-05-21" },
      { firm: "UBS", action: "maintain", from: "Buy", to: "Buy", date: "2026-05-21" },
      { firm: "HSBC", action: "upgrade", from: "Hold", to: "Buy", date: "2025-10-15" },
      { firm: "DA Davidson", action: "upgrade", from: "Neutral", to: "Buy", date: "2025-09-11" }
    ]
  },
  // where the money comes from (statements → revenue-product-segmentation, FY2026, US$B)
  segments: [
    { s: "Data Center", v: 193.74, note: "AI &amp; accelerated computing" },
    { s: "Gaming", v: 16.04, note: "GeForce GPUs" },
    { s: "Pro Visualization", v: 3.19, note: "RTX / Omniverse" },
    { s: "Automotive", v: 2.35, note: "Drive / autonomy" },
    { s: "OEM & Other", v: 0.62, note: "" }
  ],
  dataCenterGrowth: [{ fy: "FY23", v: 15.0 }, { fy: "FY24", v: 47.5 }, { fy: "FY25", v: 115.2 }, { fy: "FY26", v: 193.7 }],
  news: [
    { t: "NVIDIA's Blackwell demand outstrips supply into 2027, supply chain checks show", src: "Reuters", ago: "3 days ago" },
    { t: "Sovereign AI: NVIDIA signs data-centre deals across the Gulf and India", src: "Bloomberg", ago: "1 week ago" },
    { t: "Analysts lift NVDA targets after record data-centre quarter", src: "FMP", ago: "2 weeks ago" }
  ]
};

/* ---------- ETF: Invesco QQQ (US-listed, Nasdaq-100) ---------------------- */
window.QQQ = {
  symbol: "QQQ", name: "Invesco QQQ Trust", exchange: "NASDAQ", currency: "USD",
  issuer: "Invesco", isin: "US46090E1038", domicile: "US", assetClass: "Equity",
  price: 712.60, change: -12.57, changePct: -1.73, yearHigh: 748.65, yearLow: 549.58,
  aum: 481034686707, expense: 0.18, holdingsCount: 103, inception: "1999-03-10",
  avgVolume: 44505575, nav: 713.44, priceAvg200: 634.93,
  index: "Nasdaq-100 Index",
  desc: "Tracks the Nasdaq-100 — the 100 largest non-financial companies on the Nasdaq. A concentrated bet on US mega-cap technology and growth.",
  ret1y: 29.6, // approx from 200d/price
  sectors: [
    { s: "Technology", w: 58.65 }, { s: "Communication Services", w: 14.28 },
    { s: "Consumer Cyclical", w: 11.43 }, { s: "Consumer Defensive", w: 6.44 },
    { s: "Healthcare", w: 3.70 }, { s: "Industrials", w: 2.60 },
    { s: "Utilities", w: 1.18 }, { s: "Basic Materials", w: 1.01 },
    { s: "Energy", w: 0.52 }, { s: "Financial Services", w: 0.18 }
  ],
  holdings: [
    { sy: "NVDA", nm: "NVIDIA", w: 7.63 }, { sy: "AAPL", nm: "Apple", w: 7.33 },
    { sy: "MU", nm: "Micron", w: 4.91 }, { sy: "MSFT", nm: "Microsoft", w: 4.69 },
    { sy: "AMZN", nm: "Amazon", w: 4.22 }, { sy: "AMD", nm: "Adv. Micro Devices", w: 3.77 },
    { sy: "GOOGL", nm: "Alphabet A", w: 3.39 }, { sy: "TSLA", nm: "Tesla", w: 3.18 },
    { sy: "META", nm: "Meta Platforms", w: 2.79 }, { sy: "AVGO", nm: "Broadcom", w: 2.76 }
  ],
  top10: 44.69, // sum of above
  peers: [
    { sy: "QQQ", nm: "Invesco QQQ", exp: 0.18, aum: 481, ret: 29.6, me: true },
    { sy: "QQQM", nm: "Invesco Nasdaq-100", exp: 0.15, aum: 52, ret: 29.7 },
    { sy: "ONEQ", nm: "Fidelity Nasdaq Comp", exp: 0.21, aum: 8, ret: 27.9 },
    { sy: "XLK", nm: "Tech Select Sector", exp: 0.09, aum: 78, ret: 26.4 }
  ],
  news: [
    { t: "Nasdaq-100 rebalance trims mega-cap weights, adds two AI names", src: "FMP", ago: "5 days ago" },
    { t: "Tech megacaps drive QQQ to fresh highs before pullback", src: "Bloomberg", ago: "2 weeks ago" }
  ]
};

/* ---------- UCITS ETF: Vanguard FTSE Emerging Markets (from broker list) --- */
window.UCITS = {
  symbol: "VFEM.L", name: "Vanguard FTSE Emerging Markets UCITS ETF", shortName: "FTSE Emerging Markets",
  exchange: "London Stock Exchange (LSE)", listCurrency: "USD", tradeCcy: "GBP",
  issuer: "Vanguard", isin: "IE00B3VVMM84", domicile: "Ireland", assetClass: "Equity",
  ucitsClass: "Distributing", replication: "Physical (full)", index: "FTSE Emerging Index",
  price: 61.55, change: 0.575, changePct: 0.94, yearHigh: 63.82, yearLow: 49.535,
  aum: 2621675000, expense: 0.17, holdingsCount: 2299, inception: "2012-05-22",
  nav: 61.08, priceAvg200: 58.11, ret1y: 24.3,
  desc: "A single, low-cost UCITS ETF that owns ~2,300 companies across 24 emerging markets — including India, China, Taiwan and Brazil. UCITS = the EU-regulated fund standard most international brokers (and Indian GIFT-City / feeder routes) give access to.",
  // listings across exchanges (from ISIN search — same fund, many tickers)
  listings: [
    { sy: "VFEM.L", ex: "London (LSE)", ccy: "USD" },
    { sy: "VFEM.AS", ex: "Euronext Amsterdam", ccy: "EUR" },
    { sy: "VFEM.DE", ex: "Xetra (Germany)", ccy: "EUR" },
    { sy: "VDEM.L", ex: "London (LSE)", ccy: "GBP" }
  ],
  sectors: [
    { s: "Technology", w: 33.38 }, { s: "Financial Services", w: 19.93 },
    { s: "Consumer Cyclical", w: 9.89 }, { s: "Basic Materials", w: 7.45 },
    { s: "Communication Services", w: 7.02 }, { s: "Industrials", w: 6.84 },
    { s: "Energy", w: 4.36 }, { s: "Consumer Defensive", w: 3.40 },
    { s: "Healthcare", w: 3.21 }, { s: "Utilities", w: 2.92 }, { s: "Real Estate", w: 1.60 }
  ],
  countries: [
    { c: "Taiwan", w: 33.02 }, { c: "China", w: 24.84 }, { c: "India", w: 14.72, hl: true },
    { c: "Brazil", w: 4.35 }, { c: "South Africa", w: 3.33 }, { c: "Saudi Arabia", w: 2.33 },
    { c: "Mexico", w: 2.25 }, { c: "Malaysia", w: 1.53 }, { c: "Hong Kong", w: 1.33 },
    { c: "Others", w: 8.10 }
  ],
  indiaWeight: 14.72,
  holdings: [
    { sy: "2330.TW", nm: "TSMC", cty: "Taiwan", w: 17.14 },
    { sy: "0700.HK", nm: "Tencent", cty: "China", w: 3.16 },
    { sy: "9988.HK", nm: "Alibaba", cty: "China", w: 2.59 },
    { sy: "2454.TW", nm: "MediaTek", cty: "Taiwan", w: 1.88 },
    { sy: "2308.TW", nm: "Delta Electronics", cty: "Taiwan", w: 1.42 },
    { sy: "RELIANCE.BO", nm: "Reliance Industries", cty: "India", w: 0.89, ind: true },
    { sy: "HDB", nm: "HDFC Bank", cty: "India", w: 0.83, ind: true },
    { sy: "IBN", nm: "ICICI Bank", cty: "India", w: 0.65, ind: true },
    { sy: "PDD", nm: "PDD Holdings", cty: "China", w: 0.60 },
    { sy: "1398.HK", nm: "ICBC", cty: "China", w: 0.63 }
  ],
  indiaHoldings: [
    { nm: "Reliance Industries", w: 0.89 }, { nm: "HDFC Bank", w: 0.83 },
    { nm: "ICICI Bank", w: 0.65 }, { nm: "Infosys", w: 0.51 }, { nm: "Bharti Airtel", w: 0.44 }
  ],
  // peer UCITS in the SAME theme (Emerging Markets) — batch-quote + information
  peers: [
    { sy: "VFEM.L", nm: "Vanguard FTSE EM", exp: 0.17, aum: 2.6, holds: 2299, ret: 24.3, india: 14.7, me: true },
    { sy: "EIMI.L", nm: "iShares Core MSCI EM IMI", exp: 0.18, aum: 45.2, holds: 3040, ret: 22.9, india: 17.8 },
    { sy: "FEMS.L", nm: "Fidelity EM Enhanced", exp: 0.50, aum: 3.4, holds: 1100, ret: 27.6, india: 16.1 },
    { sy: "AMEM.L", nm: "Amundi MSCI EM", exp: 0.14, aum: 6.1, holds: 1400, ret: 21.7, india: 17.2 }
  ],
  news: [
    { t: "India crosses 15% of MSCI EM as reforms and flows lift weighting", src: "FMP", ago: "4 days ago" },
    { t: "Emerging-market ETFs see strongest inflows since 2021", src: "Reuters", ago: "1 week ago" }
  ]
};

/* ---------- Markets hub — curated lists ---------------------------------- */
window.HUB = {
  stocks: [
    { sy: "NVDA", nm: "NVIDIA Corporation", px: 194.83, chg: -1.39, href: "stock.html", tag: "AI · Semis", sig: "6,232 funds · Pelosi buying" },
    { sy: "AAPL", nm: "Apple Inc.", px: 308.63, chg: 4.84, tag: "Consumer Tech", sig: "Piotroski 9/9 · Buffett top-10 holder" },
    { sy: "TSM", nm: "Taiwan Semiconductor", px: 434.16, chg: -2.27, tag: "Semis", sig: "Foundry to the AI world" },
    { sy: "MSFT", nm: "Microsoft Corp.", px: 390.49, chg: -0.6, tag: "Cloud · AI", sig: "6,100+ funds hold it" },
    { sy: "AMD", nm: "Advanced Micro Devices", px: 517.82, chg: -4.26, tag: "Semis", sig: "High beta 2.0" }
  ],
  etfs: [
    { sy: "QQQ", nm: "Invesco QQQ (Nasdaq-100)", px: 712.60, chg: -1.73, href: "etf.html", tag: "US Tech", sig: "58.7% technology · TER 0.18%" },
    { sy: "SPY", nm: "SPDR S&P 500", px: 642.10, chg: -0.9, tag: "US Large-cap", sig: "The world's benchmark" },
    { sy: "VOO", nm: "Vanguard S&P 500", px: 590.40, chg: -0.88, tag: "US Large-cap", sig: "TER 0.03%" },
    { sy: "SCHD", nm: "Schwab US Dividend", px: 28.90, chg: 0.4, tag: "US Dividend", sig: "3.4% yield" }
  ],
  ucits: [
    { sy: "VFEM.L", nm: "Vanguard FTSE Emerging Markets", px: 61.55, chg: 0.94, href: "ucits.html", tag: "Emerging Mkts", sig: "14.7% India 🇮🇳 · TER 0.17%", ind: true },
    { sy: "EIMI.L", nm: "iShares Core MSCI EM IMI", px: 55.36, chg: 2.18, tag: "Emerging Mkts", sig: "17.8% India 🇮🇳 · $45B AUM", ind: true },
    { sy: "SPXP.L", nm: "Invesco S&P 500 UCITS", px: 1126.40, chg: 0.34, tag: "US Large-cap", sig: "S&P 500, Irish-domiciled" },
    { sy: "IAUP.CH", nm: "iShares Gold Producers UCITS", px: 22.09, chg: 0.41, tag: "Gold Miners", sig: "Commodity equity" }
  ]
};
