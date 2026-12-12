#!/usr/bin/env node
/* Builds the trilingual formula sheet.
 *
 * Inputs   tools/formulas.js (build-time data) and tools/vendor/katex.min.js
 *          (KaTeX 0.16.9, used only here, never loaded by a page).
 * Outputs  math.html, tr/math.html, de/math.html
 *          assets/js/methods-prerender.js (the homepage notation strip)
 *
 * Every equation is copied verbatim from tools/formulas.js and rendered once,
 * here, into static HTML + MathML. Nothing is rendered at runtime, so the page
 * is correct with JavaScript disabled.
 *
 *   node tools/build_math.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const katex = require("./vendor/katex.min.js");
const F = require("./formulas.js");

const ROOT = path.resolve(__dirname, "..");
const KATEX_DIR = path.join(ROOT, "assets", "vendor", "katex");
const ORIGIN = F.ORIGIN;
const FILE = "math.html";

/* ---------------------------------------------------------------- helpers */

const esc = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function render(tex, display) {
  const html = katex.renderToString(tex, {
    displayMode: !!display,
    output: "htmlAndMathml",
    throwOnError: true,
    trust: false,
    strict: "error"
  });
  if (html.indexOf("katex-error") !== -1) {
    throw new Error("katex-error in " + JSON.stringify(tex.slice(0, 60)));
  }
  return html;
}

/* The chrome is one header, one footer and one dialog set for every page, so
   the icon sprite is lifted from the hand-written pages instead of copied. */
function sprite() {
  const source = fs.readFileSync(path.join(ROOT, "work.html"), "utf8");
  const start = source.indexOf('<svg width="0" height="0"');
  const end = source.indexOf("</svg>", start);
  if (start === -1 || end === -1) throw new Error("icon sprite not found in work.html");
  return source.slice(start, end + "</svg>".length);
}

const urlFor = (lang, file) => ORIGIN + "/" + (lang === "en" ? "" : lang + "/") + file;
const relFor = (dir, lang, file) => dir + (lang === "en" ? "" : lang + "/") + file;

/* ------------------------------------------------------------------- head */

