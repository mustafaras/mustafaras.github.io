# mustafaras.github.io

Personal research site of **Mustafa Raşit Şahin** — urban morphology, spatial complexity and
agentic AI. Live at **https://mustafaras.github.io/**.

Hand-written static HTML, CSS and vanilla JavaScript. No build step, no framework, no Jekyll
(`.nojekyll` is present), no cookies, no analytics.

The site is **trilingual (English / Turkish / German)** using real static URLs, not client-side
text swapping: English lives at the root, Turkish under `/tr/`, German under `/de/`.

---

## Structure

```
.
├── index.html              # EN front page: hero, focus, selected work, publications, toolbox, restricted, contact
├── work.html               # EN filterable archive of every project
├── tr/
│   ├── index.html          # TR front page
│   └── work.html           # TR archive
├── de/
│   ├── index.html          # DE front page
│   └── work.html           # DE archive
├── p/<id>/index.html       # EN project pages, one per project (16)
├── tr/p/<id>/index.html    # TR project pages
├── de/p/<id>/index.html    # DE project pages
├── 404.html                # custom not-found page (one root file, language picked from the path)
├── assets/
│   ├── css/main.css        # design system, layout, themes, instrument layer, responsive, print
│   ├── js/data.js          # ← ALL CONTENT LIVES HERE (all three languages)
│   ├── js/app.js           # rendering, palette, drawer, filters, theme, language switch
│   ├── js/instrument.js    # measurement layer: hero rig, plates, ticker, counters, 404 panel
│   ├── img/                # portrait, per-language OG cards, manifest icons
│   └── fonts/              # self-hosted WOFF2 subsets (latin, latin-ext, greek) + OFL.txt
├── robots.txt              # crawler rules + sitemap pointer
├── sitemap.xml             # generated — do not edit by hand
├── site.webmanifest        # name, icons, theme colour for install / mobile
├── tools/
│   ├── dump_data.js        # zero-dependency loader that reads data.js outside the browser
│   ├── make_og.py          # draws the three 1200×630 OG cards + icons (PIL)
│   ├── build_pages.js      # generates the 48 project pages, then sitemap.xml
│   └── build_sitemap.js    # writes sitemap.xml from the pages that exist on disk
├── .gitignore              # keeps test artefacts (`.playwright-mcp/`) out of the repo
├── .nojekyll               # serve files as-is (skip Jekyll)
└── README.md
```

## Language model

| URL                             | Page             | `<html lang>` |
| ------------------------------- | ---------------- | ------------- |
| `/` → `/index.html`             | English front    | `en`          |
| `/work.html`                    | English archive  | `en`          |
| `/tr/` → `/tr/index.html`       | Turkish front    | `tr`          |
| `/tr/work.html`                 | Turkish archive  | `tr`          |
| `/de/` → `/de/index.html`       | German front     | `de`          |
| `/de/work.html`                 | German archive   | `de`          |

- The six pages are separate static files. There is **no redirect** and no language cookie:
  links and search results stay stable, and a shared URL always shows the language it names.
- Each page carries canonical + `hreflang` (`en`, `tr`, `de`, `x-default` pointing at English)
  links and a header `EN / TR / DE` switch that goes to *the same page* in the other language.
- `app.js` reads the language from the static `<html lang>` attribute and remembers it in
  `localStorage` (`mrs-lang`). The saved value is only informational — it never re-routes a
  visitor, so crawlers and deep links are unaffected.
- `404.html` is shared by GitHub Pages for every missing path; it switches itself to Turkish or
  German whenever the requested path starts with `/tr/` or `/de/`.
- Interface strings (nav, buttons, palette, filters, figure captions, metrics) live in
  `window.UI.en` / `window.UI.tr` / `window.UI.de` in `data.js`. Category keys
  (`Urban AI`, `Research software`, …), project `id`s and `data-*` attributes stay in English —
  only the visible text changes. Each `UI.<lang>` block also sets `locale` / `numberLocale`, so
  dates and counts are formatted for the page language (`en-GB`, `tr-TR`, `de-DE`).

## URL scheme

