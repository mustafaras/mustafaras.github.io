#!/usr/bin/env node
/* Generates the static project pages: /p/<id>/ and its tr/ and de/ twins.
   Zero dependencies; every string comes from assets/js/data.js, so a project
   page can never claim more than the archive card it belongs to. Run from the
   repository root:  node tools/build_pages.js  (also refreshes sitemap.xml). */
const fs = require("fs");
const path = require("path");
const { load } = require("./dump_data.js");
const { shardFor, scriptTag } = require("./build_data.js");
const sitemap = require("./build_sitemap.js");

const ROOT = path.join(__dirname, "..");
const ORIGIN = sitemap.ORIGIN;
const LANGS = ["en", "tr", "de"];
const DIR = { en: "", tr: "tr/", de: "de/" };

const data = load();
const { SITE, UI, CHROME, CATEGORY_LABELS, PROJECTS } = data;

const esc = (value) =>
  String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);

const pick = (value, lang) =>
  value && typeof value === "object" && !Array.isArray(value)
    ? value[lang] != null
      ? value[lang]
      : value.en
    : value;

const icon = (name) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

/* ---------- head assets copied verbatim from the front page ---------- */
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

function headAssets(prefix) {
  const keep = [/rel="icon"/, /rel="apple-touch-icon"/, /rel="manifest"/, /rel="preload"/];
  return indexHtml
    .split("\n")
    .filter((line) => keep.some((re) => re.test(line)))
    .map((line) => line.replace(/href="assets\//g, `href="${prefix}assets/`))
    .join("\n");
}

function sprite() {
  const symbols = indexHtml.match(/<symbol id="[\w-]+"[\s\S]*?<\/symbol>/g) || [];
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    ${symbols.join("\n    ")}
  </defs>
</svg>`;
}

const SPRITE = sprite();
const THEME_BOOT = `<script>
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
</script>`;

/* Search snippets cut around 160 characters; clamp at a word boundary so the
   meta description reads whole. JSON-LD and og:description keep the full blurb. */
function serp(text, max = 156) {
  const flat = String(text).replace(/\s+/g, " ").trim();
  if (flat.length <= max + 3) return flat;
  const cut = flat.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).replace(/[\s,;:.–—-]+$/, "")}…`;
}

/* ---------- urls ---------- */
const canonicalFor = (id, lang) => `${ORIGIN}/${DIR[lang]}p/${id}/`;
const workUrl = (lang) => `${ORIGIN}/${DIR[lang]}work.html`;
const homeUrl = (lang) => (lang === "en" ? `${ORIGIN}/` : `${ORIGIN}/${lang}/`);

/* ---------- page ---------- */
function page(project, lang) {
  const index = PROJECTS.indexOf(project);
  const up = lang === "en" ? "../../" : "../../../";
  const c = CHROME[lang];
  const ui = UI[lang];
  const deep = ui.deep;
  const title = pick(project.title, lang);
  const blurb = pick(project.blurb, lang);
  const detail = pick(project.detail || project.blurb, lang);
  const tags = pick(project.tags, lang) || [];
  const category = pick(CATEGORY_LABELS[project.category], lang) || project.category;
  const canonical = canonicalFor(project.id, lang);
  const sameLang = (other) => (other === lang ? "./" : `${up}${DIR[other]}p/${project.id}/`);
  const ogImage = `${ORIGIN}/assets/img/og-${lang}.png`;
  const ogAlt = `${SITE.name} — ${title}`;

  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];
  const navLink = (item, cls, label) =>
    item
      ? `<a class="${cls}" href="../${item.id}/"><span class="pn-label">${esc(label)}</span>${esc(pick(item.title, lang))}</a>`
      : "<span></span>";

  /* A private repository has no public URL, so the row states the fact instead
     of offering a button that answers 404 to every anonymous reader. */
  const links = [];
  if (project.repo) {
    links.push(
      `<a class="btn btn--ghost" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon("github")}${esc(ui.source)}</a>`
    );
  } else if (project.repoPrivate) {
    links.push(`<span class="btn btn--ghost btn--note">${esc(ui.privateRepo)}</span>`);
  }
  if (project.demo) {
    links.push(
      `<a class="btn btn--accent" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">${icon("external")}${esc(ui.openLive)}</a>`
    );
  }
  if (project.cite) {
    links.push(
      `<a class="btn btn--ghost" href="${esc(project.cite)}" target="_blank" rel="noopener noreferrer">${icon("quote")}${esc(ui.citation)}</a>`
    );
  }

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": canonical + "#work",
        name: title,
        description: blurb,
        url: canonical,
        inLanguage: lang,
        keywords: tags.join(", "),
        genre: category,
        author: { "@id": `${ORIGIN}/#person` },
        isPartOf: { "@id": `${ORIGIN}/#website` },
        ...(project.repo ? { codeRepository: project.repo } : {}),
        ...(project.demo ? { sameAs: [project.demo] } : {})
      },
      {
        "@type": "BreadcrumbList",
        "@id": canonical + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: deep.home, item: homeUrl(lang) },
          { "@type": "ListItem", position: 2, name: deep.work, item: workUrl(lang) },
          { "@type": "ListItem", position: 3, name: title, item: canonical }
        ]
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="${lang}" data-theme="dark" data-root="${up}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ${esc(SITE.name)}</title>
<meta name="description" content="${esc(serp(blurb))}">
<meta name="author" content="${esc(SITE.name)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${canonicalFor(project.id, "en")}">
<link rel="alternate" hreflang="tr" href="${canonicalFor(project.id, "tr")}">
<link rel="alternate" hreflang="de" href="${canonicalFor(project.id, "de")}">
<link rel="alternate" hreflang="x-default" href="${canonicalFor(project.id, "en")}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(blurb)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="twitter:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#07070a">
${headAssets(up)}
<link rel="stylesheet" href="${up}assets/css/main.css">
${THEME_BOOT}
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
</head>
<body>

