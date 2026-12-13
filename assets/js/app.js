/* ==========================================================================
   Site behaviour. Content lives in data.js — this file only renders it.
   ========================================================================== */

(function () {
  "use strict";

  const SITE = window.SITE || {};
  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const PUBLICATIONS = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS : [];
  const TOOLBOX = Array.isArray(window.TOOLBOX) ? window.TOOLBOX : [];
  const FOCUS = Array.isArray(window.FOCUS) ? window.FOCUS : [];
  const RESEARCH = Array.isArray(window.RESEARCH) ? window.RESEARCH : [];
  const RESTRICTED = window.RESTRICTED || {};
  const RESTRICTED_ITEMS = Array.isArray(RESTRICTED.items) ? RESTRICTED.items : [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);

  const icon = (name, cls) =>
    `<svg class="${cls || ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

  const normalize = (value) =>
    String(value == null ? "" : value)
      .toLowerCase()
      .replace(/\u0307/g, "")
      .replace(/ı/g, "i")
      .replace(/ş/g, "s")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c");

  /* ---------- language ----------
     The active language is declared by <html lang>. Only the visible labels are
     translated; category keys, filter values and publication type keys stay in
     English because they drive figure selection, URLs and CSS. */
  const SUPPORTED_LANGS = ["en", "tr", "de"];
  const DOC_LANG = String(document.documentElement.getAttribute("lang") || "en")
    .slice(0, 2)
    .toLowerCase();
  const LANG = SUPPORTED_LANGS.indexOf(DOC_LANG) === -1 ? "en" : DOC_LANG;
  const STRINGS = (window.UI && (window.UI[LANG] || window.UI.en)) || {};
  const CATEGORY_LABELS = window.CATEGORY_LABELS || {};
  const LANG_KEY = "mrs-lang";

  const pick = (value) =>
    value && typeof value === "object" && !Array.isArray(value)
      ? value[LANG] != null
        ? value[LANG]
        : value.en
      : value;

  const fill = (template, vars) =>
    String(template == null ? "" : template).replace(/\{(\w+)\}/g, (match, key) =>
      vars && vars[key] != null ? String(vars[key]) : match
    );

  const tr = (key, fallback) => (STRINGS[key] != null ? STRINGS[key] : fallback);

  /* A private repository is a fact, not a link: the URL returns 404 to anyone
     who is not signed in, so the record states its status instead. */
  const privateNote = (cls) =>
    `<span class="${cls || "priv-note"}">${esc(tr("privateRepo", "Private — on request"))}</span>`;

  /* Pages keep the language in the first path segment, so a link to another
     page of the same language must be resolved from the page root rather than
     from the current file. data-root carries that prefix ("" at the top level,
     "../../../" from a project page). */
  const ROOT = document.documentElement.getAttribute("data-root") || "";
  const LANG_DIR = LANG === "en" ? "" : LANG + "/";
  const site = (rel) => ROOT + LANG_DIR + rel;
  const pageHref = (id) => site("p/" + encodeURIComponent(id) + "/");

  const fmtNumber = (value) => Number(value).toLocaleString(tr("numberLocale", "en-GB"));

  const categoryLabel = (category) => pick(CATEGORY_LABELS[category]) || category;

  /* ISO 7064 MOD 11-2 over the first fifteen digits of an ORCID. The check
     digit is derived, never typed in, so the displayed reading stays truthful. */
  function orcidCheck(orcid) {
    const digits = String(orcid == null ? "" : orcid).replace(/\D/g, "").slice(0, 15);
    if (digits.length !== 15) return "";
    let total = 0;
    for (let i = 0; i < 15; i += 1) total = (total + Number(digits.charAt(i))) * 2;
    const remainder = total % 11;
    const check = (12 - remainder) % 11;
    return check === 10 ? "X" : String(check);
  }

  /* ---------- deterministic generative art ---------- */
  function seedFrom(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function random(seed) {
    let a = seed;
    return function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- deterministic scientific figures ---------- */
  const PLOT = { x: 26, y: 18, w: 348, h: 96 };
  const PX = (t) => PLOT.x + t * PLOT.w;
  const PY = (t) => PLOT.y + (1 - t) * PLOT.h;

  function axes(parts, xLabels, yLabels, names) {
    parts.push(
      `<rect class="fig-frame" x="${PLOT.x}" y="${PLOT.y}" width="${PLOT.w}" height="${PLOT.h}"/>`
    );
    if (names) {
      parts.push(`<text class="fig-axis" x="${PLOT.x}" y="${PLOT.y - 6}">${esc(names[1])}</text>`);
      parts.push(
        `<text class="fig-axis" x="${PLOT.x + PLOT.w}" y="${PLOT.y + PLOT.h + 24}" text-anchor="end">${esc(
          names[0]
        )}</text>`
      );
    }
    xLabels.forEach((label, i) => {
      const t = xLabels.length > 1 ? i / (xLabels.length - 1) : 0;
      const x = PX(t);
      parts.push(`<line class="fig-grid" x1="${x}" y1="${PLOT.y}" x2="${x}" y2="${PLOT.y + PLOT.h}"/>`);
      parts.push(`<line class="fig-tick" x1="${x}" y1="${PLOT.y + PLOT.h}" x2="${x}" y2="${PLOT.y + PLOT.h + 3}"/>`);
      parts.push(`<text x="${x}" y="${PLOT.y + PLOT.h + 13}" text-anchor="middle">${label}</text>`);
    });
    yLabels.forEach((label, i) => {
      const t = yLabels.length > 1 ? i / (yLabels.length - 1) : 0;
      const y = PY(t);
      parts.push(`<line class="fig-grid" x1="${PLOT.x}" y1="${y}" x2="${PLOT.x + PLOT.w}" y2="${y}"/>`);
      parts.push(`<line class="fig-tick" x1="${PLOT.x - 3}" y1="${y}" x2="${PLOT.x}" y2="${y}"/>`);
      parts.push(`<text x="${PLOT.x - 6}" y="${y + 2.4}" text-anchor="end">${label}</text>`);
    });
  }

  function figLogLog(rnd) {
    const parts = [];
    axes(parts, ["10⁰", "10¹", "10²", "10³"], ["10⁻⁴", "10⁻²", "10⁰"], ["log r", "log N"]);
    const alpha = 1.32 + rnd() * 0.78;
    const r2 = 0.9 + rnd() * 0.08;
    const n = 480 + Math.floor(rnd() * 9200);

    const band = [];
    for (let i = 0; i <= 14; i += 1) {
      const t = i / 14;
      band.push(`${PX(t).toFixed(1)},${PY(0.86 - t * 0.7 + 0.055).toFixed(1)}`);
    }
    for (let i = 14; i >= 0; i -= 1) {
      const t = i / 14;
      band.push(`${PX(t).toFixed(1)},${PY(0.86 - t * 0.7 - 0.055).toFixed(1)}`);
    }
    parts.push(`<polygon class="fig-band" points="${band.join(" ")}"/>`);
    parts.push(
      `<line class="fig-fit" x1="${PX(0.03).toFixed(1)}" y1="${PY(0.85).toFixed(1)}" x2="${PX(0.99).toFixed(1)}" y2="${PY(0.14).toFixed(1)}"/>`
    );

    for (let i = 0; i < 34; i += 1) {
      const t = 0.02 + rnd() * 0.96;
      const y = 0.85 - t * 0.71 + (rnd() - 0.5) * 0.17;
      parts.push(
        `<circle class="fig-pt" cx="${PX(t).toFixed(1)}" cy="${PY(y).toFixed(1)}" r="${(0.9 + rnd() * 1.2).toFixed(1)}"/>`
      );
    }


    return {
      kind: "loglog",
      vars: { alpha: alpha.toFixed(2), n: fmtNumber(n) },
      parts,
      caption: "Log–log scaling of block perimeter",
      metric: `α ${alpha.toFixed(2)} · n ${fmtNumber(n)}`
    };
  }

  function figField(rnd) {
    const parts = [];
    parts.push(
      `<rect class="fig-frame" x="${PLOT.x}" y="${PLOT.y}" width="${PLOT.w}" height="${PLOT.h}"/>`
    );
    const cols = 34;
    const rows = 10;
    const cw = PLOT.w / cols;
    const ch = PLOT.h / rows;
    const cores = [
      { x: 0.16 + rnd() * 0.26, y: 0.24 + rnd() * 0.5, s: 0.16 + rnd() * 0.09, w: 1 },
      { x: 0.52 + rnd() * 0.34, y: 0.18 + rnd() * 0.62, s: 0.1 + rnd() * 0.12, w: 0.78 },
      { x: 0.1 + rnd() * 0.8, y: rnd(), s: 0.07 + rnd() * 0.1, w: 0.55 }
    ];
    const field = (u, v) =>
      cores.reduce(
        (sum, c) =>
          sum + c.w * Math.exp(-(((u - c.x) ** 2 + (v - c.y) ** 2) / (2 * c.s * c.s))),
        0
      );

    for (let c = 0; c < cols; c += 1) {
      for (let r = 0; r < rows; r += 1) {
        const value = Math.min(1, field((c + 0.5) / cols, (r + 0.5) / rows));
        if (value < 0.05) continue;
        parts.push(
          `<rect x="${(PLOT.x + c * cw + 0.4).toFixed(1)}" y="${(PLOT.y + r * ch + 0.4).toFixed(1)}" width="${(cw - 0.8).toFixed(1)}" height="${(ch - 0.8).toFixed(1)}" class="fig-cell" opacity="${(0.04 + value * 0.86).toFixed(2)}"/>`
        );
      }
    }

    [0.55, 0.24].forEach((level, k) => {
      const rx = cores[0].s * Math.sqrt(-2 * Math.log(level)) * PLOT.w;
      const ry = cores[0].s * Math.sqrt(-2 * Math.log(level)) * PLOT.h;
      parts.push(
        `<ellipse class="fig-contour" cx="${PX(cores[0].x).toFixed(1)}" cy="${PY(1 - cores[0].y).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" opacity="${(0.62 - k * 0.24).toFixed(2)}"/>`
      );
    });

    parts.push(
      `<line class="fig-scale" x1="${PLOT.x + 9}" y1="${PLOT.y + PLOT.h - 7}" x2="${PLOT.x + 47}" y2="${PLOT.y + PLOT.h - 7}"/>`
    );

    const cells = fmtNumber(cols * rows);
    return {
      kind: "field",
      vars: { cells },
      parts,
      caption: "Regime field under mask-aware growth",
      metric: `cells ${cells} · Δt ${pick({ en: "+10 yr", tr: "+10 yıl", de: "+10 a" })}`
    };
  }

  function figRankSize(rnd) {
    const parts = [];
    axes(parts, ["1", "10²", "10⁴", "10⁶"], ["10⁰", "10²", "10⁴"], ["log r", "log N"]);
    const q = 0.92 + rnd() * 0.42;
    const n = 180 + Math.floor(rnd() * 1600);
    const steps = 44;
    const pts = [];
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const y = 0.14 + Math.pow(1 - t, 1.9) * 0.78 + (rnd() - 0.5) * 0.02;
      pts.push([PX(t), PY(Math.max(0.04, Math.min(0.96, y)))]);
    }
    parts.push(
      `<polygon class="fig-band" points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} ${PLOT.x + PLOT.w},${PY(0)} ${PLOT.x},${PY(0)}"/>`
    );
    parts.push(
      `<path class="fig-series" d="${pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ")}"/>`
    );
    for (let i = 0; i < pts.length; i += 5) {
      parts.push(`<circle class="fig-pt" cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="1.5"/>`);
    }
    return {
      kind: "ranksize",
      vars: { q: q.toFixed(2), n },
      parts,
      caption: "Rank–size distribution of centres",
      metric: `q ${q.toFixed(2)} · ${pick({ en: "cities", tr: "kent", de: "Städte" })} ${n}`
    };
  }

  function figGraph(rnd) {
    const parts = [];
    parts.push(
      `<rect class="fig-frame" x="${PLOT.x}" y="${PLOT.y}" width="${PLOT.w}" height="${PLOT.h}"/>`
    );
    const count = 15 + Math.floor(rnd() * 7);
    const nodes = [];
    for (let i = 0; i < count; i += 1) {
      nodes.push({
        x: 0.06 + rnd() * 0.88,
        y: 0.12 + rnd() * 0.76,
        k: 0
      });
    }
    const seen = new Set();
    const edges = [];
    for (let i = 0; i < count; i += 1) {
      const links = 1 + Math.floor(rnd() * 3);
      for (let l = 0; l < links; l += 1) {
        const j = Math.floor(rnd() * count);
        if (j === i) continue;
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        edges.push([i, j]);
        nodes[i].k += 1;
        nodes[j].k += 1;
      }
    }
    edges.forEach(([a, b]) => {
      parts.push(
        `<line class="fig-edge" x1="${PX(nodes[a].x).toFixed(1)}" y1="${PY(1 - nodes[a].y).toFixed(1)}" x2="${PX(nodes[b].x).toFixed(1)}" y2="${PY(1 - nodes[b].y).toFixed(1)}"/>`
      );
    });
    nodes.forEach((node) => {
      parts.push(
        `<circle class="fig-node" cx="${PX(node.x).toFixed(1)}" cy="${PY(1 - node.y).toFixed(1)}" r="${(1.8 + Math.min(2.4, node.k * 0.5)).toFixed(1)}"/>`
      );
    });
    const mean = (edges.length * 2) / nodes.length;
    return {
      kind: "graph",
      vars: { mean: mean.toFixed(2), count: fmtNumber(count) },
      parts,
      caption: "Tool-call graph and degree structure",
      metric: `k̄ ${mean.toFixed(2)} · ${pick({ en: "nodes", tr: "düğüm", de: "Knoten" })} ${fmtNumber(count)}`
    };
  }

  function figSpectrum(rnd) {
    const parts = [];
    axes(parts, ["0", "0.25", "0.50", "0.75", "1"], ["0", "0.5", "1"], ["x", "y"]);
    const bars = 52;
    const peak = 0.2 + rnd() * 0.55;
    const width = PLOT.w / bars;
    let envelope = "";
    for (let i = 0; i < bars; i += 1) {
      const f = i / (bars - 1);
      const base =
        0.08 +
        0.72 * Math.exp(-((f - peak) ** 2) / 0.012) +
        0.26 * Math.exp(-((f - 0.86) ** 2) / 0.006) +
        rnd() * 0.12;
      const h = Math.min(0.95, base) * PLOT.h;
      const x = PLOT.x + i * width;
      parts.push(
        `<rect class="fig-bar" x="${(x + 0.5).toFixed(1)}" y="${(PLOT.y + PLOT.h - h).toFixed(1)}" width="${(width - 0.9).toFixed(1)}" height="${h.toFixed(1)}" opacity="${(0.22 + Math.min(0.7, base)).toFixed(2)}"/>`
      );
      envelope += `${i ? "L" : "M"}${(x + width / 2).toFixed(1)} ${(PLOT.y + PLOT.h - h).toFixed(1)} `;
    }
    parts.push(`<path class="fig-fit" d="${envelope}"/>`);
    parts.push(
      `<line class="fig-marker" x1="${PX(peak).toFixed(1)}" y1="${PLOT.y}" x2="${PX(peak).toFixed(1)}" y2="${PLOT.y + PLOT.h}"/>`
    );
    return {
      kind: "spectrum",
      vars: { peak: peak.toFixed(2), bands: fmtNumber(bars) },
      parts,
      caption: "Spectral density of morphological form",
      metric: `f* ${peak.toFixed(2)} · ${pick({ en: "bands", tr: "bant", de: "Bänder" })} ${fmtNumber(bars)}`
    };
  }

  function figScatter(rnd) {
    const parts = [];
    axes(parts, ["0", "0.25", "0.50", "0.75", "1"], ["0", "0.5", "1"], ["x", "y"]);
    const r = 0.72 + rnd() * 0.22;
    const n = 240 + Math.floor(rnd() * 2600);
    const band = [];
    for (let i = 0; i <= 12; i += 1) {
      const t = i / 12;
      band.push(`${PX(t).toFixed(1)},${PY(0.14 + t * 0.72 + 0.07).toFixed(1)}`);
    }
    for (let i = 12; i >= 0; i -= 1) {
      const t = i / 12;
      band.push(`${PX(t).toFixed(1)},${PY(0.14 + t * 0.72 - 0.07).toFixed(1)}`);
    }
    parts.push(`<polygon class="fig-band" points="${band.join(" ")}"/>`);
    parts.push(
      `<line class="fig-fit" x1="${PX(0.02).toFixed(1)}" y1="${PY(0.16).toFixed(1)}" x2="${PX(0.98).toFixed(1)}" y2="${PY(0.85).toFixed(1)}"/>`
    );
    for (let i = 0; i < 40; i += 1) {
      const t = rnd();
      const y = 0.15 + t * 0.7 + (rnd() - 0.5) * 0.2;
      parts.push(
        `<circle class="fig-pt" cx="${PX(t).toFixed(1)}" cy="${PY(Math.max(0.02, Math.min(0.98, y))).toFixed(1)}" r="${(0.9 + rnd() * 1.1).toFixed(1)}"/>`
      );
    }
    return {
      kind: "scatter",
      vars: { r: r.toFixed(2), n: fmtNumber(n) },
      parts,
      caption: "Observed against predicted density",
      metric: `r ${r.toFixed(2)} · n ${fmtNumber(n)}`
    };
  }

  const FIGS = {
    loglog: figLogLog,
    field: figField,
    ranksize: figRankSize,
    graph: figGraph,
    spectrum: figSpectrum,
    scatter: figScatter
  };

  const FIG_BY_CATEGORY = {
    "Urban AI": ["field", "scatter", "loglog"],
    Research: ["loglog", "ranksize", "spectrum"],
    Agentic: ["graph", "spectrum", "ranksize"],
    "Scientific Viz": ["spectrum", "field", "loglog"],
    "Health AI": ["scatter", "ranksize", "graph"],
    Tooling: ["graph", "loglog", "scatter"]
  };

  function studyDiagram(key, rnd) {
    const parts = [];
    if (key === "urban-growth-forecasting") {
      for (let i = 0; i < 40; i++) {
        const y = 15 + i * 3;
        const points = Array.from({ length: 81 }, (_, j) => {
          const x = 20 + j * 4.5;
          const ridge = Math.exp(-((x - 138) ** 2 / 2400 + (Math.abs(y - 75) - 32) ** 2 / 340));
          return `${x},${(y - ridge * 16 + 4 * Math.sin(x / 24)).toFixed(1)}`;
        });
        parts.push(`<polyline class="fig-series" points="${points.join(" ")}" fill="none" stroke="currentColor" stroke-width=".55"/>`);
      }
      parts.push('<path d="M198 42l28 72M98 72L155 72Q175 72 186 43T305 45M155 72Q179 76 194 110T328 91" stroke="var(--ink)" stroke-width="2" fill="none"/>');
    } else if (key === "regime-conditioned-urban-morphology") {
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
        const a = rnd(), b = rnd();
        [a, b, Math.abs(b - a)].forEach((value, k) => {
          parts.push(`<rect class="fig-cell" x="${36 + i * 11 + k * 120}" y="${31 + j * 11}" width="10" height="10" fill="currentColor" opacity="${value.toFixed(2)}"/>`);
        });
      }
      parts.push('<text x="132" y="81">→</text><text x="252" y="81">|Δ|</text>');
    } else if (key === "horizon-quantum-gravity-atlas") {
      for (const k of [1, 2]) {
        for (let j = 0; j < 17; j++) {
          parts.push(`<ellipse class="fig-series" cx="${k * 150 - 25}" cy="75" rx="${k * 27 + j * 2}" ry="${k * 27 - j}" fill="none" stroke="currentColor" stroke-width="${j ? 0.55 : 2}"/>`);
        }
      }
    } else return null;
    return { parts };
  }

  const FIG_CACHE = new Map();
  const FIG_USED = new Set();

  function figureFor(project) {
    const key = project.id || project.title || "x";
    const cached = FIG_CACHE.get(key);
    if (cached) return cached;

    const rnd = random(seedFrom(key));
    const options = FIG_BY_CATEGORY[project.category] || ["loglog", "field"];
    const seeded = options[Math.floor(rnd() * options.length)] || "loglog";
    const kind = options.find((k) => !FIG_USED.has(k)) || seeded;
    FIG_USED.add(kind);
    const fig = studyDiagram(key, rnd) || (FIGS[kind] || FIGS.loglog)(rnd);
    const body = fig.parts.join("");
    // Honest plate label: the drawing is a seeded schematic, so the caption says
    // so and the metric reports the generator's own seed and mark count — the
    // only two numbers this artwork actually has.
    const seed = seedFrom(key) >>> 0;
    const marks = (body.match(/class="fig-(?:pt|bar|cell|node|marker|edge|series)\b/g) || []).length;
    const out = {
      svg: `<svg class="fig-svg" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`,
      caption: inst("schematic", "schematic · generative signature"),
      metric: `${inst("seed", "seed")} 0x${seed.toString(16).padStart(8, "0")} · ${marks} ${inst(
        "marks",
        "marks"
      )}`,
      seed: seed,
      marks: marks,
      kind: kind,
      vars: fig.vars
    };
    FIG_CACHE.set(key, out);
    return out;
  }

  /* ---------- project card ---------- */
  function projectCard(project, index, study) {
    const fig = figureFor(project);
    const plate = String(index + 1).padStart(2, "0");
    const tags = (pick(project.tags) || [])
      .slice(0, 3)
      .map((t) => `<span class="tag">${esc(t)}</span>`)
      .join("");
    const cite = project.cite
      ? `<a href="${esc(project.cite)}" target="_blank" rel="noopener noreferrer">${icon("quote")}DOI</a>`
      : "";
    const demo = project.demo
      ? `<a class="live" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">${icon("external")}${esc(
          tr("live", "Live")
        )}</a>`
      : "";
    const source = project.repo
      ? `<a href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon("github")}${esc(
          tr("source", "Source")
        )}</a>`
      : project.repoPrivate
        ? privateNote()
        : "";

    return `
      <article class="card" data-accent="${esc(project.accent || "ember")}" data-id="${esc(project.id)}" style="--delay:${Math.min(index * 55, 330)}ms">
        <figure class="card-figure" style="view-transition-name:plate-${esc(project.id)}">
          <div class="card-art" aria-hidden="true">
            ${fig.svg}
            <span class="card-fig-no">${esc(tr("figLabel", "Fig."))} ${plate}</span>
            <span class="card-lang">${esc(project.lang || categoryLabel(project.category))}</span>
          </div>
          <figcaption class="card-fig-cap">
            <span class="cap-text">${esc(fig.caption)}</span>
            <span class="cap-metric">${esc(fig.metric)}</span>
          </figcaption>
          <span class="plate-mark" aria-hidden="true"></span>
        </figure>
        <div class="card-body">
          <p class="card-meta"><span class="cat">${esc(categoryLabel(project.category))}</span><span>·</span><span>${esc(project.year)}</span><span class="card-plate">P–${plate}</span></p>
          <h3 class="card-title"><button type="button" data-project-open="${esc(project.id)}">${esc(pick(project.title))}</button></h3>
          ${study ? `<p class="study-question">${esc(study[0])}</p><p>${esc(study[1])}</p>` : ""}
          <p class="card-blurb">${esc(pick(project.blurb))}</p>
          <div class="tag-row">${tags}</div>
          <div class="card-links">
            ${source}
            ${cite}
            ${demo}
            <a class="card-page" href="${esc(pageHref(project.id))}">${icon("arrow-ur")}${esc(
              tr("perm", "Page")
            )}</a>
          </div>
          <p class="repro-row" aria-label="${esc(tr("repro", "Reproducibility"))}">
            <span class="repro">${esc(inst("repro").code || "code")}</span>
            <span class="repro">${esc(inst("repro").seed || "seed")}</span>
          </p>
        </div>
      </article>`;
  }

  /* ---------- renderers ---------- */
  function renderFocus() {
    const host = $("#focus-grid");
    if (!host || !FOCUS.length) return;
    host.innerHTML = FOCUS.map(
      (item, i) => `
      <article class="focus-card reveal" style="--delay:${i * 70}ms">
        <span class="focus-icon">${icon(item.icon || "grid")}</span>
        <h3>${esc(pick(item.title))}</h3>
        <p>${esc(pick(item.body))}</p>
      </article>`
    ).join("");
  }

  function renderFeatured() {
    const host = $("#featured-grid");
    if (!host) return;
    host.innerHTML = Object.entries(window.EDITION).map(([id, copy]) => {
      const index = PROJECTS.findIndex(p => p.id === id);
      return projectCard(PROJECTS[index], index, pick(copy));
    }).join("");
  }

  function renderAll() {
    const host = $("#all-projects");
    if (!host) return;
    host.innerHTML = PROJECTS.map((p, i) => projectCard(p, i)).join("");
  }

  function renderResearch() {
    const host = $("#research-list");
    if (!host || !RESEARCH.length) return;
    host.innerHTML = RESEARCH.map(
      (item, i) => `
      <article class="card reveal" style="--delay:${i * 80}ms">
        <div class="card-body">
          <p class="card-meta"><span class="cat">${esc(pick(item.meta))}</span></p>
          <h3 class="card-title">${esc(pick(item.title))}</h3>
          <p class="card-blurb" style="-webkit-line-clamp:4">${esc(pick(item.blurb))}</p>
          <div class="card-links">
            ${
              item.link
                ? `<a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${icon("external")}${esc(
                    pick(item.linkLabel) || tr("read", "Read")
                  )}</a>`
                : item.private
                  ? privateNote()
                  : ""
            }
          </div>
        </div>
      </article>`
    ).join("");
  }

  const DOI_PREFIX = /^https?:\/\/(dx\.)?doi\.org\//;

  /* BibTeX is assembled only from fields the record already carries: title,
     year, venue, DOI and the site owner from SITE. No field is invented. */
  function bibtexFor(pub, n) {
    const title = pick(pub.title);
    const surname = String(SITE.name).trim().split(/\s+/).pop();
    const given = String(SITE.name).trim().split(/\s+/).slice(0, -1).join(" ");
    const slug = normalize(title)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .split("-")
      .filter(Boolean)
      .slice(0, 2)
      .join("");
    const key = `${normalize(surname)}${pub.year}${slug || n}`;
    const doi = String(pub.doi || "").replace(DOI_PREFIX, "");
    const clean = (v) => String(v || "").replace(/[{}]/g, "");
    return [
      `@article{${key},`,
      `  author  = {${clean(surname)}, ${clean(given)}},`,
      `  title   = {${clean(title)}},`,
      `  year    = {${pub.year}},`,
      `  journal = {${clean(pick(pub.venue))}},`,
      `  doi     = {${clean(doi)}},`,
      `  url     = {${clean(pub.doi)}}`,
      "}"
    ].join("\n");
  }

  function renderJournals() {
    const host = $("#pub-list");
    if (!host) return;
    const notes = [];
    const rows = PUBLICATIONS.map((pub) => {
      const title = pick(pub.title);
      const typeKey = pub.type && typeof pub.type === "object" ? pub.type.en : pub.type;
      const typeLabel = pick(pub.type);
      let doi = "";
      let ref = "";
      if (pub.doi) {
        const n = notes.length + 1;
        const doiText = String(pub.doi).replace(DOI_PREFIX, "doi:");
        doi = `<a class="pub-doi" href="${esc(pub.doi)}" target="_blank" rel="noopener noreferrer">${icon("quote")}${esc(
          doiText
        )}</a>`;
        ref = `<sup class="fn-ref"><a href="#fn-${n}" id="fnref-${n}">${n}</a></sup>`;
        notes.push({ n, doiText, pub });
      }
      const record = `${title} (${pub.year}). ${pick(pub.venue)}. ${pub.doi || ""}`.trim();
      const missing = pick({ en: "No verified result in this record.", tr: "Bu kayıtta doğrulanmış sonuç yok.", de: "Kein verifiziertes Ergebnis in diesem Eintrag." });
      const label = pick({ en: "Record & citation", tr: "Kayıt ve atıf", de: "Eintrag und Zitation" });
      return `
        <div class="pub-row">
          <span class="pub-year">${esc(pub.year)}</span>
          <div>
            <p class="pub-title">${
              pub.doi
                ? `<a href="${esc(pub.doi)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`
                : esc(title)
            }${ref}</p>
            <p class="reading">${esc(pick(pub.reading))}</p>
            <details><summary>${label}</summary>
            ${pub.finding ? "" : `<p>${missing}</p>`}
            <p class="pub-venue"><span class="type-chip" data-type="${esc(typeKey)}">${esc(typeLabel)}</span><span>${esc(
              pick(pub.venue)
            )}</span></p>
            <button class="bib-btn" type="button" data-copy="${esc(record)}">${pick({ en: "Copy record", tr: "Kaydı kopyala", de: "Eintrag kopieren" })}</button>
            ${pub.doi ? `<a class="bib-btn" href="#fn-${notes.length}">BibTeX ↓</a>` : ""}
            </details>
          </div>
          <div>${doi}</div>
        </div>`;
    }).join("");

    const list = notes.length
      ? `<ol class="fn-list" aria-label="${esc(tr("footnote", "DOI records"))}">${notes
          .map(
            ({ n, doiText, pub }) => `
          <li id="fn-${n}" class="fn-item">
            <a class="fn-doi" href="${esc(pub.doi)}" target="_blank" rel="noopener noreferrer">${esc(doiText)}</a>
            <span class="fn-leader" aria-hidden="true"></span>
            <span class="fn-src">${esc(pick(pub.venue))} · ${esc(pub.year)}</span>
            <button class="bib-btn" type="button" data-copy="${esc(bibtexFor(pub, n))}" data-copy-label="${esc(
              inst("bibtexCopied", "BibTeX copied")
            )}">${esc(inst("bibtex", "BibTeX"))}</button>
            <a class="fn-back" href="#fnref-${n}" aria-label="${esc(tr("backToRef", "Back to reference"))}">↩</a>
          </li>`
          )
          .join("")}</ol>`
      : "";
    host.innerHTML = rows + list;
  }

  function renderToolbox() {
    const host = $("#toolbox");
    if (!host) return;
    const cols = TOOLBOX.length % 3 === 0 ? 3 : 2;
    host.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    host.innerHTML = TOOLBOX.map(
      (group) => `
      <div class="tool-card">
        <p class="tool-label">${esc(pick(group.label))}</p>
        <ul class="tool-items">${(pick(group.items) || []).map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      </div>`
    ).join("");
  }

  /* Restricted work stays conceptual: an id, one sentence, and a status note.
     No repository name, URL, DOI or count is rendered from this block. */
  function renderRestricted() {
    const note = pick(RESTRICTED.note) || "";
    $$("[data-restricted-list]").forEach((host) => {
      if (!RESTRICTED_ITEMS.length) {
        host.closest("section")?.setAttribute("hidden", "");
        return;
      }
      host.innerHTML = RESTRICTED_ITEMS.map(
        (item, i) => `
      <li class="restricted-row reveal" style="--delay:${Math.min(i, 5) * 45}ms">
        <div class="restricted-meta"><span class="restricted-id">${esc(item.id)}</span></div>
        <div class="restricted-body">
          <p class="restricted-title">${esc(pick(item.title))}</p>
          <p class="restricted-line">${esc(pick(item.line))}</p>
        </div>
        <span class="restricted-note">${esc(note)}</span>
      </li>`
      ).join("");
    });
  }

  function renderMetrics() {
    const host = $("#metrics");
    if (!host) return;
    const doiCount = PUBLICATIONS.filter((p) => p.doi).length;
    const years = PUBLICATIONS.map((p) => parseInt(p.year, 10)).filter((n) => Number.isFinite(n));
    const span = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "—";
    const m = STRINGS.metrics || {};
    const rows = [
      {
        value: fmtNumber(PUBLICATIONS.length),
        label: m.publications || "Publications",
        sub: fill(m.publicationsSub || "{n} with DOI", { n: fmtNumber(doiCount) })
      },
      {
        value: fmtNumber(PROJECTS.length),
        label: m.projects || "Projects",
        sub: fill(m.projectsSub || "{n} featured", { n: fmtNumber(Object.keys(window.EDITION).length) })
      },
      {
        value: fmtNumber(FOCUS.length),
        label: m.threads || "Research threads",
        sub: m.threadsSub || "active programmes"
      },
      { value: span, label: m.span || "Output span", sub: m.spanSub || "years on record" }
    ];
    host.innerHTML = rows
      .map(
        (r, i) => `
      <div class="metric reveal" style="--delay:${i * 60}ms">
        <span class="metric-value">${esc(String(r.value))}</span>
        <span class="metric-label">${esc(r.label)}</span>
        <span class="metric-sub">${esc(r.sub)}</span>
      </div>`
      )
      .join("");
  }

  /* ---------- distributions (archive page) ----------
     Both readings are counted from the published arrays every time the page
     loads, so a bar can only show what data.js actually contains. Change a
     publication year and the chart follows; nothing here is typed in. */
  function barChart(items, options) {
    const locale = tr("numberLocale", "en-GB");
    const n = Math.max(items.length, 1);
    const max = Math.max.apply(null, items.map((d) => d.value).concat([1]));
    const num = (t) => Math.round(max * t).toLocaleString(locale);

    /* Two lines maximum: a wrapped field name stays inside its own column
       instead of bleeding into the neighbour in German or Turkish. */
    const wrap = (text, limit) => {
      const lines = [];
      String(text)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => {
          const last = lines[lines.length - 1];
          if (last && (last + " " + word).length <= limit) lines[lines.length - 1] = last + " " + word;
          else lines.push(word);
        });
      return lines.slice(0, 2);
    };

    if (options.horizontal) {
      /* Field names run down the left, so long words (Gesundheits-KI,
         görselleştirme) get a full row instead of a squeezed column. */
      const width = 440;
      const rowH = 26;
      const barH = 11;
      const pad = { l: 104, r: 30, t: 10, b: 36 };
      const plotW = width - pad.l - pad.r;
      const base = pad.t + n * rowH;
      const height = base + pad.b;

      const grid = [0, 0.5, 1]
        .map((t) => {
          const x = pad.l + t * plotW;
          return (
            `<line class="dist-gridline" x1="${x}" x2="${x}" y1="${pad.t}" y2="${base}"/>` +
            `<text class="dist-tick" x="${x}" y="${base + 13}" text-anchor="middle">${num(t)}</text>`
          );
        })
        .join("");

      const rows = items
        .map((d, i) => {
          const w = max ? (d.value / max) * plotW : 0;
          const y = pad.t + i * rowH + (rowH - barH) / 2;
          const lines = wrap(d.label, 16);
          const labels = lines
            .map(
              (line, k) =>
                `<text class="dist-label" x="${pad.l - 8}" y="${(y + barH / 2 + 3 - (lines.length - 1) * 6 + k * 12).toFixed(
                  2
                )}" text-anchor="end">${esc(line)}</text>`
            )
            .join("");
          return (
            `<g class="dist-bar-item" style="--i:${i}"><title>${esc(d.label)}: ${d.value.toLocaleString(
              locale
            )}</title><rect class="dist-bar" x="${pad.l}" y="${y.toFixed(2)}" width="${w.toFixed(
              2
            )}" height="${barH}" rx="1.5"/>` +
            `<text class="dist-value" x="${(pad.l + w + 5).toFixed(2)}" y="${(y + barH / 2 + 3).toFixed(
              2
            )}" text-anchor="start">${d.value.toLocaleString(locale)}</text>${labels}</g>`
          );
        })
        .join("");

      return (
        `<svg class="dist-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(options.alt)}" preserveAspectRatio="xMidYMid meet">` +
        `<title>${esc(options.title)}</title>` +
        `<line class="dist-axis" x1="${pad.l}" x2="${pad.l}" y1="${pad.t}" y2="${base}"/>` +
        `<line class="dist-axis" x1="${pad.l}" x2="${pad.l + plotW}" y1="${base}" y2="${base}"/>` +
        grid +
        rows +
        `<text class="dist-axis-name" x="${pad.l + plotW}" y="${base + 27}" text-anchor="end">${esc(
          options.xName
        )}</text>` +
        `</svg>`
      );
    }

    const width = 440;
    const height = 196;
    const pad = { l: 28, r: 10, t: 16, b: 46 };
    const plotW = width - pad.l - pad.r;
    const base = height - pad.b;
    const step = plotW / n;
    const barW = Math.min(46, step * 0.62);

    const grid = [0, 0.5, 1]
      .map((t) => {
        const y = base - t * (base - pad.t);
        return (
          `<line class="dist-gridline" x1="${pad.l}" x2="${pad.l + plotW}" y1="${y}" y2="${y}"/>` +
          `<text class="dist-tick" x="${pad.l - 6}" y="${y + 3}" text-anchor="end">${num(t)}</text>`
        );
      })
      .join("");

    const bars = items
      .map((d, i) => {
        const h = max ? (d.value / max) * (base - pad.t) : 0;
        const x = pad.l + i * step + (step - barW) / 2;
        const lines = wrap(d.label, 13);
        const labels = lines
          .map(
            (line, k) =>
              `<text class="dist-label" x="${(x + barW / 2).toFixed(2)}" y="${base + 14 + k * 10}" text-anchor="middle">${esc(
                line
              )}</text>`
          )
          .join("");
        return (
          `<g class="dist-bar-item" style="--i:${i}"><title>${esc(d.label)}: ${d.value.toLocaleString(
            locale
          )}</title><rect class="dist-bar" x="${x.toFixed(2)}" y="${(base - h).toFixed(2)}" width="${barW.toFixed(
            2
          )}" height="${h.toFixed(2)}" rx="1.5"/>` +
          `<text class="dist-value" x="${(x + barW / 2).toFixed(2)}" y="${(base - h - 6).toFixed(
            2
          )}" text-anchor="middle">${d.value.toLocaleString(locale)}</text>${labels}</g>`
        );
      })
      .join("");

    return (
      `<svg class="dist-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(options.alt)}" preserveAspectRatio="xMidYMid meet">` +
      `<title>${esc(options.title)}</title>` +
      `<line class="dist-axis" x1="${pad.l}" x2="${pad.l}" y1="${pad.t}" y2="${base}"/>` +
      `<line class="dist-axis" x1="${pad.l}" x2="${pad.l + plotW}" y1="${base}" y2="${base}"/>` +
      grid +
      bars +
      `<text class="dist-axis-name" x="${pad.l + plotW}" y="${base + 38}" text-anchor="end">${esc(
        options.xName
      )}</text>` +
      `</svg>`
    );
  }

  /* The archive pages ship a static shell for this section so its height
     exists at first paint; filling it after load used to shift the filters
     section below by a full screen height (measured CLS 0.63). Only the plots,
     their counted totals and the stamp are written here. */
  function renderDistributions() {
    const section = $("#distributions");
    if (!section) return;
    const slot = (kind, key) => section.querySelector("[data-dist-" + kind + '="' + key + '"]');
    if (!slot("plot", "pub") || !slot("plot", "cat")) return;

    const c = STRINGS.charts || {};
    const years = new Map();
    PUBLICATIONS.forEach((p) => {
      const year = String(p.year == null ? "" : p.year).trim();
      if (year) years.set(year, (years.get(year) || 0) + 1);
    });
    const pubItems = Array.from(years.keys())
      .sort()
      .map((year) => ({ label: year, value: years.get(year) }));

    const cats = new Map();
    PROJECTS.forEach((p) => {
      if (p.category) cats.set(p.category, (cats.get(p.category) || 0) + 1);
    });
    const catItems = Array.from(cats.keys())
      .sort((a, b) => categoryLabel(a).localeCompare(categoryLabel(b), tr("locale", "en-GB")))
      .map((key) => ({ label: categoryLabel(key), value: cats.get(key) }));

    const list = (items) => items.map((d) => `${d.label}: ${d.value}`).join(", ");
    const stamp = `${tr("figLabel", "Fig.")} · ${c.computed || "computed at load"}`;

    const draw = (key, items, total, options) => {
      slot("plot", key).innerHTML = barChart(items, options);
      const n = slot("n", key);
      if (n) n.textContent = `n = ${fmtNumber(total)}`;
      const mark = slot("stamp", key);
      if (mark) mark.textContent = stamp;
    };

    draw("pub", pubItems, PUBLICATIONS.length, {
      title: c.pub || "Publications per year",
      alt: fill(c.pubAlt || "Bar chart, publications per year: {list}.", { list: list(pubItems) }),
      xName: c.year || "year"
    });

    draw("cat", catItems, PROJECTS.length, {
      title: c.cat || "Projects per field",
      alt: fill(c.catAlt || "Bar chart, projects per field: {list}.", { list: list(catItems) }),
      xName: c.count || "projects",
      horizontal: true
    });

    /* The bars fill once, when the section first comes into view, so the
       first frame the reader sees is already the finished chart. */
    const fillBars = () => {
      requestAnimationFrame(() => section.classList.add("is-drawn"));
    };
    if (reduceMotion) {
      section.classList.add("is-drawn");
    } else if (!("IntersectionObserver" in window)) {
      fillBars();
    } else {
      const io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        fillBars();
      }, { threshold: 0.15 });
      io.observe(section);
    }
  }

  /* Scrolls a project card into view and marks it, clearing an active filter
     first so a hidden card can still be reached from the palette. */
  function focusCard(id) {
    const card = document.querySelector('.card[data-id="' + String(id).replace(/"/g, "") + '"]');
    if (!card) return false;
    if (card.hidden) {
      const search = $("#project-search");
      if (search) {
        search.value = "";
        search.dispatchEvent(new Event("input", { bubbles: true }));
      }
      const all = document.querySelector('.chip[data-cat="All"]');
      if (all) all.click();
    }
    card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    card.classList.add("is-flash");
    window.setTimeout(() => card.classList.remove("is-flash"), 2400);
    return true;
  }

  /* One flash, used by the formula-sheet anchors and the palette. The reflow
     between remove and add restarts the animation when the same link is
     followed twice. */
  function flashCard(card) {
    card.classList.remove("is-flash");
    void card.offsetWidth;
    card.classList.add("is-flash");
    window.clearTimeout(card.fmFlash);
    card.fmFlash = window.setTimeout(() => card.classList.remove("is-flash"), 1200);
  }

  /* Formula-sheet commands: stay here when the card is on this page,
     otherwise open the same language's sheet at that anchor. */
  function openFormula(id) {
    const card = document.getElementById(id);
    if (!card || !card.classList.contains("fm-card")) {
      location.href = site("math.html") + "#" + id;
      return;
    }
    if (location.hash !== "#" + id) location.hash = "#" + id;
    card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    flashCard(card);
  }

  /* ---------- theme ----------
     Three themes, cycled light -> dark -> forge. The inline bootstrap in
     each <head> applies the stored value before first paint (no FOUC); it
     accepts the same three values. */
  const THEME_KEY = "mrs-theme";
  const THEMES = ["light", "dark", "forge"];
  const THEME_NEXT = { light: "dark", dark: "forge", forge: "light" };
  const THEME_META = { light: "#f6f4ef", dark: "#07070a", forge: "#0b1f16" };
  const THEME_LABEL = { light: "themeToDark", dark: "themeToForge", forge: "themeToLight" };

  function inst(key, fallback) {
    const pack = window.INSTRUMENT || {};
    const lang = pack[LANG] || pack.en || {};
    return lang[key] != null ? lang[key] : fallback;
  }

  function themeOf(value) {
    return THEMES.indexOf(value) === -1 ? "dark" : value;
  }

  function applyTheme(theme) {
    const next = themeOf(theme);
    document.documentElement.setAttribute("data-theme", next);
    const btn = $(".theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", inst(THEME_LABEL[next], next));
      btn.setAttribute("data-next", THEME_NEXT[next]);
      btn.setAttribute("aria-pressed", String(next !== "dark"));
    }
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (err) {
      /* storage may be unavailable */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_META[next]);
  }

  function initTheme() {
    $(".theme-toggle")?.addEventListener("click", () => {
      applyTheme(THEME_NEXT[themeOf(document.documentElement.getAttribute("data-theme"))]);
    });
    applyTheme(document.documentElement.getAttribute("data-theme"));
  }

  /* ---------- nav ---------- */
  function initNav() {
    const toggle = $(".nav-toggle");
    const links = $("#nav-links");
    const offcanvas = window.matchMedia("(max-width: 860px)");
    let open = false;

    const focusables = () => $$("a[href], button", links).filter((el) => !el.hasAttribute("disabled"));

    /* One writer for class, aria-expanded, inert and aria-hidden, so the panel
       can never be visually closed while still reachable by Tab. inert applies
       only while the panel is off-canvas and closed: at and above the
       breakpoint the same markup is the permanent visible navigation. */
    function sync(next, moveFocus) {
      open = next;
      links.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      const hidden = offcanvas.matches && !open;
      links.toggleAttribute("inert", hidden);
      if (hidden) links.setAttribute("aria-hidden", "true");
      else links.removeAttribute("aria-hidden");
      if (moveFocus) (open ? focusables()[0] || toggle : toggle).focus();
    }

    function setOpen(next) {
      if (next === open) return;
      /* focus leaves the panel before it turns inert, otherwise the active
         element would be stranded inside an unreachable subtree */
      if (!next && links.contains(document.activeElement)) toggle.focus();
      sync(next, next);
    }

    if (toggle && links) {
      sync(false, false);
      toggle.addEventListener("click", () => setOpen(!open));
      links.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
      });

      /* modal semantics while open: Escape closes and restores focus, Tab
         cycles inside the panel instead of walking into the page behind it */
      document.addEventListener("keydown", (event) => {
        if (!open) return;
        if (event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          return;
        }
        if (event.key !== "Tab") return;
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const current = document.activeElement;
        if (!links.contains(current)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && current === first) {
          event.preventDefault();
          last.focus();
        }
      });

      const onBreakpoint = () => sync(false, false);
      if (offcanvas.addEventListener) offcanvas.addEventListener("change", onBreakpoint);
      else offcanvas.addListener(onBreakpoint);
    }

    const header = $(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const page = location.pathname.split("/").pop() || "index.html";
    $$("#nav-links a").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href && href === page) a.setAttribute("aria-current", "page");
    });
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    const items = $$(".reveal:not(.is-visible)");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach((el) => io.observe(el));
  }

  /* ---------- spotlight ---------- */
  function initSpotlight() {
    if (reduceMotion) return;
    document.addEventListener(
      "pointermove",
      (event) => {
        const card = event.target.closest?.(".card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
      },
      { passive: true }
    );
  }

  /* ---------- progress + clock ---------- */
  function initProgress() {
    const bar = $(".progress-bar");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.width = `${(ratio * 100).toFixed(2)}%`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function initClock() {
    const nodes = [$("#clock"), $("#clock-footer")].filter(Boolean);
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
    if (!nodes.length) return;

    const tick = () => {
      let time;
      try {
        time = new Intl.DateTimeFormat(tr("locale", "en-GB"), {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Istanbul"
        }).format(new Date());
      } catch (err) {
        time = new Date().toTimeString().slice(0, 5);
      }
      nodes.forEach((node) => {
        node.textContent = time;
      });
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- toast + copy ---------- */
  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-open"), 2200);
  }

  async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      toast(message || tr("copied", "Copied to clipboard"));
    } catch (err) {
      toast(text);
    }
  }

  function initCopy() {
    document.addEventListener("click", (event) => {
      const btn = event.target.closest?.("[data-copy]");
      if (!btn) return;
      event.preventDefault();
      copyText(
        btn.getAttribute("data-copy"),
        btn.getAttribute("data-copy-label") || tr("copied", "Copied to clipboard")
      );
    });
  }

  /* ---------- project drawer ---------- */
  function initDrawer() {
    const dialog = $("#project-drawer");
    if (!dialog) return;

    const art = $("#drawer-art", dialog);
    const body = $("#drawer-body", dialog);
    let returnFocus = null;

    function open(id, trigger) {
      const project = PROJECTS.find((p) => p.id === id);
      if (!project) return;
      const fig = figureFor(project);
      dialog.setAttribute("data-accent", project.accent || "ember");
      if (art) {
        art.innerHTML = fig.svg;
        art.style.setProperty("--accent", `var(--${project.accent || "ember"})`);
      }
      if (body) {
        body.innerHTML = `
          <p class="plate-cap"><span>${esc(inst("plate", "Plate"))} · ${esc(fig.caption)}</span><span>${esc(
            fig.metric
          )}</span></p>
          <p class="card-meta"><span class="cat">${esc(categoryLabel(project.category))}</span><span>·</span><span>${esc(
            project.lang
          )}</span><span>·</span><span>${esc(project.year)}</span></p>
          <h2>${esc(pick(project.title))}</h2>
          <p>${esc(pick(project.detail || project.blurb))}</p>
          <div class="tag-row">${(pick(project.tags) || [])
            .map((t) => `<span class="tag">${esc(t)}</span>`)
            .join("")}</div>
          <div class="drawer-links">
            ${
              project.repo
                ? `<a class="btn btn--ghost" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon(
                    "github"
                  )}${esc(tr("sourceCode", "Source code"))}</a>`
                : project.repoPrivate
                  ? privateNote("btn btn--ghost btn--note")
                  : ""
            }
            ${
              project.demo
                ? `<a class="btn btn--accent" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">${icon(
                    "external"
                  )}${esc(tr("openLive", "Open live"))}</a>`
                : ""
            }
            ${
              project.cite
                ? `<a class="btn btn--ghost" href="${esc(project.cite)}" target="_blank" rel="noopener noreferrer">${icon(
                    "quote"
                  )}${esc(tr("citation", "Citation"))}</a>`
                : ""
            }
          </div>
          <p class="drawer-note"><a href="${esc(pageHref(project.id))}">${esc(
            tr("permLong", "Permanent page")
          )} ${icon("arrow-ur")}</a><span>${esc(project.id)}</span></p>`;
      }
      returnFocus = trigger || document.activeElement;
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
      const target = dialog.querySelector("[data-drawer-close]");
      if (target) target.focus({ preventScroll: true });
    }

    function close() {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest?.("[data-project-open]");
      if (trigger) {
        event.preventDefault();
        open(trigger.getAttribute("data-project-open"), trigger);
        return;
      }
      if (event.target === dialog) close();
      if (event.target.closest?.("[data-drawer-close]")) close();
    });

    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
      const back = returnFocus;
      returnFocus = null;
      if (back && typeof back.focus === "function" && document.contains(back)) {
        back.focus({ preventScroll: true });
      }
    });

    // Deep link: index.html#project=<id> or ?project=<id>
    const params = new URLSearchParams(location.search);
    const hash = location.hash.startsWith("#project=") ? location.hash.slice(9) : "";
    const initial = params.get("project") || hash;
    if (initial) open(initial);
  }

  /* ---------- command palette ---------- */
  function initPalette() {
    const dialog = $("#palette");
    const input = $("#palette-input");
    const list = $("#palette-list");
    if (!dialog || !input || !list) return;

    const P = STRINGS.palette || {};
    const groupLabel = (key) => P[key] || { sections: "Sections", pages: "Pages", actions: "Actions", projects: "Projects" }[key];
    const projectTotal = fill(P.archiveHint || "{n} projects", { n: fmtNumber(PROJECTS.length) });

    const commands = [
      { group: "sections", label: P.top || "Top", hint: P.topHint || "home", icon: "arrow-up", out: "--section=top", run: () => go("#top") },
      { group: "sections", label: P.focus || "Focus areas", hint: "#focus", icon: "grid", out: "--section=focus", run: () => go("#focus") },
      { group: "sections", label: P.work || "Selected work", hint: "#work", icon: "layout", out: "--section=work", run: () => go("#work") },
      { group: "sections", label: P.papers || "Publications", hint: "#papers", icon: "quote", out: "--section=papers", run: () => go("#papers") },
      { group: "sections", label: P.stack || "Toolbox", hint: "#stack", icon: "grid", out: "--section=stack", run: () => go("#stack") },
      {
        group: "sections",
        label: P.restricted || "Restricted work",
        hint: P.restrictedHint || "#restricted",
        icon: "grid",
        out: "--redacted",
        run: () => go("#restricted")
      },
      { group: "sections", label: P.contact || "Contact", hint: "#contact", icon: "arrow-ur", out: "--section=contact", run: () => go("#contact") },
      {
        group: "pages",
        label: P.archive || "Work archive",
        hint: projectTotal,
        icon: "layout",
        out: "--all --n=" + PROJECTS.length,
        run: () => (location.href = site("work.html"))
      },
      {
        group: "actions",
        label: P.searchArchive || "Search the archive",
        hint: P.searchArchiveHint || "title, tag, blurb",
        icon: "search",
        out: () => "--query=" + (input.value.trim() || "*"),
        run: () => searchArchive(input.value.trim())
      },
      {
        group: "actions",
        label: P.toggleTheme || "Toggle theme",
        hint: P.toggleThemeHint || "light / dark",
        icon: "moon",
        out: () => "--next=" + THEME_NEXT[themeOf(document.documentElement.getAttribute("data-theme"))],
        run: () => $(".theme-toggle")?.click()
      },
      {
        group: "actions",
        label: P.copyEmail || "Copy e-mail",
        hint: SITE.email,
        icon: "copy",
        out: "--field=e-mail",
        run: () => copyText(SITE.email, tr("emailCopied", "E-mail copied"))
      },
      {
        group: "actions",
        label: P.openGithub || "Open GitHub",
        hint: "@" + (SITE.handle || ""),
        icon: "github",
        out: "--host=github",
        run: () => window.open(SITE.links?.github, "_blank", "noopener")
      },
      {
        group: "actions",
        label: P.openOrcid || "Open ORCID",
        hint: SITE.orcid,
        icon: "orcid",
        out: () => "--check=" + orcidCheck(SITE.orcid),
        run: () => window.open(SITE.links?.orcid, "_blank", "noopener")
      }
    ];

    /* The three governing forms, straight to their cards on the sheet. */
    const forms = [
      ["eq-form-base", P.formBase || "Governing form — no potential fields", P.formBaseHint || "reaction–diffusion"],
      ["eq-form-a", P.formA || "Governing form A — source / saturation", P.formAHint || "potential field A"],
      ["eq-form-b", P.formB || "Governing form B — drift / advection", P.formBHint || "gradient drift"]
    ];
    forms.forEach(([id, label, hint]) => {
      commands.push({
        group: "pages",
        label,
        hint: hint + " · " + (P.formulas || "Formula sheet"),
        icon: "quote",
        out: "--eq=" + id,
        run: () => openFormula(id)
      });
    });


    const projectCommands = PROJECTS.map((p) => ({
      group: "projects",
      label: pick(p.title),
      hint: categoryLabel(p.category),
      icon: "layout",
      out: "--card=" + p.id,
      /* Titles, tags, blurbs and the field are all searchable, in the active
         language only, so a Turkish visitor never matches English copy. */
      search: normalize(
        [pick(p.title), pick(p.blurb), categoryLabel(p.category), p.lang, p.year]
          .concat(pick(p.tags) || [])
          .join(" ")
      ),
      run: () => {
        if (!focusCard(p.id)) location.href = site("work.html") + "?focus=" + encodeURIComponent(p.id);
      }
    }));

    const all = commands.concat(projectCommands);
    let filtered = all;
    let active = 0;

    function go(hash) {
      if (hash === "#top") {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      } else {
        location.href = site(`index.html${hash}`);
      }
    }

    function paint() {
      if (!filtered.length) {
        list.innerHTML = `<p class="palette-empty">${esc(tr("noMatch", "Nothing matches that."))}</p>`;
        return;
      }
      let group = "";
      const html = filtered
        .map((item, index) => {
          let head = "";
          if (item.group !== group) {
            group = item.group;
            head = `<p class="palette-group">${esc(groupLabel(group))}</p>`;
          }
          const out = typeof item.out === "function" ? item.out() : item.out;
          const outLine = out
            ? `<span class="palette-out" aria-hidden="true">› ${esc(item.outName || "run")} ${esc(out)}</span>`
            : "";
          return `${head}<button type="button" class="palette-item" role="option" aria-selected="${index === active}" data-index="${index}">${icon(item.icon)}<span class="palette-text"><span>${esc(item.label)}</span>${outLine}</span><small>${esc(item.hint || "")}</small></button>`;
        })
        .join("");
      list.innerHTML = html;
    }

    function filter(query) {
      const q = normalize(query.trim());
      filtered = !q
        ? all
        : all.filter((item) =>
            normalize(`${item.label} ${item.hint} ${item.search || ""} ${item.group}`).includes(q)
          );
      active = 0;
      paint();
    }

    function run(index) {
      const item = filtered[index];
      if (!item) return;
      dialog.close();
      item.run();
    }

    function openPalette() {
      if (dialog.open) return;
      input.value = "";
      filtered = all;
      active = 0;
      paint();
      dialog.showModal();
      input.focus();
    }

    $(".cmdk-btn")?.addEventListener("click", openPalette);

    input.addEventListener("input", () => filter(input.value));

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        active = Math.min(active + 1, filtered.length - 1);
        paint();
        list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        active = Math.max(active - 1, 0);
        paint();
        list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
      } else if (event.key === "Enter") {
        event.preventDefault();
        run(active);
      }
    });

    list.addEventListener("click", (event) => {
      const item = event.target.closest("[data-index]");
      if (item) run(Number(item.getAttribute("data-index")));
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    document.addEventListener("keydown", (event) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") ||
        document.activeElement?.isContentEditable;

      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        openPalette();
        return;
      }
      if (event.key === "/" && !typing && !dialog.open && !document.querySelector("#keys-panel")?.open) {
        event.preventDefault();
        openPalette();
      }
    });

    if (new URLSearchParams(location.search).get("palette") === "1") openPalette();
  }

  /* Fills the archive search when it is on this page, otherwise hands the term
     to the archive over the URL so the result is a real, shareable link. */
  function searchArchive(query) {
    const field = $("#project-search");
    if (field) {
      field.value = query;
      field.dispatchEvent(new Event("input", { bubbles: true }));
      field.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      field.focus({ preventScroll: true });
      return;
    }
    location.href = site("work.html") + (query ? "?q=" + encodeURIComponent(query) : "");
  }

  /* ---------- work page ---------- */
  function initWork() {
    const grid = $("#all-projects");
    if (!grid) return;

    const chips = $("#filter-chips");
    const search = $("#project-search");
    const count = $("#result-count");
    const empty = $("#empty-state");
    const params = new URLSearchParams(location.search);

    let category = params.get("cat") || "All";
    let query = params.get("q") || "";
    if (search) search.value = query;

    const categories = ["All"].concat(
      Array.from(new Set(PROJECTS.map((p) => p.category))).sort((a, b) =>
        categoryLabel(a).localeCompare(categoryLabel(b), tr("locale", "en-GB"))
      )
    );

    if (chips) {
      chips.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="chip" data-cat="${esc(cat)}" aria-pressed="${cat === category}">${esc(
              cat === "All" ? tr("all", "All") : categoryLabel(cat)
            )} · ${fmtNumber(
              cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length
            )}</button>`
        )
        .join("");
    }

    function apply(push) {
      const q = normalize(query.trim());
      let shown = 0;

      $$(".card", grid).forEach((card) => {
        const project = PROJECTS.find((p) => p.id === card.getAttribute("data-id"));
        if (!project) return;
        const inCat = category === "All" || project.category === category;
        const haystack = normalize(
          [
            pick(project.title),
            pick(project.blurb),
            categoryLabel(project.category),
            project.lang,
            project.year,
            (pick(project.tags) || []).join(" ")
          ].join(" ")
        );
        const inQuery = !q || haystack.includes(q);
        const visible = inCat && inQuery;
        card.hidden = !visible;
        if (visible) shown += 1;
      });

      if (count)
        count.textContent = fill(tr("count", "{shown} / {total} projects"), {
          shown: fmtNumber(shown),
          total: fmtNumber(PROJECTS.length)
        });
      if (empty) empty.hidden = shown !== 0;
      if (chips) {
        $$(".chip", chips).forEach((chip) =>
          chip.setAttribute("aria-pressed", String(chip.getAttribute("data-cat") === category))
        );
      }

      if (push !== false) {
        const next = new URLSearchParams();
        if (category !== "All") next.set("cat", category);
        if (query.trim()) next.set("q", query.trim());
        const qs = next.toString();
        history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}`);
      }
    }

    chips?.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-cat]");
      if (!chip) return;
      category = chip.getAttribute("data-cat");
      apply();
    });

    search?.addEventListener("input", () => {
      query = search.value;
      apply();
    });

    apply(false);

    const focus = params.get("focus");
    if (focus && !focusCard(focus)) apply(false);
  }

  /* ---------- keyboard help ----------
     Built in JS rather than in each of the 54 documents; it only ever lists
     bindings that are actually attached below, so the sheet cannot lie. */
  function initKeys() {
    const K = STRINGS.keys || {};
    if (document.querySelector("#keys-panel")) return;

    const rows = [
      [navigator.platform?.toLowerCase().includes("mac") ? "⌘ K" : "Ctrl K", K.palette, K.paletteHint],
      ["/", K.search, K.searchHint],
      ["?", K.help, K.helpHint],
      ["t", K.theme, K.themeHint],
      ["g h", K.home, K.homeHint]
    ];

    const panel = document.createElement("dialog");
    panel.id = "keys-panel";
    panel.className = "keys-panel";
    panel.setAttribute("aria-labelledby", "keys-title");
    panel.innerHTML = `
      <div class="keys-inner">
        <header class="keys-head">
          <h2 id="keys-title">${esc(K.title || "Keyboard")}</h2>
          <button type="button" class="keys-close" aria-label="${esc(K.close || "Close")}">${icon("close")}</button>
        </header>
        <p class="keys-lead">${esc(K.lead || "")}</p>
        <dl class="keys-list">${rows
          .filter((row) => row[1])
          .map(
            (row) =>
              `<div class="keys-row"><dt><kbd>${esc(row[0])}</kbd></dt><dd>${esc(row[1])}<span>${esc(
                row[2] || ""
              )}</span></dd></div>`
          )
          .join("")}</dl>
      </div>`;
    document.body.appendChild(panel);

    panel.addEventListener("click", (event) => {
      if (event.target === panel || event.target.closest(".keys-close")) panel.close();
    });

    let gPressed = 0;
    document.addEventListener("keydown", (event) => {
      const typing =
        /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") ||
        document.activeElement?.isContentEditable;
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "?" || (event.key === "&" && event.shiftKey)) {
        event.preventDefault();
        panel.open ? panel.close() : panel.showModal();
        return;
      }
      if (event.key === "Escape" && panel.open) {
        panel.close();
        return;
      }
      if (panel.open || document.querySelector("#palette")?.open) return;

      if (event.key === "t" || event.key === "T") {
        event.preventDefault();
        applyTheme(
          THEME_NEXT[themeOf(document.documentElement.getAttribute("data-theme"))]
        );
        return;
      }
      if (event.key === "g" || event.key === "G") {
        gPressed = Date.now();
        return;
      }
      if ((event.key === "h" || event.key === "H") && Date.now() - gPressed < 1200) {
        event.preventDefault();
        location.href = site("index.html");
      }
    });
  }

  /* ---------- language suggestion ----------
     One quiet line when the browser asks for a language this page is not in.
     It proposes, it never redirects, and saying no is remembered. */
  function initLangHint() {
    /* The target language is named in the reader's own language ("Almanca",
       not "Deutsch"); the endonym is only a fallback. */
    const names = STRINGS.langExonyms || STRINGS.langNames || {};
    const wanted = (navigator.languages || [navigator.language || ""])
      .map((tag) => String(tag).slice(0, 2).toLowerCase())
      .find((code) => names[code] && code !== LANG);
    if (!wanted) return;

    try {
      if (localStorage.getItem("mrs-lang-hint") === "off") return;
    } catch (error) {
      /* storage blocked: show it, the visitor can still dismiss this once */
    }

    const link = document.querySelector(`[data-lang-switch="${wanted}"]`);
    const main = document.querySelector("main");
    if (!link || !main) return;

    const bar = document.createElement("div");
    bar.className = "lang-hint";
    bar.innerHTML = `
      <p><a href="${esc(link.getAttribute("href"))}" hreflang="${esc(wanted)}" lang="${esc(
        wanted
      )}">${esc(fill(STRINGS.langHint || "This page is also available in {lang}.", { lang: names[wanted] }))}</a></p>
      <button type="button" class="lang-hint-close" aria-label="${esc(
        STRINGS.keys?.close || "Close"
      )}">${icon("close")}</button>`;
    /* Out of flow, so the page below never moves: a bar that pushed <main>
       down after first paint would register as a layout shift. */
    document.body.appendChild(bar);

    bar.querySelector(".lang-hint-close").addEventListener("click", () => {
      bar.remove();
      try {
        localStorage.setItem("mrs-lang-hint", "off");
      } catch (error) {
        /* nothing to remember, the bar is already gone */
      }
    });
  }

  /* ---------- language preference ---------- */
  function initLang() {
    try {
      localStorage.setItem(LANG_KEY, LANG);
    } catch (error) {
      /* storage unavailable: the static lang attribute still drives rendering */
    }
    document.querySelectorAll("[data-lang-switch]").forEach((link) => {
      const code = link.getAttribute("data-lang-switch");
      if (code === LANG) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
      link.setAttribute("hreflang", code);
    });
  }

  /* ---------- boot ---------- */
  /* The instrument layer (round 3) runs after this file and shares these. */
  window.MRS = {
    lang: LANG,
    strings: STRINGS,
    inst,
    pick,
    fill,
    esc,
    site,
    seedFrom,
    random,
    fmtNumber,
    icon,
    orcidCheck
  };

  /* Fills the static plate host on a project page with the same seeded drawing
     the archive card uses for that id, so both views stay the same signature. */
  function renderPlates() {
    $$("[data-plate]").forEach((host) => {
      if ($(".fig-svg", host)) return;
      const id = host.getAttribute("data-plate");
      host.style.viewTransitionName = `plate-${id}`;
      const index = PROJECTS.findIndex((p) => p.id === id);
      if (index === -1) return;
      const project = PROJECTS[index];
      const fig = figureFor(project);
      host.innerHTML = `
        <div class="card-art" aria-hidden="true">
          ${fig.svg}
          <span class="card-fig-no">${esc(tr("figLabel", "Fig."))} ${String(index + 1).padStart(2, "0")}</span>
          <span class="card-lang">${esc(project.lang || categoryLabel(project.category))}</span>
        </div>
        <figcaption class="card-fig-cap">
          <span class="cap-text">${esc(fig.caption)}</span>
          <span class="cap-metric">${esc(fig.metric)}</span>
        </figcaption>
        <span class="plate-mark" aria-hidden="true"></span>`;
    });
  }

  /* ---------- formula sheet (math.html) ----------
     Three behaviours, all progressive. Equations are pre-rendered HTML, so
     with JS off the page is complete: the rail is a plain link list and the
     copy buttons are inert. */
  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      /* insecure context or a denied permission: fall back below */
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  function initFormulaSheet() {
    const cards = Array.prototype.slice.call(document.querySelectorAll(".fm-card"));
    if (!cards.length) return;

    const live = $("#fm-live");
    const announce = (message) => {
      if (!live) return;
      live.textContent = "";
      window.setTimeout(() => {
        live.textContent = message;
      }, 30);
    };

    document.addEventListener("click", (event) => {
      const btn = event.target.closest?.(".fm-copy");
      if (!btn) return;
      event.preventDefault();
      const label = btn.querySelector(".fm-copy-label");
      const base = btn.getAttribute("data-label") || "";
      const done = btn.getAttribute("data-label-done") || "Copied";
      const fail = btn.getAttribute("data-label-fail") || "Copy failed";
      window.clearTimeout(Number(btn.dataset.timer));
      btn.dataset.timer = String(
        window.setTimeout(() => {
          btn.classList.remove("is-done");
          if (label) label.textContent = base;
        }, 1600)
      );
      writeClipboard(btn.getAttribute("data-tex") || "").then(
        (ok) => {
          btn.classList.toggle("is-done", ok);
          if (label) label.textContent = ok ? done : fail;
          announce(ok ? done : fail);
        },
        () => {
          if (label) label.textContent = fail;
          announce(fail);
        }
      );
    });

    /* Rail: the entry for the card nearest the middle of the viewport is the
       current one. aria-current is the only channel, so nothing moves. */
    const rail = $(".fm-rail");
    const links = rail ? Array.prototype.slice.call(rail.querySelectorAll('a[href^="#"]')) : [];
    if (links.length && "IntersectionObserver" in window) {
      const seen = new Map();
      const sync = () => {
        let active = null;
        let best = Infinity;
        seen.forEach((top, id) => {
          const distance = Math.abs(top);
          if (distance < best) {
            best = distance;
            active = id;
          }
        });
        if (!active) return;
        links.forEach((link) => {
          if (link.getAttribute("href") === "#" + active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      };
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) seen.set(entry.target.id, entry.boundingClientRect.top);
            else seen.delete(entry.target.id);
          });
          sync();
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      cards.forEach((card) => io.observe(card));
    }

    const fromHash = () => {
      const id = decodeURIComponent(location.hash.replace(/^#/, ""));
      const card = id ? document.getElementById(id) : null;
      if (card && card.classList.contains("fm-card")) flashCard(card);
    };
    window.addEventListener("hashchange", fromHash);
    if (location.hash) fromHash();
  }

  function boot() {
    renderPlates();
    renderFocus();
    renderFeatured();
    renderResearch();
    renderJournals();
    renderToolbox();
    renderRestricted();
    renderMetrics();
    renderDistributions();
    renderAll();
    initLang();
    initTheme();
    initNav();
    initProgress();
    initClock();
    initCopy();
    initDrawer();
    initPalette();
    initWork();
    initKeys();
    initLangHint();
    initSpotlight();
    initReveal();
    initFormulaSheet();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