| Page | English | Turkish | German |
|---|---|---|---|
| Front page | `/` | `/tr/` | `/de/` |
| Archive | `/work.html` | `/tr/work.html` | `/de/work.html` |
| Project page | `/p/<id>/` | `/tr/p/<id>/` | `/de/p/<id>/` |

`<id>` is `PROJECTS[].id` from `assets/js/data.js` — a slug that already exists, never invented by
the generator. Every page links to its two translations and declares all four `hreflang` targets
(`en`, `tr`, `de`, `x-default` → English). Nothing redirects on language: the switch is a link, so
shared and crawled URLs always resolve to the language they name.

### Project pages

`tools/build_pages.js` writes the 16 × 3 project pages and refreshes `sitemap.xml` in one run:

```bash
node tools/build_pages.js
```

Each page is built only from fields that already exist for that project — `title`, `category`,
`year`, `lang`, `blurb`, `detail`, `tags`, `repo`, `demo`. No related-paper lists, no metrics, no
dates are synthesised. The plate on the page is the same deterministic signature the archive card
draws (same `figureFor` seed) and stays labelled *schematic · generative signature*. The archive
cards gained a "Page" link next to the existing source/live links; clicking the card body still
opens the drawer, which now also links to the permanent page.

Re-run the generator after changing a project's title, blurb, detail or tags, and commit the
regenerated HTML along with `data.js`.

## Editing content

Open `assets/js/data.js`. Every page — English, Turkish and German — reads from it; nothing
else needs editing.

| Block            | What it controls                                                 |
| ---------------- | ---------------------------------------------------------------- |
| `SITE`           | Name, e-mails, ORCID, social links, roles, keywords              |
| `PROJECTS`       | Project cards and the archive. `featured: true` → front page grid |
| `PUBLICATIONS`   | The publication rows, newest first                               |
| `TOOLBOX`        | Method groups shown in the stack section                         |
| `FOCUS`          | The four focus cards (`icon`: `city`, `grid`, `agent`, `heart`)  |
| `RESEARCH`       | Open manuscripts shown under the toolbox                         |
| `RESTRICTED`     | Conceptual restricted-work rows: an id, one sentence, a note     |
| `CATEGORY_LABELS`| Visible filter-chip text for each category key                   |
| `UI`             | All interface strings, per language (`.en`, `.tr`, `.de`)        |

**Every human-readable string is a `{ en, tr, de }` triple.** Add or edit all three sides in the
same commit — the renderer picks one with the page language, so a missing `de` value shows up as
`undefined` on the German pages. Non-text metadata (`id`, `category`, `year`, `repo`, `demo`,
`cite`, `accent`, `doi`, `featured`) stays a plain value and is never translated.

A project entry:

```js
{
  id: "urban-growth-forecasting",         // used for deep links and generated artwork
  title: {
    en: "Urban Growth Forecasting",
    tr: "Kentsel Büyüme Öngörüsü",
    de: "Urbane Wachstumsprognose"
  },
  category: "Urban AI",                   // English key → filter chip on work.html
  lang: "Python",
  year: "2026",
  blurb: {
    en: "One or two sentences for the card.",
    tr: "Kart için bir iki cümle.",
    de: "Ein bis zwei Sätze für die Karte."
  },
  detail: {
    en: "Longer paragraph shown in the project drawer.",
    tr: "Çekmecede görünen uzun paragraf.",
    de: "Längerer Absatz im Projekt-Drawer."
  },
  tags: {
    en: ["Reaction–diffusion", "Calibration"],
    tr: ["Tepkime–difüzyon", "Kalibrasyon"],
    de: ["Reaktions-Diffusion", "Kalibrierung"]
  },
  repo: "https://github.com/mustafaras/urban_growth_forcasting",
  demo: "https://mustafaras.github.io/urban_growth_forcasting/", // optional
  cite: "https://doi.org/10.5281/zenodo.17164863",                // optional
  featured: true,
  accent: "ember"                         // ember | cyan | violet
}
```

A publication entry:

