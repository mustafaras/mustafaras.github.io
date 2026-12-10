# mustafaras.github.io

Personal research site of **Mustafa Raşit Şahin** — urban morphology, spatial complexity and
agentic AI. Live at **https://mustafaras.github.io/**.

Hand-written static HTML, CSS and vanilla JavaScript. No build step, no framework, no Jekyll
(`.nojekyll` is present), no cookies, no analytics.

The site is **bilingual (English / Turkish)** using real static URLs, not client-side text
swapping: English lives at the root, Turkish under `/tr/`.

---

## Structure

```
.
├── index.html              # EN front page: hero, focus, selected work, publications, toolbox, contact
├── work.html               # EN filterable archive of every project
├── tr/
│   ├── index.html          # TR front page
│   └── work.html           # TR archive
├── 404.html                # custom not-found page (one root file, language picked from the path)
├── assets/
│   ├── css/main.css        # design system, layout, themes, responsive, print
│   ├── js/data.js          # ← ALL CONTENT LIVES HERE (both languages)
│   ├── js/app.js           # rendering, palette, drawer, filters, theme, language switch
│   └── img/avatar.jpg      # portrait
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

- The four pages are separate static files. There is **no redirect** and no language cookie:
  links and search results stay stable, and a shared URL always shows the language it names.
- Each page carries canonical + `hreflang` (`en`, `tr`, `x-default` pointing at English) links
  and a header `EN / TR` switch that goes to *the same page* in the other language.
- `app.js` reads the language from the static `<html lang>` attribute and remembers it in
  `localStorage` (`mrs-lang`). The saved value is only informational — it never re-routes a
  visitor, so crawlers and deep links are unaffected.
- `404.html` is shared by GitHub Pages for every missing path; it switches itself to Turkish
  whenever the requested path starts with `/tr/`.
- Interface strings (nav, buttons, palette, filters, figure captions, metrics) live in
  `window.UI.en` / `window.UI.tr` in `data.js`. Category keys (`Urban AI`, `Research software`,
  …), project `id`s and `data-*` attributes stay in English — only the visible text changes.

## Editing content

Open `assets/js/data.js`. Every page — English and Turkish — reads from it; nothing else needs
editing.

| Block            | What it controls                                                 |
| ---------------- | ---------------------------------------------------------------- |
| `SITE`           | Name, e-mails, ORCID, social links, roles, keywords              |
| `PROJECTS`       | Project cards and the archive. `featured: true` → front page grid |
| `PUBLICATIONS`   | The publication rows, newest first                               |
| `TOOLBOX`        | Method groups shown in the stack section                         |
| `FOCUS`          | The four focus cards (`icon`: `city`, `grid`, `agent`, `heart`)  |
| `RESEARCH`       | Open manuscripts shown under the toolbox                         |
| `CATEGORY_LABELS`| Visible filter-chip text for each category key                   |
| `UI`             | All interface strings, per language (`UI.en`, `UI.tr`)           |

**Every human-readable string is a `{ en, tr }` pair.** Add or edit both sides in the same
commit — the renderer picks one with the page language, so a missing `tr` value shows up as
`undefined` on the Turkish pages. Non-text metadata (`id`, `category`, `year`, `repo`, `demo`,
`cite`, `accent`, `doi`, `featured`) stays a plain value and is never translated.

A project entry:

```js
{
  id: "urban-growth-forecasting",         // used for deep links and generated artwork
  title: { en: "Urban Growth Forecasting", tr: "Kentsel Büyüme Öngörüsü" },
  category: "Urban AI",                   // English key → filter chip on work.html
  lang: "Python",
  year: "2026",
  blurb: { en: "One or two sentences for the card.", tr: "Kart için bir iki cümle." },
  detail: { en: "Longer paragraph shown in the project drawer.", tr: "Çekmecede görünen uzun paragraf." },
  tags: {
    en: ["Reaction–diffusion", "Calibration"],
    tr: ["Tepkime–difüzyon", "Kalibrasyon"]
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
    tr: "Kentsel karmaşıklık: alt-fraktal fark analiziyle İzmir'in uyarlanabilirlik kapasitesi"
  },
  venue: {
    en: "Environment and Planning B: Urban Analytics and City Science",
    tr: "Environment and Planning B: Urban Analytics and City Science"
  },
  type: { en: "Journal", tr: "Dergi" },   // keys: Journal | Paper | Talk | Poster | Chapter
  doi: "https://doi.org/10.1177/23998083251379282"   // optional
}
```

Interface strings follow the same `{ en, tr }` shape, e.g.
`UI.tr.palette.toggleTheme = "Temayı değiştir"`. Numbers and dates are formatted with the
locale that matches the page (`en-US` / `tr-TR`).

### ORCID

The ORCID iD **0009-0001-4809-3950** is defined once in `data.js` (`SITE.orcid`) and linked
from the hero, the publications panel, the contact block and the footer. When a new work is
added to ORCID, add a matching row to `PUBLICATIONS` here — the ORCID record remains the
canonical list, this page is the readable view of it.

## Local preview

```powershell
python -m http.server 8123
```

Then open <http://localhost:8123/> for English and <http://localhost:8123/tr/> for Turkish.
Opening `index.html` directly from disk also works, because the data file is a plain script —
no `fetch`, no modules, no CORS.

To check the 404 page, use a server path that does not exist, e.g.
<http://localhost:8123/nope> (English) and <http://localhost:8123/tr/nope> (Turkish).

## Deploy

GitHub Pages publishes `main` from the repository root on every push, so the `tr/` folder is
served automatically at `/tr/`:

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

4. Replace the absolute URLs in the `<head>` of all four pages (`canonical`, `hreflang`,
   `og:url`, `og:image`) with the new domain — `index.html`, `work.html`, `tr/index.html`,
   `tr/work.html`.

## Design notes

- **Type**: Instrument Serif for display, Instrument Sans for text, JetBrains Mono for data.
- **Colour**: one accent per theme — ember `#ff6b35` on near-black `#07070a`, deep ember on
  warm paper `#f6f4ef`. Cyan and violet are reserved for project accents.
- **Motion**: gated behind `.js` so content is always visible without JavaScript, and disabled
  under `prefers-reduced-motion`.
- **Artwork**: every project card draws a deterministic SVG pattern from a hash of its `id` —
  no image files, and a project's art never changes between visits.
- **Keyboard**: `⌘K` / `Ctrl+K` or `/` opens the command palette; `Esc` closes the drawer.
- **Turkish copy**: academic register, consistent terminology (urban complexity → *kentsel
  karmaşıklık*, figure plate → *figür plakası*, space syntax → *mekân dizimi*, agentic AI →
  *etmen tabanlı YZ*). Proper nouns (ORCID, DOI, journal titles, AESOP, MONACO, Ankara) are
  left untranslated.

## Licence

Text and images © Mustafa Raşit Şahin. Code may be reused with attribution.
