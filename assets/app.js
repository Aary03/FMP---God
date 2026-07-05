/* ==========================================================================
   Valura.Ai — Asset Pages · shared helpers + inline SVG chart library
   Pure vanilla JS, no dependencies. Charts are generated as inline SVG so the
   engineering team can see exactly what renders. Price paths are deterministic
   (seeded) synthetic series for the prototype — swap for the `chart` endpoint
   (historical-price-eod-light) in production. All headline numbers are real.
   ========================================================================== */
(function () {
  const FX = window.FX || { USD: 85.4, GBP: 108.2 };

  /* ---- formatting ------------------------------------------------------- */
  const F = {
    money(n, ccy) {
      const s = n < 0 ? "-" : ""; n = Math.abs(n);
      const sym = ccy === "GBP" ? "£" : ccy === "EUR" ? "€" : ccy === "INR" ? "₹" : "$";
      if (n >= 1e12) return s + sym + (n / 1e12).toFixed(2) + "T";
      if (n >= 1e9) return s + sym + (n / 1e9).toFixed(2) + "B";
      if (n >= 1e6) return s + sym + (n / 1e6).toFixed(1) + "M";
      if (n >= 1e3) return s + sym + (n / 1e3).toFixed(1) + "K";
      return s + sym + n.toFixed(2);
    },
    px(n, ccy) {
      const sym = ccy === "GBP" ? "£" : ccy === "EUR" ? "€" : ccy === "INR" ? "₹" : "$";
      return sym + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    inr(usd, ccy) {
      const rate = FX[ccy || "USD"] || FX.USD;
      const v = usd * rate;
      if (v >= 1e7) return "₹" + (v / 1e7).toFixed(2) + " Cr";
      if (v >= 1e5) return "₹" + (v / 1e5).toFixed(2) + " L";
      return "₹" + Math.round(v).toLocaleString("en-IN");
    },
    pct(n, d) { return (n > 0 ? "+" : "") + n.toFixed(d == null ? 2 : d) + "%"; },
    signClass(n) { return n > 0 ? "up" : n < 0 ? "down" : "flat"; },
    arrow(n) { return n > 0 ? "▲" : n < 0 ? "▼" : "▬"; }
  };
  window.F = F;

  /* ---- deterministic PRNG (so charts are stable across reloads) --------- */
  function seed(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  function series(sym, n, start, end, vol) {
    const rnd = seed(sym); const pts = []; let v = start;
    const drift = (end - start) / n;
    for (let i = 0; i < n; i++) { v += drift + (rnd() - 0.5) * vol; pts.push(v); }
    pts[n - 1] = end; return pts;
  }

  /* ---- sparkline -------------------------------------------------------- */
  window.sparkline = function (sym, up, w, h) {
    w = w || 120; h = h || 34;
    const pts = series(sym, 34, up ? 1 : 1.1, up ? 1.12 : 0.92, 0.02);
    const min = Math.min(...pts), max = Math.max(...pts), rng = max - min || 1;
    const col = up ? "var(--positive)" : "var(--negative)";
    const d = pts.map((p, i) => `${(i / (pts.length - 1)) * w},${h - ((p - min) / rng) * (h - 4) - 2}`).join(" ");
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" style="display:block">
      <polyline points="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  };

  /* ---- area chart (performance) ---------------------------------------- */
  window.areaChart = function (el, sym, lo, hi, last, opts) {
    opts = opts || {}; const w = 760, h = 260, pad = 4;
    const n = 120; const pts = series(sym + (opts.range || ""), n, lo * 1.02, last, (hi - lo) * 0.06);
    let mn = Math.min(...pts), mx = Math.max(...pts); const rng = mx - mn || 1;
    const up = pts[n - 1] >= pts[0];
    const col = up ? "var(--positive)" : "var(--negative)";
    const X = i => pad + (i / (n - 1)) * (w - pad * 2);
    const Y = v => h - pad - ((v - mn) / rng) * (h - pad * 2 - 18);
    const line = pts.map((p, i) => `${X(i).toFixed(1)},${Y(p).toFixed(1)}`).join(" ");
    const area = `${pad},${h - pad} ` + line + ` ${w - pad},${h - pad}`;
    const gid = "g" + sym.replace(/\W/g, "");
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" preserveAspectRatio="none" style="display:block;overflow:visible">
      <defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="${up ? 'var(--green-300)' : 'var(--negative)'}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${up ? 'var(--green-300)' : 'var(--negative)'}" stop-opacity="0"/></linearGradient></defs>
      <line x1="0" y1="${Y(pts[0]).toFixed(1)}" x2="${w}" y2="${Y(pts[0]).toFixed(1)}" stroke="var(--border-hairline)" stroke-dasharray="4 4"/>
      <polygon points="${area}" fill="url(#${gid})"/>
      <polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${X(n - 1).toFixed(1)}" cy="${Y(pts[n - 1]).toFixed(1)}" r="4" fill="${col}" stroke="#fff" stroke-width="2"/>
    </svg>`;
  };

  /* ---- donut (weights) -------------------------------------------------- */
  const PAL = ["#02A24B", "#34BD73", "#6FD49C", "#0B7038", "#A6E8C2", "#2D7FF9", "#8FC0FF", "#E8A33D", "#C6CDCA", "#0C4F2C", "#D2F4E0"];
  window.donut = function (items, keyW, keyL, size, thick) {
    size = size || 190; thick = thick || 26; const r = (size - thick) / 2, cx = size / 2, cy = size / 2;
    const C = 2 * Math.PI * r; let off = 0; const total = items.reduce((s, x) => s + x[keyW], 0);
    const segs = items.map((x, i) => {
      const frac = x[keyW] / total; const len = frac * C;
      const s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PAL[i % PAL.length]}"
        stroke-width="${thick}" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}"
        stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      off += len; return s;
    }).join("");
    return { svg: `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${segs}</svg>`, pal: PAL };
  };
  window.PAL = PAL;

  /* ---- gauge (0..max needle, e.g. Piotroski/rating) --------------------- */
  window.gauge = function (val, max, label) {
    const w = 180, h = 104, cx = w / 2, cy = h - 8, r = 74;
    const a0 = Math.PI, a1 = 0; const frac = Math.max(0, Math.min(1, val / max));
    const ang = a0 + (a1 - a0) * frac;
    const pt = (a, rr) => [cx + Math.cos(a) * rr, cy - Math.sin(a) * rr];
    const arc = (aS, aE, rr) => { const [x1, y1] = pt(aS, rr), [x2, y2] = pt(aE, rr); const large = (aS - aE) > Math.PI ? 1 : 0; return `M ${x1} ${y1} A ${rr} ${rr} 0 ${large} 1 ${x2} ${y2}`; };
    const [nx, ny] = pt(ang, r - 6);
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
      <path d="${arc(a0, a1, r)}" fill="none" stroke="var(--surface-sunken)" stroke-width="12" stroke-linecap="round"/>
      <path d="${arc(a0, ang, r)}" fill="none" stroke="var(--brand)" stroke-width="12" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--ink-900)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="var(--ink-900)"/></svg>`;
  };

  /* ---- shared topbar ---------------------------------------------------- */
  window.topbar = function (active) {
    const items = [["Home", "index.html", "home"], ["Markets", "index.html", "markets"],
      ["Portfolio", "#", "port"], ["Watchlist", "#", "watch"], ["Learn", "#", "learn"]];
    return `<header class="topbar"><div class="container-wide topbar-inner">
      <a class="brand" href="index.html"><img src="assets/design/assets/logo-valura-icon-gradient.png" alt="Valura">Valura<span class="dotai">.Ai</span></a>
      <nav class="topnav">${items.map(i => `<a href="${i[1]}" class="${i[2] === active ? 'active' : ''}">${i[0]}</a>`).join("")}</nav>
      <div class="spacer"></div>
      <label class="searchbar">🔎<input placeholder="Search stocks, ETFs, UCITS, ISIN…"></label>
      <button class="btn btn-soft btn-sm">✨ Ask Val</button>
      <div class="avatar-btn">A</div>
    </div></header>`;
  };
  window.footer = function () {
    return `<footer class="foot"><div class="container-wide foot-in">
      <div><a class="brand" href="index.html" style="font-size:15px"><img src="assets/design/assets/logo-valura-icon-gradient.png" alt="">Valura<span class="dotai">.Ai</span></a>
        <p class="disc" style="margin-top:10px">Money meets intelligence.</p></div>
      <p class="disc">Prototype for the Valura product & engineering team. Data shown was pulled live from the Financial Modeling Prep API (Max plan) on 5 Jul 2026 and is for demonstration only — not investment advice. Prices are delayed. Congressional and 13F disclosures are public filings and are lagged by law. ₹ conversions are illustrative.</p>
    </div></footer>`;
  };

  /* ---- mount shared chrome + init charts on DOM ready ------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-topbar]").forEach(e => e.outerHTML = window.topbar(e.getAttribute("data-topbar")));
    document.querySelectorAll("[data-footer]").forEach(e => e.outerHTML = window.footer());
    document.querySelectorAll("[data-spark]").forEach(e => {
      e.innerHTML = window.sparkline(e.getAttribute("data-spark"), e.getAttribute("data-up") !== "false",
        +e.getAttribute("data-w") || 120, +e.getAttribute("data-h") || 34);
    });
  });
})();