```js
{
  year: "2026",
  title: {
    en: "Urban complexity: Izmir's adaptive capacity through sub-fractal difference analysis",
    tr: "Kentsel karmaşıklık: alt-fraktal fark analiziyle İzmir'in uyarlanabilirlik kapasitesi",
    de: "Urbane Komplexität: Izmirs adaptive Kapazität durch subfraktale Differenzanalyse"
  },
  venue: {
    en: "Environment and Planning B: Urban Analytics and City Science",
    tr: "Environment and Planning B: Urban Analytics and City Science",
    de: "Environment and Planning B: Urban Analytics and City Science"
  },
  type: { en: "Journal", tr: "Dergi", de: "Zeitschrift" },  // Journal | Paper | Talk | Poster | Chapter
  doi: "https://doi.org/10.1177/23998083251379282"   // optional
}
```

Interface strings follow the same `{ en, tr, de }` shape, e.g.
`UI.de.palette.toggleTheme = "Thema wechseln"`. Numbers and dates are formatted with the locale
that matches the page (`en-GB` / `tr-TR` / `de-DE`), in the `Europe/Istanbul` time zone used by the
footer clock.

## Restricted work

`window.RESTRICTED` is deliberately anonymous: five conceptual research lines (`R-01` … `R-05`)
with an id, one sentence and a status note, rendered on the front page and in the archive. No
repository name, URL, DOI, number or result is stored — keep it that way when editing. If the
list is empty, the whole section hides itself.

### ORCID

The ORCID iD **0009-0001-4809-3950** is defined once in `data.js` (`SITE.orcid`) and linked
from the hero, the publications panel, the contact block and the footer. When a new work is
added to ORCID, add a matching row to `PUBLICATIONS` here — the ORCID record remains the
canonical list, this page is the readable view of it.

## Sharing, search and metadata

| Asset | Where it is used | How it is produced |
|---|---|---|
| `assets/img/og-{en,tr,de}.png` | `og:image` + `twitter:image` on the matching language | `python3 tools/make_og.py` |
| `assets/img/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | `site.webmanifest`, `apple-touch-icon` | same script |
| `sitemap.xml` | `<lastmod>` from the last git commit per page, `xhtml:link` alternates for en/tr/de/x-default | `node tools/build_sitemap.js` |
| `robots.txt` | hand-written (three lines), points at the sitemap | — |

The OG cards contain only published facts: name, the language's role line from `SITE.roles`,
three real keywords, the site address and the ORCID iD. `tools/make_og.py` reads those values
through `tools/dump_data.js`, which loads `data.js` in a `vm` sandbox — so a wording change in
`data.js` cannot silently drift away from the cards. Re-run both generators after editing content:

```bash
python3 tools/make_og.py        # six PNGs, all sizes fixed
node tools/build_sitemap.js     # sitemap.xml
```

`tools/` never runs during deploy — GitHub Pages serves the committed files as they are.

JSON-LD is inlined in each page head: `Person` + `WebSite` on the front pages, plus a
`CollectionPage` on the archives. `sameAs` lists only the three profiles that really are in
`SITE.links` (GitHub, LinkedIn, ORCID); nothing is invented for the sake of a rich result.

## Distributions, search and keyboard

The archive page carries two readings that are computed from `data.js` on every load
(`renderDistributions()` in `app.js`): publications per year and projects per field. Nothing is
typed in — the bars, the axis labels and the `aria-label` list all come from the arrays, so adding
a publication or changing a project category updates the chart with no further edit. The
publication chart is vertical (four short year labels); the field chart is horizontal, because
German and Turkish field names do not fit six columns without clipping.

| Surface | Trigger | Where |
| --- | --- | --- |
| Archive search | `/`, the palette's *Search the archive* command, or `?q=` | `app: initKeys()`, `searchArchive()`, `initWork()` |
| Search from a project card | `?focus=<project id>` (palette project commands, deep pages) | `app: focusCard()` |
| Keyboard help | `?` opens, `Esc` closes; lists only keys that are really bound | `app: initKeys()` (`#keys-panel`) |
| Theme cycle | `t` or the header button — light → dark → blueprint, remembered in `localStorage` | `app: initKeys()`, `applyTheme()` |
| Front page | `g` then `h` within 1.2 s | `app: initKeys()` |
| Language suggestion | one line above `main` when `navigator.languages` asks for another published language; dismissible, remembered as `mrs-lang-hint` | `app: initLangHint()` |

