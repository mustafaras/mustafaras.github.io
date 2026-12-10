# mustafaras.github.io

Personal site — plain HTML, CSS and vanilla JavaScript. No build step, no framework,
no npm install. Push a file, GitHub Pages serves it.

## Live

https://mustafaras.github.io

## Structure

```
index.html            home: hero, focus, featured work, research, contact
work.html             full filterable project archive
404.html              custom not-found page
assets/css/main.css    all styling, design tokens, dark/light themes
assets/js/data.js      ← edit this to change content (projects, research, focus, links)
assets/js/app.js       rendering, filters, theme, reveal animations
assets/img/avatar.jpg  portrait
```

## Editing content

Almost everything lives in `assets/js/data.js`:

- `SITE` — name, email, GitHub, LinkedIn, location
- `PROJECTS` — one object per project: `title`, `category`, `lang`, `year`, `blurb`,
  `tags`, `repo`, `demo` (leave `""` for repo-only), `featured`, `accent`
  (`ember` / `cyan` / `violet`)
- `RESEARCH` — manuscripts and studies
- `FOCUS` — the four "What I build" cards

Adding a project = appending one object. Nothing else needs to change; the home page
shows `featured: true` entries, `work.html` shows all of them and builds the filter
chips from the `category` values automatically.

## Design system

- Dark by default, light theme via the header toggle (persisted in `localStorage`,
  respects `prefers-color-scheme` on first visit).
- Palette: ember `#ff7a45`, cyan `#6fe3e1`, violet `#b39dff` on near-black `#08080a`.
- Type: Instrument Serif (display) + Instrument Sans (UI) + JetBrains Mono (meta).
- Accessibility: skip link, focus rings, `aria-pressed` filters, live result count,
  reduced-motion support, 68px touch targets.

## Local preview

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly via `file://` also works — no fetch calls are used.

## Deploying

The repository is named `<user>.github.io`, so GitHub Pages serves the root of the
default branch automatically:

1. Push to `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.

Or from the CLI:

```powershell
gh api --method POST repos/mustafaras/mustafaras.github.io/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

`.nojekyll` disables Jekyll so files and folders starting with `_` are served as-is.

## Custom domain

A GitHub username cannot contain dots, so `m.rst.s.github.io` is not possible — the
free address is `mustafaras.github.io`. For a dotted address, buy a domain and point it
at Pages:

1. Settings → Pages → Custom domain → `mrsts.dev` (or whatever you own).
2. At your DNS provider: `A` records to `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153` (or a `CNAME` for `www` → `mustafaras.github.io`).
3. Enable *Enforce HTTPS* once the certificate is issued.