function head(lang, dir, meta) {
  const canonical = urlFor(lang, FILE);
  const ogImage = ORIGIN + "/assets/img/og-" + lang + ".png";
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": ORIGIN + "/#person",
        name: "Mustafa Raşit Şahin",
        url: ORIGIN + "/",
        email: "mustafarasit@gmail.com",
        jobTitle: "Urban morphologist and computational researcher",
        identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: "0009-0001-4809-3950" },
        sameAs: [
          "https://github.com/mustafaras",
          "https://www.linkedin.com/in/mustafarasit/",
          "https://orcid.org/0009-0001-4809-3950"
        ],
        knowsAbout: ["Urban morphology", "Spatial complexity", "Agentic AI", "Scientific visualisation"]
      },
      {
        "@type": "CollectionPage",
        "@id": canonical + "#page",
        url: canonical,
        name: meta.title,
        description: meta.description,
        inLanguage: lang,
        isPartOf: { "@id": ORIGIN + "/#website" },
        about: { "@id": ORIGIN + "/#person" },
        mainEntity: { "@id": ORIGIN + "/#person" }
      },
      {
        "@type": "WebSite",
        "@id": ORIGIN + "/#website",
        url: ORIGIN + "/",
        name: "Mustafa Raşit Şahin",
        inLanguage: ["en", "tr", "de"],
        publisher: { "@id": ORIGIN + "/#person" }
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="${lang}" data-theme="dark"${dir ? ` data-root="${dir}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="author" content="Mustafa Raşit Şahin">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${urlFor("en", FILE)}">
<link rel="alternate" hreflang="tr" href="${urlFor("tr", FILE)}">
<link rel="alternate" hreflang="de" href="${urlFor("de", FILE)}">
<link rel="alternate" hreflang="x-default" href="${urlFor("en", FILE)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(meta.ogTitle)}">
<meta property="og:description" content="${esc(meta.ogDescription)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(meta.ogAlt)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="twitter:image:alt" content="${esc(meta.ogAlt)}">
<meta name="theme-color" content="#07070a">
<link rel="manifest" href="/site.webmanifest">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23ff6b35'/%3E%3Ctext x='16' y='23' font-family='Georgia,serif' font-size='19' fill='%230a0a0f' text-anchor='middle'%3Em%3C/text%3E%3C/svg%3E">
<link rel="preload" href="${dir}assets/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${dir}assets/fonts/instrument-serif-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${dir}assets/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${dir}assets/vendor/katex/katex.min.css">
<link rel="stylesheet" href="${dir}assets/css/main.css">
<script>
  (function () {
    /* theme-color belongs to first paint, not to app.js boot: a #07070a bar
       over a cream page is the first thing a phone renders. */
    var root = document.documentElement;
    root.classList.add("js");
    var meta = document.querySelector('meta[name="theme-color"]');
    var BG = { light: "#f6f4ef", dark: "#07070a", forge: "#0a3b29" };
    try {
      var saved = localStorage.getItem("mrs-theme");
      if (saved && /^(light|dark|forge)$/.test(saved)) {
        root.setAttribute("data-theme", saved);
        if (meta) meta.setAttribute("content", BG[saved]);
      }
    } catch (e) {}
  })();
</script>
<script type="application/ld+json">
${JSON.stringify(jsonld, null, 1)}
</script>
</head>
<body>
`;
}

/* ----------------------------------------------------------------- header */

function header(lang, dir, meta, chrome) {
  const nav = [
    ["index.html#focus", chrome.nav[0]],
    ["index.html#work", chrome.nav[1]],
    ["index.html#papers", chrome.nav[2]],
    ["index.html#stack", chrome.nav[3]],
    ["work.html", chrome.nav[4]],
    [FILE, chrome.nav[5]],
    ["index.html#contact", chrome.nav[6]]
  ];
  const navItems = nav
    .map(([href, label]) =>
      href === FILE
        ? `      <a href="${href}" aria-current="page">${esc(label)}</a>`
        : `      <a href="${href}">${esc(label)}</a>`
    )
    .join("\n");

  const switchItem = (target) => {
    const active = target === lang;
    return `        <a class="lang-opt" href="${relFor(dir, target, FILE)}" hreflang="${target}" lang="${target}" data-lang-switch="${target}"${
      active ? ' aria-current="true"' : ""
    }>${target.toUpperCase()}</a>`;
  };

  return `<a class="skip-link" href="#main">${esc(chrome.skip)}</a>
<div class="progress" aria-hidden="true"><div class="progress-bar"></div></div>

${sprite()}

<header class="site-header">
  <div class="container nav">
    <a class="brand" href="index.html" aria-label="${esc(chrome.home)}">
      <span class="brand-mark" aria-hidden="true">m</span>
      <span class="brand-name">Mustafa Raşit<span class="brand-dot">.</span></span>
    </a>

    <nav class="nav-links" id="nav-links" aria-label="${esc(chrome.navLabel)}">
${navItems}
    </nav>

    <div class="nav-actions">
      <div class="lang-switch" role="group" aria-label="${esc(chrome.langLabel)}">
${F.LANGS.map(switchItem).join("\n")}
      </div>
      <button class="cmdk-btn" type="button" aria-label="${esc(chrome.searchAria)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
        <span>${esc(chrome.search)}</span>
        <kbd>⌘K</kbd>
      </button>
      <button class="icon-btn theme-toggle" type="button" aria-label="${esc(chrome.themeToLight)}" aria-pressed="false">
        <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-moon"></use></svg>
        <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-sun"></use></svg>
      </button>
      <a class="icon-btn" href="https://github.com/mustafaras" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-github"></use></svg>
      </a>
      <button class="icon-btn nav-toggle" type="button" aria-label="${esc(chrome.menu)}" aria-expanded="false" aria-controls="nav-links">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-menu"></use></svg>
      </button>
    </div>
  </div>
</header>
`;
}

/* ------------------------------------------------------------------- main */

function numbering() {
  const numbers = {};
  F.EQUATIONS.forEach((eq, i) => {
    numbers[eq.id] = "EQ-" + String(i + 1).padStart(2, "0");
  });
  return numbers;
}

const NUMBERS = numbering();

function provenance(eq, meta) {
  const repo = F.REPOS[eq.source.repo];
  const href = repo.url + "/blob/main/" + eq.source.path;
  const file = `<span class="fm-prov-repo">${esc(repo.label)}</span><span class="fm-prov-sep">/</span><span class="fm-prov-path">${esc(
    eq.source.path
  )}</span><span class="fm-prov-sep">·</span><code class="fm-prov-label">${esc(eq.source.label)}</code>`;
  /* A private repository answers 404 to every anonymous reader, so the file is
     named without being linked and the tag carries the reason. */
  if (repo.access !== "public") {
    return `<p class="fm-prov">
        <span class="fm-prov-link fm-prov-link--closed">${file}</span> <span class="fm-prov-tag">${esc(meta.privateTag)}</span>
      </p>`;
  }
  return `<p class="fm-prov">
        <svg class="fm-prov-glyph" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-external"></use></svg>
        <a class="fm-prov-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${file}</a>
      </p>`;
}

function card(eq, lang, meta) {
  const num = NUMBERS[eq.id];
  return `      <article class="fm-card" id="${eq.id}" tabindex="-1">
        <div class="fm-card-head">
          <span class="fm-num">${num}</span>
          <span class="fm-chip">${esc(eq.chip[lang])}</span>
          <button class="fm-copy" type="button" data-tex="${esc(eq.tex)}" data-num="${num}" data-label="${esc(
    meta.copy
  )}" data-label-done="${esc(meta.copied)}" data-label-fail="${esc(meta.copyFailed)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-copy"></use></svg>
            <span class="fm-copy-label">${esc(meta.copy)}</span>
          </button>
        </div>
        <h3 class="fm-title">${esc(eq.title[lang])}</h3>
        <div class="fm-eqbox">${render(eq.tex, true)}</div>
        <p class="fm-note">${esc(eq.note[lang])}</p>
        ${provenance(eq, meta)}
      </article>`;
}

function group(group, lang, meta) {
  const entries = F.EQUATIONS.filter((eq) => eq.group === group.key);
  const cards = entries.map((eq) => card(eq, lang, meta)).join("\n");
  const legend = group.legend
    .map(
      (symbol) =>
        `        <div class="fm-legend-item"><dt>${render(symbol.tex, false)}</dt><dd>${esc(symbol.def[lang])}</dd></div>`
    )
    .join("\n");
  const access = group.caveat.access
    ? `\n        <p class="fm-caveat-access">${esc(group.caveat.access[lang])}</p>`
    : "";

  return `      <section class="fm-group" id="${group.id}" aria-labelledby="${group.id}-title">
        <header class="fm-group-head">
          <p class="fm-ordinal" aria-hidden="true">${group.ordinal}</p>
          <div class="fm-group-title">
            <h2 class="display" id="${group.id}-title">${esc(group.title[lang])}</h2>
            <p class="fm-scope">${esc(group.scope[lang])}</p>
          </div>
        </header>

        <aside class="fm-caveat" aria-label="${esc(group.caveat.head[lang])}">
          <p class="fm-caveat-head">${esc(group.caveat.head[lang])}</p>
          <p class="fm-caveat-body">${group.caveat.body[lang]}</p>
          <p class="fm-caveat-cite">— <span class="fm-mono">${esc(group.caveat.cite)}</span></p>${access}
        </aside>

        <div class="fm-cards">
${cards}
        </div>

        <div class="fm-legend">
          <p class="fm-legend-head"><span>${esc(meta.legendHead)}</span><span class="fm-mono">${entries.length} of ${F.EQUATIONS.length}</span></p>
          <dl class="fm-legend-grid">
${legend}
          </dl>
        </div>
      </section>`;
}

function rail(lang, meta) {
  const items = F.EQUATIONS.map(
    (eq) =>
      `            <li><a href="#${eq.id}" data-rail="${eq.id}"><span class="fm-rail-n">${NUMBERS[eq.id].slice(
        3
      )}</span><span class="fm-rail-t">${esc(eq.title[lang])}</span></a></li>`
  ).join("\n");
  return `        <nav class="fm-rail" id="fm-rail" aria-label="${esc(meta.railLabel)}">
          <p class="fm-rail-head"><span>${esc(meta.railHead)}</span><span class="fm-mono">${F.EQUATIONS.length}</span></p>
          <ol class="fm-rail-list">
${items}
          </ol>
        </nav>`;
}

function main(lang, meta) {
  const stats = meta.stats
    .map(
      (stat) =>
        `          <li class="fm-stat"><span class="fm-stat-n">${esc(stat.value)}</span><span class="fm-stat-l">${esc(
          stat.label
        )}</span></li>`
    )
    .join("\n");
  const groups = F.GROUPS.map((group_) => group(group_, lang, meta)).join("\n\n");

  return `<main id="main">
  <section class="page-head">
    <div class="container">
      <p class="section-index">${esc(meta.index)}</p>
      <h1 class="display">${meta.h1}</h1>
      <p class="lead">${esc(meta.lead)}</p>
      <ul class="fm-stats">
${stats}
      </ul>
    </div>
  </section>

  <p class="fm-live" id="fm-live" role="status" aria-live="polite"></p>

  <section class="section--tight">
    <div class="container">
      <div class="fm-layout">
${rail(lang, meta)}
        <div class="fm-main">
${groups}
        </div>
      </div>
    </div>
  </section>
</main>
`;
}

/* ----------------------------------------------------------------- footer */

function tail(lang, dir, chrome) {
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <p>© <span id="year">2026</span> Mustafa Raşit Şahin</p>
    <p class="footer-clock">Ankara <span id="clock-footer">--:--</span></p>
    <a class="to-top" href="#main">
      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow-up"></use></svg>
      ${esc(chrome.footerTop)}
    </a>
    <div class="footer-social">
      <a class="social-link" href="https://github.com/mustafaras" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-github"></use></svg>
      </a>
      <a class="social-link" href="https://www.linkedin.com/in/mustafarasit/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-linkedin"></use></svg>
      </a>
      <a class="social-link social-link--orcid" href="https://orcid.org/0009-0001-4809-3950" target="_blank" rel="noopener noreferrer" aria-label="ORCID">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-orcid"></use></svg>
      </a>
    </div>
  </div>
</footer>

<dialog class="palette" id="palette" aria-label="${esc(chrome.paletteLabel)}">
  <div class="palette-input">
    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
    <input id="palette-input" type="text" placeholder="${esc(chrome.palettePlaceholder)}" autocomplete="off" spellcheck="false" aria-label="${esc(
    chrome.paletteAria
  )}">
    <kbd>ESC</kbd>
  </div>
  <div class="palette-list" id="palette-list" role="listbox" aria-label="Results"></div>