Two rules held while building these:

- The suggestion **never redirects**. It is a link to the same page in the other language
  (`index.html` ↔ `tr/index.html`, `work.html` ↔ `de/work.html`), and saying no is remembered, so
  shared links and search results always land where they point.
- The target language is named in the reader's own language (`Almanca`, not `Deutsch`; `German`,
  not `Deutsch`) via `UI.<lang>.langExonyms`.

### Measured

| Check | Result |
| --- | --- |
| Chart values vs arrays, three languages | 2023: 2, 2024: 2, 2025: 4, 2026: 3 · Urban AI 3, Research 1, Agentic 2, Scientific Viz 4, Health AI 4, Tooling 2 — all match |
| SVG text overflow / overlap (`getBBox`) | 0 of 58 labels outside the viewBox, 0 overlaps, all three languages |
| Console errors, 6 pages × 2 widths | 0 |
| `scrollWidth == clientWidth`, 390 px and 1440 px | true on all six pages |
| Reduced motion | bars painted at once, `transition-duration: 1e-05s`, no drawing animation |
| Keyboard round-trip | `?` opens / `Esc` closes, `t` cycles light→dark→blueprint and survives navigation, `g h` from `/tr/work.html` → `/tr/index.html` |
| Wire (gzip, archive page) | HTML 4.3 KB + CSS 15.9 KB + `app.js` 17.8 KB + `data.js` 22.2 KB = **60.2 KB** (budget 90 KB) |
| Cost of this round | CSS +1.1 KB, JS +5.0 KB, HTML +0.02 KB gzip — no libraries, no images |

## Quality

This round added no content and no features — it made the existing three languages behave the same
in print, in forced-colours mode, at high contrast, and on keyboards, and it removed the three layout
shifts the earlier rounds had left in. Every number below was measured in Chromium (Playwright,
1440×900 and 390×844, `prefers-reduced-motion: no-preference` unless stated).

### Layout shift

| Page | Before | After | Cause and fix |
| --- | --- | --- | --- |
| `/work.html` (and `tr/`, `de/`) | 0.576 – 0.914 | 0.000 – 0.017 | `#distributions` was `hidden` and filled by JS (~780 px appeared after paint). It is now a static skeleton in the HTML with the plot boxes reserved by `aspect-ratio`; `renderDistributions()` only fills the slots. |
| `/`, `/tr/`, `/de/` | 0.245 – 0.295 | 0.000 – 0.005 | Not caused by this round: a third-party stylesheet was swapping webfonts after first paint, so `.lead` measured 689 → 553 → 737 → 689 px wide inside 40 ms at 1440 px. Fixed by self-hosting the fonts. |
| `p/<id>/` (and `tr/`, `de/`) | 0.3136 (390 px), 0.1453 (1440 px) | 0.0000 / 0.0000 | The page plate was an empty `<figure>` filled after paint, so everything below it dropped 263 px at 390 px. `tools/build_pages.js` now writes the empty art slot into the file and the caption and scale bar reserve their lines, so the box has its final height from first layout. |

The second one was found by bisecting with rAF probes against an unmodified copy of the previous
commit, so it is worth stating plainly: the shift came from `fonts.googleapis.com`, and the fix was
to stop depending on a third party.

A fourth defect surfaced while measuring: the `t` shortcut called `themeOf()` with no argument, so it
always resolved to `"dark"` and the cycle stuck on `blueprint` after one press. It now reads the
current `data-theme`, and `dark → blueprint → light → dark` was confirmed by keyboard and by the
header button, with the choice surviving navigation.

Re-measured against the deployed site, not the local server:

| Page | CLS at 390 px | CLS at 1440 px | HTML, gzip |
| --- | --- | --- | --- |
| `/` | 0.0000 | 0.0047 | 6.3 KB |
| `/work.html` | 0.0167 | 0.0079 | 4.6 KB |
| `/p/aura/` | 0.0190 | 0.0005 | 4.4 KB |
| `/tr/p/cytoatlas-pro-3d/` | 0.0197 | 0.0020 | 4.6 KB |

