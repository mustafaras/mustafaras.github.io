# mustafaras.github.io

Personal research site of **Mustafa Raşit Şahin** — urban morphology, spatial complexity and
agentic AI. Live at **https://mustafaras.github.io/**.

Hand-written static HTML, CSS and vanilla JavaScript. No build step, no framework, no Jekyll
(`.nojekyll` is present), no cookies, no analytics.

---

## Structure

```
.
├── index.html              # front page: hero, focus, selected work, publications, toolbox, contact
├── work.html               # filterable archive of every project
├── 404.html                # custom not-found page
├── assets/
│   ├── css/main.css        # design system, layout, themes, responsive, print
│   ├── js/data.js          # ← ALL CONTENT LIVES HERE
│   ├── js/app.js           # rendering, palette, drawer, filters, theme
│   └── img/avatar.jpg      # portrait
├── .nojekyll               # serve files as-is (skip Jekyll)
└── README.md
```

## Editing content

Open `assets/js/data.js`. Every page reads from it; nothing else needs editing.

| Block          | What it controls                                                 |
| -------------- | ---------------------------------------------------------------- |
| `SITE`         | Name, e-mails, ORCID, social links, roles, keywords              |
| `PROJECTS`     | Project cards and the archive. `featured: true` → front page grid |
| `PUBLICATIONS` | The publication rows, newest first                               |
| `TOOLBOX`      | Method groups shown in the stack section                         |
| `FOCUS`        | The four focus cards (`icon`: `city`, `grid`, `agent`, `heart`)  |
| `RESEARCH`     | Open manuscripts shown under the toolbox                         |

A project entry:

```js
{
  id: "urban-growth-forecasting",         // used for deep links and generated artwork
  title: "Urban Growth Forecasting",
  category: "Urban AI",                   // becomes a filter chip on work.html
  lang: "Python",
  year: "2026",
  blurb: "One or two sentences for the card.",
  detail: "Longer paragraph shown in the project drawer.",
  tags: ["Reaction–diffusion", "Calibration"],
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
  title: "Urban complexity: Izmir's adaptive capacity through sub-fractal difference analysis",
  venue: "Environment and Planning B: Urban Analytics and City Science",
  type: "Journal",                        // Journal | Paper | Talk | Poster | Chapter
  doi: "https://doi.org/10.1177/23998083251379282"   // optional
}
```

### ORCID

The ORCID iD **0009-0001-4809-3950** is defined once in `data.js` (`SITE.orcid`) and linked
from the hero, the publications panel, the contact block and the footer. When a new work is
added to ORCID, add a matching row to `PUBLICATIONS` here — the ORCID record remains the
canonical list, this page is the readable view of it.

## Local preview

```powershell
python -m http.server 8123
```

Then open <http://localhost:8123/>. Opening `index.html` directly from disk also works,
because the data file is a plain script — no `fetch`, no modules, no CORS.

## Deploy

GitHub Pages publishes `main` from the repository root on every push:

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

4. Replace the absolute URLs in the `<head>` of each page (`canonical`, `og:url`, `og:image`)
   with the new domain.

## Design notes

- **Type**: Instrument Serif for display, Instrument Sans for text, JetBrains Mono for data.
- **Colour**: one accent per theme — ember `#ff6b35` on near-black `#07070a`, deep ember on
  warm paper `#f6f4ef`. Cyan and violet are reserved for project accents.
- **Motion**: gated behind `.js` so content is always visible without JavaScript, and disabled
  under `prefers-reduced-motion`.
- **Artwork**: every project card draws a deterministic SVG pattern from a hash of its `id` —
  no image files, and a project's art never changes between visits.
- **Keyboard**: `⌘K` / `Ctrl+K` or `/` opens the command palette; `Esc` closes the drawer.

## Licence

Text and images © Mustafa Raşit Şahin. Code may be reused with attribution.