<a class="skip-link" href="#main">${esc(c.skip)}</a>
<div class="progress" aria-hidden="true"><div class="progress-bar"></div></div>

${SPRITE}

<header class="site-header">
  <div class="container nav">
    <a class="brand" href="${up}${DIR[lang]}index.html" aria-label="${esc(c.brandHome)}">
      <span class="brand-mark" aria-hidden="true">m</span>
      <span class="brand-name">Mustafa Raşit<span class="brand-dot">.</span></span>
    </a>

    <nav class="nav-links" id="nav-links" aria-label="${esc(c.navLabel)}">
      <a href="${up}${DIR[lang]}index.html#focus">${esc(c.focus)}</a>
      <a href="${up}${DIR[lang]}index.html#work">${esc(c.work)}</a>
      <a href="${up}${DIR[lang]}index.html#papers">${esc(c.papers)}</a>
      <a href="${up}${DIR[lang]}index.html#stack">${esc(c.stack)}</a>
      <a href="${up}${DIR[lang]}work.html">${esc(c.archive)}</a>
      <a href="${up}${DIR[lang]}index.html#contact">${esc(c.contact)}</a>
    </nav>

    <div class="nav-actions">
      <div class="lang-switch" role="group" aria-label="${esc(c.language)}">
        <a class="lang-opt" href="${sameLang("en")}" hreflang="en" lang="en" data-lang-switch="en"${
          lang === "en" ? ' aria-current="true"' : ""
        }>EN</a>
        <a class="lang-opt" href="${sameLang("tr")}" hreflang="tr" lang="tr" data-lang-switch="tr"${
          lang === "tr" ? ' aria-current="true"' : ""
        }>TR</a>
        <a class="lang-opt" href="${sameLang("de")}" hreflang="de" lang="de" data-lang-switch="de"${
          lang === "de" ? ' aria-current="true"' : ""
        }>DE</a>
      </div>
      <button class="cmdk-btn" type="button" aria-label="${esc(c.search)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
        <span>${esc(c.search)}</span>
        <kbd>⌘K</kbd>
      </button>
      <button class="icon-btn theme-toggle" type="button" aria-label="${esc(c.theme)}" aria-pressed="false">
        <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-moon"></use></svg>
        <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-sun"></use></svg>
      </button>
      <a class="icon-btn" href="${esc(SITE.links.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-github"></use></svg>
      </a>
      <button class="icon-btn nav-toggle" type="button" aria-label="${esc(c.menu)}" aria-expanded="false" aria-controls="nav-links">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-menu"></use></svg>
      </button>
    </div>
  </div>