The HTML figures are the transfer size of one document with `Accept-Encoding: gzip`; CSS, JS and the
one or two font subsets a page needs are counted in [Budget](#budget).

### Fonts are first-party now

`assets/fonts/` holds nine WOFF2 subsets — Instrument Sans and JetBrains Mono as variable faces,
Instrument Serif as static roman and italic — covering Latin, Latin-Extended and Greek. The Greek
subset is what makes `σ`, `Δ` and `α` render in the notation stamps instead of falling back to a
system font; Latin-Extended is what Turkish `ğ ş İ Ğ Ş` need. They are declared with `unicode-range`
in `main.css` and referenced with stylesheet-relative paths, so one declaration serves the root,
`/tr/`, `/de/` and the deep pages.

All three families are licensed under the **SIL Open Font License 1.1**, which requires the licence
text and the copyright notice to travel with the files. Both are in
[`assets/fonts/OFL.txt`](assets/fonts/OFL.txt): one block per family with the notice copied verbatim
from the upstream `OFL.txt` in `google/fonts` (`ofl/instrumentsans`, `ofl/instrumentserif`,
`ofl/jetbrainsmono`), followed by the complete, unedited licence text. The three upstream copies are
the same text; only the FAQ sentence wraps differently in the JetBrains Mono one.

- 148 KB on disk for all nine; a page downloads only the subsets it uses (76 KB Latin, +27 KB
  Latin-Extended on Turkish, +6.8 KB Greek), and they are cached across pages.
- Three `preload` links per page (the subset each above-the-fold face needs) replace the two
  `preconnect` hints and the Google stylesheet link.
- **Third-party requests per page: 0** (`preconnect`, stylesheet and font files were all external
  before; `grep` for `fonts.googleapis`, `fonts.gstatic`, `cdn.jsdelivr`, `unpkg.com` now returns
  nothing in the repo).
- Failed font requests, 6 pages × 2 widths: 0. `document.fonts.check('12px "JetBrains Mono"', 'σ Δ α')`
  → `true`.

### Contrast (WCAG 2.2 AA)

Ratios are text/background for the four text tokens (`--ink`, `--ink-2`, `--ink-3`, accent). The
`--ink-3` "quiet meta" token failed at 4.24:1 in the light theme; it was darkened to `#6f6b61`.

| Theme | ink | ink-2 | ink-3 | accent | AA |
| --- | --- | --- | --- | --- | --- |
| light | 16.91 | 8.05 | 4.83 | 3.85 (large text only) | pass |
| dark | 17.80 | 9.60 | 7.10 | 5.37 | pass |
| blueprint | 16.44 | 10.77 | 11.20 | 7.08 | pass |

### What the round actually added

| Item | Where |
| --- | --- |
| Print sheet (`@page`, black on white, hidden instrument layers, `break-inside: avoid`, URLs after links) | `main.css`, `P4` block |
| `forced-colors: active` and `prefers-contrast: more` support (visible rules, underlined links, 3 px focus outline) | `main.css`, same block |
| `:focus-visible` rings on every interactive element, including the search field, palette input and drawer close | `main.css` |
| Skip link, localised, on every page including `404.html` | inline in each page |
| Filter result count announced with `aria-live="polite"` | `#result-count` + `app: initWork()` |
| Drawer focus trap: focus moves in on open, `Esc` closes, focus returns to the card that opened it | `app: initDrawer()` |
| Language hint moved out of document flow so it cannot shift the page | `app: initLangHint()` (fixed bar) |
| `width`/`height` on the portrait | both front pages |

`content-visibility` was evaluated for the long archive list and **rejected**: with
`contain-intrinsic-size: auto 340px` the document opened 761 px taller than its settled height on
`/work.html` (6346 → 5585 px) and 588 px taller on `/de/work.html`, so the scrollbar and every
in-page offset moved while reading. Without it the archive measures 5585 px from first paint to
last. The reasoning is recorded next to the code so it is not "optimised" back in.

### Audit checklist

| Check | Result |
| --- | --- |
| Console errors, failed requests and third-party hosts, 10 URLs × 2 widths | 0 / 0 / 0 |
| `scrollWidth == clientWidth`, 390 px and 1440 px, 10 URLs | true everywhere |
| Wire per page (gzip) | `/index.html` 70.4 KB, `work.html` 69.0 KB, `404.html` 2.7 KB — budget 90 KB |
| CSS growth from this round | 16.4 → 18.2 KB gzip (+1.8 KB: print, forced colours, focus, distributions skeleton) |
| Reduced motion | no drawing animation, no WebGL field, no count-up, ticker static |
| Print | instrument layers hidden, links still readable, no card split across pages |
| Forced colours / high contrast | rules and focus visible in both emulations |
| Drawer | opens with focus inside, `Esc` exits, focus returns to the invoking card |
| `content-visibility` | measured and declined (see above) |
| Theme cycle | `t` and the header button both step light → dark → blueprint → light, persisted in `localStorage` |
| Deep pages | 48 files: correct `lang`, canonical, hreflang quartet, schema, plate and caption in each language |

## Implemented items

Everything below is live on all three languages and both page types. Item ids are kept so a later
round can trace a request to its code. "CSS" means `assets/css/main.css`, "inst" means
`assets/js/instrument.js`, "app" means `assets/js/app.js`.

### A · Instrument layer

| Id | Item | Where |
| -- | ---- | ----- |
| H-1 | Corner crop marks + edge axis ticks on the hero frame | `inst: heroInstrument()` (`.hero-instrument`, `.hi-corner`, `.hi-ticks`, `.hi-cross`) |
| H-2 | Live column: Ankara clock (`Intl`, `Europe/Istanbul`), coordinates, ORCID check digit | `inst: heroInstrument()`; digit is **computed** (`app: orcidCheck()`, ISO 7064 MOD 11‑2) from `SITE.orcid` |
| H-3 | Crosshair cursor + live x/y read-out | `inst: heroInstrument()` (`.hero-crosshair`), gated by `(hover:hover) and (pointer:fine)`, off under reduced‑motion |
| H-4 | Aperture vignette + fine scan lines | CSS `.hero-field`, `.hero::after` — hairline gradients only, no image |
| H-5 | Fine cartesian grid that fades with scroll | CSS `body::after` + `inst: scrollFurniture()` (`body.grid-fading`, rAF + throttled) |
| T-1 | Tabular numerals + small‑caps section ids | CSS `.register`, `.rg-id`, `font-variant-numeric: tabular-nums` |
| T-4 | Register line `id · date · unit` above each section | `inst: registerLine()`; the date is the file's real `document.lastModified`, the counts are the live array lengths |
| S-1 | `Fig. 01` numbering + scale bar under the caption | `app: figureFor()` (`.card-fig-no` uses `INSTRUMENT.<lang>.figLabel`), `inst: plateScales()` |
| S-2 | Numeric ruler labels on a normalised 0–1 scale | `inst: plateScales()` — `0 · 0.5 · 1`, no invented units |
| S-3 | `σ` residue stamp + sub-section parameters (`n`, `Δt`, `α`) | `inst: sectionMeta()`, `METHODS` in `data.js` |
| B-3 | Spectrum accents as hairline data lines | CSS `.section-head .display::after` (transform-animated, no layout thrash) |
| R-1 | Redaction bar `████` + `RESTRICTED` stamp on restricted rows | CSS `.redact`, `.restricted-stamp`; rows still come from `window.RESTRICTED` (no names, links, DOIs or numbers) |
| D-1 | 404 "measurement error" panel: code, path, reference | static panel in `404.html` (`ERR 404 · PATH_NOT_MEASURED`) + `inst: errorPanel()` |
| D-2 | Mono command output lines in the palette | `app: palette()` (`out` token → `.palette-out`), e.g. `› run --section=work` |
| D-3 | Footer measurement signature / content checksum | `inst: signature()` — FNV‑1a over the visible text, plus `last computed` from `document.lastModified` |

### B · Lab-grade

| Id | Item | Where |
| -- | ---- | ----- |
| C-1 | Deterministic sparkline per card, seeded from the project id | `app: figureFor()` / `axes()` — labelled *schematic · generative signature*, never passed off as data |
| C-2 | Plate corner marks, plate caption, `log r` / `log N` axis labels | `app: projectCard()` (`.plate-mark`), `axes()` (`.fig-axis`), drawer `.plate-cap` |
| C-3 | Crosshair + normalised read-out on hover | `inst: plateCursor()` (`.px-read`), same hover/fine-pointer gate |
| C-4 | Static grain texture | `inst: grain()` — inline `feTurbulence`, very low opacity |
| M-1 | `stroke-dashoffset` draw animation, once, on visibility | `inst: drawOnce()`, disabled under reduced‑motion |
| M-2 | Counters that count to the real totals (16, 11, 6, 4 …) | `inst: counters()` over `#metrics .metric-value` — only nodes that are plain integers animate, ranges such as `2023–2026` stay fixed |
| M-4 | Ticker with unit labels instead of a marquee | `inst: ticker()` — keywords + real units (`n = 6`, `2026-12-10`) |
| I-3 | "last computed" stamp | `inst: STAMP` from `document.lastModified`, never a hard-coded date |
| I-4 | Reproducibility badges (code / data / seed) | `app: projectCard()` (`.repro-row`), only for links that actually exist |
| B-2 | Static topographic contour lines | `inst: topo()` (`aria-hidden` SVG) |

### C · Editorial scientific

| Id | Item | Where |
| -- | ---- | ----- |
| T-2 | Baseline rhythm + optical alignment | CSS body/heading scale, `text-wrap: balance` / `pretty` |
| T-3 | Footnote superscripts + leader-dot reference rows, real DOIs only | `app: renderJournals()` (`.fn-ref`, `.fn-list`) |
| I-1 | Methods/notation strip with the actual equations | `window.METHODS` in `data.js` + `inst: notation()`, `eq()` — inline SVG, no KaTeX |
| I-2 | DOI/ORCID chips + BibTeX copy | `app: bibtexFor()`, `.bib-btn`, toast uses `INSTRUMENT.<lang>.bibtexCopied`; every field comes from `PUBLICATIONS` |
| M-3 | Scroll-driven parameter read-out (`t`, `Δ`) | `inst: scrollFurniture()` (`.param-rail`) — values are the real scroll ratio |
| B-1 | Third theme: blueprint/plotter | `app: THEMES`, `applyTheme()`, head bootstrap script (no FOUC); cycle light → dark → blueprint, stored in `localStorage` |

### D · Experimental

| Id | Item | Where |
| -- | ---- | ----- |
| B-4 | WebGL curl-noise hero field, no library | `inst: heroField()` — inline shader, `prefers-reduced-motion`, DPR cap, `deviceMemory` gate, tab-visibility pause; `.is-fallback` gradient when WebGL is unavailable |
| C-5 | No invented charts | `app: figureFor()` always emits the schematic plate and says so in the caption and `aria-label` |
| H-3 | Crosshair cursor | see A · H-3 |

### Honesty rules (keep them when editing)

- Every number that is rendered is either a real array length, a real date from
  `document.lastModified`, a computed check digit, or the scroll ratio. There are no placeholder
  years, invented metrics or fake measurement units.
- Card artwork is a *seeded schematic*, not data. The caption, the `aria-label` and `C-5` all say
  so; do not relabel it as a chart.
- `window.RESTRICTED` stays anonymous (see [Restricted work](#restricted-work)).

### Budget

Measured against the previous round: CSS `+20.9 KB`, JS `+34.7 KB` (`instrument.js` 23.5 KB new
plus `app.js`/`data.js` edits), HTML `+1.9 KB` — **+58.9 KB raw, +16.6 KB over the wire** with gzip,
which is what GitHub Pages serves. No libraries and no images were added; `instrument.js` is a
single `defer` script and every generated surface is sized before paint (no layout shift). The
webfonts added since are first-party files that replace an identical third-party download — see
[Fonts are first-party now](#fonts-are-first-party-now).
The archive round is measured in [Distributions, search and keyboard](#distributions-search-and-keyboard).

## Local preview

```powershell
python -m http.server 8123
```

Then open <http://localhost:8123/> for English, <http://localhost:8123/tr/> for Turkish and
<http://localhost:8123/de/> for German.
Opening `index.html` directly from disk also works, because the data file is a plain script —
no `fetch`, no modules, no CORS.

To check the 404 page, use a server path that does not exist, e.g.
<http://localhost:8123/nope> (English), <http://localhost:8123/tr/nope> (Turkish) and
<http://localhost:8123/de/nope> (German).

## Deploy

GitHub Pages publishes `main` from the repository root on every push, so the `tr/` and `de/` folders are
served automatically at `/tr/` and `/de/`:

```powershell
git add -A
git commit -m "Describe the change"
git push
```

Pages is already enabled:

```powershell
gh api repos/mustafaras/mustafaras.github.io/pages
```

If it ever needs re-enabling (a `404` on the POST is normal when Pages is already on):

```powershell
gh api --method POST repos/mustafaras/mustafaras.github.io/pages `
  -f "source[branch]=main" -f "source[path]=/"
```

## Custom domain (optional)

The address `mrsts.github.io` is not available: GitHub usernames cannot contain dots, and the
plain username `mrsts` already belongs to another account. A shorter address therefore needs a
purchased domain — for example `mrsts.dev`, `mrsts.io` or `mrsts.me`.

1. Buy the domain and add these DNS records at the registrar:

   | Type  | Name | Value                   |
   | ----- | ---- | ----------------------- |
   | A     | @    | 185.199.108.153         |
   | A     | @    | 185.199.109.153         |
   | A     | @    | 185.199.110.153         |
   | A     | @    | 185.199.111.153         |
   | CNAME | www  | mustafaras.github.io.   |

2. Add a file named `CNAME` at the repository root containing only the bare domain
   (`mrsts.dev`), commit and push.

3. In **Settings → Pages**, set the custom domain and wait for the DNS check, then tick
   **Enforce HTTPS**.

4. Replace the absolute URLs in the `<head>` of all six pages (`canonical`, `hreflang`,
   `og:url`, `og:image`) with the new domain — `index.html`, `work.html`, `tr/index.html`,
   `tr/work.html`, `de/index.html`, `de/work.html`.

## Design notes

- **Type**: Instrument Serif for display, Instrument Sans for text, JetBrains Mono for data.
- **Colour**: one accent per theme — ember `#ff6b35` on near-black `#07070a`, deep ember on
  warm paper `#f6f4ef`. Cyan and violet are reserved for project accents.
- **Motion**: gated behind `.js` so content is always visible without JavaScript, and disabled
  under `prefers-reduced-motion`.
- **Artwork**: every project card draws a deterministic SVG pattern from a hash of its `id` —
  no image files, and a project's art never changes between visits.
- **Keyboard**: `⌘K` / `Ctrl+K` or `/` opens the command palette; `Esc` closes the drawer.
- **Themes**: three cycles — light (warm paper), dark (near-black) and blueprint (dark navy with
  plotter grid). Stored in `localStorage` under `mrs-theme`; a tiny inline `<head>` script applies
  it before paint so there is no flash.
- **Measurement layer**: each section carries a mono register stamp (`id · date · unit`), a ruler
  strip of hairlines and a faint spectrum rule under the heading — gradients and pseudo-elements
  only, no images, no extra markup, no layout shift at 390 px. The hero rig (crop marks, ticks,
  crosshair, WebGL field) is decorative and `pointer-events: none`; it is off under
  `prefers-reduced-motion`, on touch-only devices and when WebGL is unavailable.
- **Turkish copy**: academic register, consistent terminology (urban complexity → *kentsel
  karmaşıklık*, figure plate → *figür plakası*, space syntax → *mekân dizimi*, agentic AI →
  *etmen tabanlı YZ*). Proper nouns (ORCID, DOI, journal titles, AESOP, MONACO, Ankara) are
  left untranslated.
- **German copy**: academic register, consistent terminology (urban complexity → *urbane
  Komplexität*, sub-fractal → *subfraktal*, calibration → *Kalibrierung*, mask-aware →
  *maskenbewusst*, agentic AI → *agentische KI*, figure → *Abbildung*). Paper titles and journal
  names stay in English; brand-like project names are never translated.

## Licence

Text and images © Mustafa Raşit Şahin. Code may be reused with attribution.
