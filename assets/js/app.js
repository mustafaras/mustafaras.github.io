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
    const fig = (FIGS[kind] || FIGS.loglog)(rnd);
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
  function projectCard(project, index) {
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

    return `
      <article class="card" data-accent="${esc(project.accent || "ember")}" data-id="${esc(project.id)}" style="--delay:${Math.min(index * 55, 330)}ms">
        <figure class="card-figure">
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
          <p class="card-blurb">${esc(pick(project.blurb))}</p>
          <div class="tag-row">${tags}</div>
          <div class="card-links">
            <a href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon("github")}${esc(
              tr("source", "Source")
            )}</a>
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
    const items = PROJECTS.filter((p) => p.featured).slice(0, 6);
    host.innerHTML = items.map((p, i) => projectCard(p, i)).join("");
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
            <a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${icon("external")}${esc(
              pick(item.linkLabel) || tr("read", "Read")
            )}</a>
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
      return `
        <div class="pub-row">
          <span class="pub-year">${esc(pub.year)}</span>
          <div>
            <p class="pub-title">${
              pub.doi
                ? `<a href="${esc(pub.doi)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`
                : esc(title)
            }${ref}</p>
            <p class="pub-venue"><span class="type-chip" data-type="${esc(typeKey)}">${esc(typeLabel)}</span><span>${esc(
              pick(pub.venue)
            )}</span></p>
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
      <li class="restricted-row reveal" style="--delay:${i * 45}ms">
        <span class="restricted-id">${esc(item.id)}</span>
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
        sub: fill(m.projectsSub || "{n} featured", { n: fmtNumber(PROJECTS.filter((p) => p.featured).length) })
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

  /* ---------- theme ----------
     Three themes, cycled light -> dark -> blueprint. The inline bootstrap in
     each <head> applies the stored value before first paint (no FOUC); it
     accepts the same three values. */
  const THEME_KEY = "mrs-theme";
  const THEMES = ["light", "dark", "blueprint"];
  const THEME_NEXT = { light: "dark", dark: "blueprint", blueprint: "light" };
  const THEME_META = { light: "#f6f4ef", dark: "#07070a", blueprint: "#061523" };
  const THEME_LABEL = { light: "themeToDark", dark: "themeToBlueprint", blueprint: "themeToLight" };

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
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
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

    function open(id) {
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
            <a class="btn btn--ghost" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon(
              "github"
            )}${esc(tr("sourceCode", "Source code"))}</a>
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
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    }

    function close() {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest?.("[data-project-open]");
      if (trigger) {
        event.preventDefault();
        open(trigger.getAttribute("data-project-open"));
        return;
      }
      if (event.target === dialog) close();
      if (event.target.closest?.("[data-drawer-close]")) close();
    });

    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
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

    const projectCommands = PROJECTS.map((p) => ({
      group: "projects",
      label: pick(p.title),
      hint: categoryLabel(p.category),
      icon: "layout",
      out: "--filter=" + p.category,
      run: () => {
        const trigger = document.querySelector(`[data-project-open="${p.id}"]`);
        if (trigger && $("#project-drawer")) trigger.click();
        else location.href = site(`work.html?project=${encodeURIComponent(p.id)}`);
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
        : all.filter((item) => normalize(`${item.label} ${item.hint} ${item.group}`).includes(q));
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
      if (event.key === "/" && !typing && !dialog.open) {
        event.preventDefault();
        openPalette();
      }
    });

    if (new URLSearchParams(location.search).get("palette") === "1") openPalette();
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
      if ($(".card-art", host)) return;
      const id = host.getAttribute("data-plate");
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

  function boot() {
    renderPlates();
    renderFocus();
    renderFeatured();
    renderResearch();
    renderJournals();
    renderToolbox();
    renderRestricted();
    renderMetrics();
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
    initSpotlight();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