</dialog>

<dialog class="drawer" id="project-drawer" aria-label="${esc(chrome.drawerLabel)}">
  <div class="drawer-inner">
    <div class="drawer-head">
      <span class="kicker">${esc(chrome.drawerKicker)}</span>
      <button class="drawer-close" type="button" data-drawer-close aria-label="${esc(chrome.drawerClose)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>
      </button>
    </div>
    <div class="drawer-art" id="drawer-art" aria-hidden="true"></div>
    <div class="drawer-body" id="drawer-body"></div>
  </div>
</dialog>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script src="${dir}assets/js/data.js" defer></script>
<script src="${dir}assets/js/app.js" defer></script>
<script src="${dir}assets/js/instrument.js" defer></script>
</body>
</html>
`;
}

/* ------------------------------------------------- notation strip payload */

function methodsPayload() {
  const rows = F.STRIP.map((entry) => {
    const eq = F.EQUATIONS.filter((item) => item.id === entry.id)[0];
    if (!eq) throw new Error("strip entry " + entry.id + " has no equation");
    return {
      id: eq.id,
      num: NUMBERS[eq.id],
      tag: entry.tag,
      name: eq.title,
      note: eq.note,
      /* file and label the string actually comes from, shown on the row */
      prov: path.basename(eq.source.path) + " \u00b7 " + eq.source.label,
      html: render(eq.tex, false)
    };
  });
  /* The strip is one line per entry, so it is set in inline mode; the display
     setting belongs to the formula sheet cards. */
  return (
    "/* Generated by tools/build_math.js from tools/formulas.js — do not edit.\n" +
    "   KaTeX 0.16.9 output, rendered at build time. No runtime KaTeX is loaded. */\n" +
    "window.METHODS = " +
    JSON.stringify(rows, null, 1) +
    ";\n"
  );
}

/* -------------------------------------------------------------- assertions */

function checkFonts() {
  const css = fs.readFileSync(path.join(KATEX_DIR, "katex.min.css"), "utf8");
  const declared = (css.match(/url\(fonts\/[^)]+\)/g) || []).map((hit) => hit.slice(4, -1).replace(/^fonts\//, ""));
  const shipped = fs.readdirSync(path.join(KATEX_DIR, "fonts")).filter((name) => /\.woff2$/.test(name));
  const missing = declared.filter((name) => shipped.indexOf(name) === -1);
  const unused = shipped.filter((name) => declared.indexOf(name) === -1);
  if (missing.length) throw new Error("katex.min.css references missing fonts: " + missing.join(", "));
  if (unused.length) throw new Error("assets/vendor/katex/fonts ships unreferenced fonts: " + unused.join(", "));
  return { declared, shipped };
}

function htmlFiles(dir, out) {
  out = out || [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    if (entry.name === ".git" || entry.name === "node_modules") return;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) htmlFiles(full, out);
    else if (/\.html$/i.test(entry.name)) out.push(full);
  });
  return out;
}

/* Every page that can print KaTeX has to ship the stylesheet that hides its
   MathML twin: .katex-mathml is hidden by katex.min.css alone, so without it
   both layers render and the page shows the equation twice. Audited over the
   whole tree, generated sheets included, because the pages are hand-written. */
function checkKatexCss() {
  const files = htmlFiles(ROOT);
  const offenders = files.filter((file) => {
    const html = fs.readFileSync(file, "utf8");
    const printsMath = /methods-prerender\.js/.test(html) || /class="katex"/.test(html);
    return printsMath && !/vendor\/katex\/katex\.min\.css/.test(html);
  });
  if (offenders.length) {
    const err = new Error(
      "katex.min.css is missing from " +
        offenders.length +
        " page(s) that print KaTeX:\n" +
        offenders.map((file) => "  " + path.relative(ROOT, file)).join("\n") +
        '\nAdd <link rel="stylesheet" href="…assets/vendor/katex/katex.min.css"> before main.css.'
    );
    err.offenders = offenders.map((file) => path.relative(ROOT, file));
    throw err;
  }
  return files.length;
}

/* -------------------------------------------------------------------- main */

function build() {
  const written = [];
  F.LANGS.forEach((lang) => {
    const meta = F.PAGE[lang];
    const chrome = F.CHROME[lang];
    const html = head(lang, meta.dir, meta) + header(lang, meta.dir, meta, chrome) + main(lang, meta) + tail(lang, meta.dir, chrome);
    const outDir = lang === "en" ? ROOT : path.join(ROOT, lang);
    const file = path.join(outDir, FILE);
    fs.writeFileSync(file, html, "utf8");
    written.push({ file: path.relative(ROOT, file), bytes: Buffer.byteLength(html) });
  });

  const js = methodsPayload();
  const jsFile = path.join(ROOT, "assets", "js", "methods-prerender.js");
  fs.writeFileSync(jsFile, js, "utf8");
  written.push({ file: path.relative(ROOT, jsFile), bytes: Buffer.byteLength(js) });

  const fonts = checkFonts();
  const audited = checkKatexCss();
  return { written, fonts, audited };
}

if (require.main === module) {
  let result;
  try {
    result = build();
  } catch (err) {
    console.error("build failed: " + err.message);
    process.exit(1);
  }
  const { written, fonts, audited } = result;
  written.forEach((item) => console.log("  wrote " + item.file + "  " + item.bytes + " B"));
  console.log("  katex fonts: " + fonts.shipped.length + " woff2, all referenced by katex.min.css");
  console.log("  katex css: linked from every page that prints KaTeX (" + audited + " html audited)");
  console.log("  " + F.EQUATIONS.length + " equations, " + F.LANGS.length + " languages");
}

module.exports = { build, render, NUMBERS };