</header>

<main id="main">
  <span id="top"></span>

  <section class="page-head">
    <div class="container">
      <nav class="crumbs" aria-label="${esc(c.breadcrumb)}">
        <ol>
          <li><a href="${up}${DIR[lang]}index.html">${esc(deep.home)}</a></li>
          <li><a href="${up}${DIR[lang]}work.html">${esc(deep.work)}</a></li>
          <li aria-current="page">${esc(title)}</li>
        </ol>
      </nav>

      <p class="section-index">${esc(category)} · ${esc(project.year)} · ${esc(project.lang)}</p>
      <h1 class="display">${esc(title)}</h1>
      <p class="lead">${esc(blurb)}</p>
    </div>
  </section>

  <section class="section--tight">
    <div class="container project-page">
      <!-- the art slot is written empty so the plate box has its height before
           renderPlates() fills it: the figure never reflows after paint -->
      <figure class="card-figure card-figure--page" data-plate="${esc(project.id)}"><div class="card-art" aria-hidden="true"></div></figure>

      <div class="project-body">
        <p>${esc(detail)}</p>
        ${
          tags.length
            ? `<div class="tag-row">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`
            : ""
        }
        ${links.length ? `<div class="project-links">${links.join("")}</div>` : ""}
      </div>
    </div>
  </section>

  <section class="section--tight">
    <div class="container">
      <nav class="project-nav" aria-label="${esc(c.projectNav)}">
        ${navLink(prev, "pn-prev", deep.prev)}
        <a href="${up}${DIR[lang]}work.html">${esc(deep.back)}</a>
        ${navLink(next, "pn-next", deep.next)}
      </nav>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-grid">
    <p>© <span id="year">2026</span> ${esc(SITE.name)}</p>
    <p class="footer-clock">Ankara <span id="clock-footer">--:--</span></p>
    <a class="to-top" href="#top">
      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow-up"></use></svg>
      ${esc(c.toTop)}
    </a>
    <div class="footer-social">
      <a class="social-link" href="${esc(SITE.links.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-github"></use></svg>
      </a>
      <a class="social-link" href="${esc(SITE.links.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-linkedin"></use></svg>
      </a>
      <a class="social-link social-link--orcid" href="${esc(SITE.links.orcid)}" target="_blank" rel="noopener noreferrer" aria-label="ORCID">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-orcid"></use></svg>
      </a>
    </div>
  </div>
</footer>

<dialog class="palette" id="palette" aria-label="${esc(c.paletteLabel)}">
  <div class="palette-input">
    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
    <input id="palette-input" type="text" placeholder="${esc(c.palettePlaceholder)}" autocomplete="off" spellcheck="false" aria-label="${esc(c.paletteSearch)}">
    <kbd>ESC</kbd>
  </div>
  <div class="palette-list" id="palette-list" role="listbox" aria-label="${esc(c.paletteResults)}"></div>
</dialog>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

${scriptTag(shardFor(data, project, lang))}
<script src="${up}assets/js/app.js" defer></script>
<script src="${up}assets/js/instrument.js" defer></script>
</body>
</html>
`;
}

/* ---------- write ---------- */
function build() {
  let written = 0;
  PROJECTS.forEach((project) => {
    LANGS.forEach((lang) => {
      const dir = path.join(ROOT, DIR[lang], "p", project.id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), page(project, lang), "utf8");
      written += 1;
    });
  });
  const urls = sitemap.build();
  return { written, urls };
}

module.exports = { build };

if (require.main === module) {
  const out = build();
  process.stdout.write(`project pages: ${out.written}\nsitemap urls: ${out.urls}\n`);
}
