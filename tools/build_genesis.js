"use strict";
/* Builds assets/js/genesis.js — the opening film — from tools/genesis.src.js.
   Every equation is prerendered here with the same KaTeX 0.16.9 the formula
   sheet uses, from the same sources: tools/formulas.js (the formula sheet)
   and tools/build_hero.js (the homepage chapters). Nothing is retyped.
   The real city is embedded from tools/data/ankara.json (tools/fetch_city.py) when present.
   Usage: node tools/build_genesis.js            → assets/js/genesis.js
          node tools/build_genesis.js --synthetic → leaves the real city out (synthetic fallback)
          node tools/build_genesis.js --proto    → adds a replay pill, plays every visit */
const katex = require("./vendor/katex.min.js");
const fs = require("fs"), path = require("path");
const F = require("./formulas.js");
const src = fs.readFileSync(path.join(__dirname, "genesis.src.js"), "utf8");
const byId = Object.fromEntries(F.EQUATIONS.map(e => [e.id, e]));
const T = id => byId[id].tex;
const TEX = {
  planckLength: T("eq-planck-length"), bhEntropy: T("eq-bh-entropy"), hawking: T("eq-hawking"),
  einstein: T("eq-einstein"), geodesic: T("eq-geodesic"), ryuTakayanagi: T("eq-ryu-takayanagi"),
  formBase: T("eq-form-base"), invRaw: T("eq-inv-raw"), jacobi: T("eq-jacobi"), formA: T("eq-form-a"),
  class: T("eq-class"), moran: T("eq-moran"),
  box: String.raw`D_0=\lim_{\varepsilon\to 0}\frac{\log N(\varepsilon)}{\log(1/\varepsilon)}`,
  formB2: T("eq-form-b")
};
/* the homepage chapters' own TeX (tools/build_hero.js), verbatim pieces */
const HERO = fs.readFileSync(path.join(__dirname, "build_hero.js"), "utf8");
const piece = id => HERO.match(new RegExp(id + ": String\\.raw`([^`]*)`"))[1].split("|");
const drum = piece("drum"), mins = piece("minimal"), mob = piece("mobius"), tor = piece("torus");
Object.assign(TEX, {
  drumA: drum[0], drumB: drum[6], drumC: `${drum[3]},\\qquad ${drum[5]}`,
  mobA: mob[0], mobB: `${mob[3]},\\quad ${mob[4]},\\quad ${mob[5]}`, mobC: `${mob[6]},\\qquad ${mob[7]},\\quad ${mob[8]}`,
  torA: `${tor[0]},\\qquad ${tor[2]}`, torB: tor[6], torC: `${tor[7]},\\qquad ${tor[8]}`,
  /* standard definitions (Jacobian, Hessian): no source file holds them, so they are written here */
  jacA: String.raw`F:R^n\to R^m,\qquad J_{ij}=\frac{\partial F_i}{\partial x_j}`,
  jacB: String.raw`\det J\;\approx\;\frac{A'}{A}`,
  hesA: String.raw`H_{ij}=\frac{\partial^2 f}{\partial x_i\,\partial x_j}`,
  hesB: String.raw`H_f=J_{\nabla f}\qquad(f\in C^2)`,
  jacC: String.raw`\det J=\sigma_1\sigma_2`,
  phA: String.raw`\dot{x}=A\,x`,
  phB: String.raw`\lambda^2-\operatorname{tr}A\,\lambda+\det A=0`,
  kdA: String.raw`\hat f_h(x)=\frac{1}{n\,h^{2}}\sum_{i=1}^{n}K\!\left(\frac{x-x_i}{h}\right)`,
  kdB: String.raw`K(z)=\tfrac{1}{2\pi}\,e^{-|z|^{2}/2},\qquad h^{*}=\bar\sigma\,n^{-1/6}`,
  hfA: String.raw`P_{ij}=\frac{S_j^{\alpha}\,d_{ij}^{-\beta}}{\sum_{k}S_k^{\alpha}\,d_{ik}^{-\beta}}`,
  hfB: String.raw`E_j=\sum_i P_{ij}\,D_i`,
  lsA: String.raw`I_i=z_i\sum_{j}w_{ij}\,z_j`,
  lsB: String.raw`p_i=\frac{1+\#\{\,|I_i^{*}|\ge|I_i|\,\}}{1+99}`,
  lpA: String.raw`\nabla^2 f=\operatorname{tr}H_f=\lambda_1+\lambda_2`,
  lpB: String.raw`\frac{\partial u}{\partial t}=D\,\nabla^2 u`,
  dvA: String.raw`\nabla\cdot v=\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}`,
  dvB: String.raw`\nabla\times v=\frac{\partial v_y}{\partial x}-\frac{\partial v_x}{\partial y}`,
  rpA: String.raw`\hat K(r)=\frac{A}{n(n-1)}\sum_{i\neq j} I(d_{ij}\le r)`,
  rpB: String.raw`\hat L(r)=\sqrt{\hat K(r)/\pi},\qquad L(r)=r\ \text{under CSR}`,
  zfA: String.raw`S_r=S_1\,r^{-\zeta}`,
  zfB: String.raw`\log S_r=\log S_1-\zeta\,\log r`,
  krA: String.raw`\gamma(h)=\frac{1}{2N(h)}\sum_{d_{ij}\approx h}(z_i-z_j)^2`,
  krB: String.raw`\hat z(x_0)=\sum_i\lambda_i z_i,\qquad \sum_i\lambda_i=1`,
  pcA: String.raw`P_\infty(\theta)=\frac{|C_{\max}(\theta)|}{|\{x:\,u(x)>\theta\}|}`,
  pcB: String.raw`p_c\approx 0.5927\quad\text{(site percolation, square lattice)}`,
  dlA: String.raw`N(r)\propto r^{D},\qquad D=\frac{d\log N}{d\log r}`,
  dlB: String.raw`D_{\mathrm{DLA}}\approx 1.71\quad (d=2)`,
  cpA: String.raw`n_k=K^{\,k-1},\qquad K=3`,
  cpB: String.raw`d_{k+1}=\frac{d_k}{\sqrt{K}}`,
  acA: String.raw`A_i=\sum_j D_j\,e^{-\beta d_{ij}}`,
  acB: String.raw`T_{ij}=k\,\frac{P_i\,P_j}{d_{ij}^{\,2}}`,
  isA: String.raw`|\nabla T(x)|=\frac{1}{v(x)},\qquad T(x_0)=0`,
  isB: String.raw`A(\tau)=\left|\{x:\,T(x)\le\tau\}\right|`,
  chlA: String.raw`w=\cos(m\pi x)\cos(n\pi y)\pm\cos(n\pi x)\cos(m\pi y)`,
  chlB: String.raw`w=0\;\Rightarrow\;\text{nodal lines}`,
  minA: mins[0], minB: `${mins[6]},\\qquad ${mins[7]}`, minC: `${mins[2]},\\qquad ${mins[8]}`
});
const html = {};
for (const [k, tex] of Object.entries(TEX)) html[k] = katex.renderToString(tex, { displayMode: true, output: "htmlAndMathml", throwOnError: true, trust: false, strict: "error" });
const META = {};
/* the manuscript's own equation labels, made readable: \eqFormB → "eq. Form B", eq:class → "eq. class" */
const readable = l => "eq. " + (l.startsWith("\\eq") ? l.slice(3).replace(/([a-z])([A-Z])/g, "$1 $2") : l.replace(/^eq:/, "").replace(/[-_]/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase());
for (const e of F.EQUATIONS) META[e.id] = { title: F.LANGS.map(l => e.title[l]), src: `${F.REPOS[e.source.repo].label} · ${readable(e.source.label)}` };
/* the real cities (tools/fetch_city.py → tools/data/ankara.json, izmir.json); without them the film keeps its
   synthetic city. Ankara is read by scenes 13–19; İzmir only by the two-city comparison (grids, clusters, boxes). */
const readCity = (key, full) => {
  const p = path.join(__dirname, "data", key + ".json");
  if (!fs.existsSync(p) || process.argv.includes("--synthetic")) return null;
  const c = JSON.parse(fs.readFileSync(p, "utf8"));
  const o = { name: c.name, source: c.source, licence: c.licence, release: c.release, km: c.km, nx: c.nx, ny: c.ny, n: c.n, cca_m: c.cca_m, clusters: c.clusters, area: c.area, zipf: c.zipf, box: c.box };
  return full ? Object.assign(o, { count: c.count, pts: c.pts, crank: c.crank }) : o;
};
const CITY = readCity("ankara", true), CITY2 = CITY ? readCity("izmir", false) : null;
const proto = process.argv.includes("--proto");
const out = src.replaceAll("__PROTO__", proto ? "true" : "false").replace("__TEX__", JSON.stringify(html)).replace("__META__", JSON.stringify(META)).replace("__CITY__", JSON.stringify(CITY)).replace("__CITY2__", JSON.stringify(CITY2));
/* two files: genesis.js (the boot: replay button, deep links, the decision) is on every front page;
   genesis-film.js (everything else) is fetched only when the film will play */
const [boot, film] = out.split("/*@@FILM@@*/\n");
if (!film) throw new Error("split marker missing");
for (const [name, body] of [["genesis.js", boot], ["genesis-film.js", film]]) {
  const dest = path.join(__dirname, "..", "assets", "js", name);
  fs.writeFileSync(dest, body);
  console.log(path.relative(process.cwd(), dest), body.length, "bytes");
}
console.log(proto ? "(prototype)" : "", CITY ? `cities: ${[CITY, CITY2].filter(Boolean).map(c => `${c.name} ${c.n}`).join(", ")}` : "synthetic city");

/* ---------------- the film page: genesis.html, tr/genesis.html, de/genesis.html ----------------
   Every scene of the film as a section of a static page: its source, title, equations (the same prerendered
   KaTeX), note and a link that opens the film at that scene. The text is read from the film's own SCENES and
   ACTS (the real-data variants, which the build embeds), so the page and the film cannot drift apart. The page's
   chrome is the formula sheet's own (head, header, footer, scripts), with its addresses and titles changed. It is
   also the film's static alternative: it needs no WebGL and no script. */
{
  const LANGS = ["en", "tr", "de"];
  const STR = re => { const m = re.exec(src); if (!m) throw new Error("film page: not found " + re); return m[1]; };
  const L3RE = /L3\(\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)"\s*\)/;
  const unq = v => JSON.parse('"' + v + '"');
  const firstL3 = (chunk, key) => { const at = chunk.indexOf(key + ":"); if (at < 0) return null; const m = L3RE.exec(chunk.slice(at)); return m ? [unq(m[1]), unq(m[2]), unq(m[3])] : null; };
  const order = JSON.parse(STR(/const ORDER = (\[[^\]]*\]);/));
  const block = src.slice(src.indexOf("const SCENES = ["), src.indexOf("\n];", src.indexOf("const SCENES = [")));
  const chunks = {}; for (const part of block.split(/\n  \{ id: "/).slice(1)) chunks[part.slice(0, part.indexOf('"'))] = part;
  const actsSrc = src.slice(src.indexOf("const ACTS = ["), src.indexOf("\n];", src.indexOf("const ACTS = [")));
  const ACTS = [...actsSrc.matchAll(/from: "(\w+)", n: "(\w+)", name: \[([^\]]*)\], q: \[([^\]]*)\]/g)].map(m => ({ from: m[1], n: m[2], name: JSON.parse("[" + m[3] + "]"), q: JSON.parse("[" + m[4] + "]") }));
  const esc = v => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const T = {
    title: ["Genesis — the opening film", "Genesis — açılış filmi", "Genesis — der Eröffnungsfilm"],
    desc: ["Twenty-four scenes from the Planck length to Ankara and İzmir: every equation verbatim, every number computed live, real building footprints.", "Planck uzunluğundan Ankara ve İzmir'e yirmi dört sahne: her denklem aynen, her sayı canlı hesaplanır, gerçek bina tabanları.", "Vierundzwanzig Szenen von der Planck-Länge bis Ankara und İzmir: jede Gleichung wörtlich, jede Zahl live berechnet, reale Gebäudegrundrisse."],
    eyebrow: ["Instrument 01 · opening film", "Enstrüman 01 · açılış filmi", "Instrument 01 · Eröffnungsfilm"],
    lede: ["The film that opens the front page, scene by scene. It runs in the browser: the models are simulated, the statistics computed on the frame they describe, and the equations are the formula sheet's own. Synthetic inputs are labelled; Ankara and İzmir are real building footprints (Microsoft, ODbL).", "Ana sayfayı açan film, sahne sahne. Tarayıcıda çalışır: modeller simüle edilir, istatistikler anlattıkları karede hesaplanır, denklemler formül sayfasının kendisidir. Sentetik girdiler belirtilir; Ankara ve İzmir gerçek bina tabanlarıdır (Microsoft, ODbL).", "Der Film, der die Startseite eröffnet, Szene für Szene. Er läuft im Browser: die Modelle werden simuliert, die Statistik auf dem Bild berechnet, das sie beschreibt, die Gleichungen sind die des Formelblatts. Synthetische Eingaben sind gekennzeichnet; Ankara und İzmir sind reale Gebäudegrundrisse (Microsoft, ODbL)."],
    full: ["Play the full film", "Tam filmi oynat", "Ganzen Film abspielen"],
    open: ["Open in the film", "Filmde aç", "Im Film öffnen"],
    scenes: ["scenes", "sahne", "Szenen"]
  };
  const shell = lang => fs.readFileSync(path.join(__dirname, "..", lang === "en" ? "" : lang, "math.html"), "utf8");
  for (const [li, lang] of LANGS.entries()) {
    let page = shell(lang);
    const head = page.slice(0, page.indexOf('<main id="main">')), tail = page.slice(page.indexOf("</main>") + "</main>".length);
    const fix = h => h
      .replace(/\/math\.html"/g, '/genesis.html"')
      .replace(/(class="lang-opt" href="[^"]*?)math\.html"/g, '$1genesis.html"')
      .replace(/(<a href="math\.html") aria-current="page"/, "$1")
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(T.title[li])} — Mustafa Raşit Şahin</title>`)
      .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(T.desc[li])}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(T.title[li])}"`)
      .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(T.desc[li])}"`)
      .replace(/(alt" content="Mustafa Raşit Şahin — )[^"]*"/g, `$1${esc(T.title[li])}"`)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, "")
      /* the share card: a 1200×630 JPEG cut from the two-city poster, when present */
      .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"/g, (m, a) => fs.existsSync(path.join(__dirname, "..", "assets/img/genesis/og-genesis.jpg")) ? `${a}https://mustafaras.github.io/assets/img/genesis/og-genesis.jpg"` : m)
      .replace(/(<meta property="og:image:type" content=")[^"]*"/, (m, a) => fs.existsSync(path.join(__dirname, "..", "assets/img/genesis/og-genesis.jpg")) ? `${a}image/jpeg"` : m);
    let n = 0;
    const sections = ACTS.map((A, ai) => {
      const end = ai + 1 < ACTS.length ? order.indexOf(ACTS[ai + 1].from) : order.length;
      const items = order.slice(order.indexOf(A.from), end).map(id => {
        n++; const c = chunks[id] || "", eq = (/eq: "([^"]+)"/.exec(c) || [])[1], meta = eq ? META[eq] : null;
        const title = (firstL3(c, "title") || (meta ? meta.title : ["", "", ""]))[li], srcL = firstL3(c, "src"), srcS = (/src: "([^"]*)"/.exec(c) || [])[1];
        const lit = (/src: "([^"]*)" \+/.exec(c) || [])[1];
        const source = srcL ? (lit ? lit : "") + srcL[li] + ((/src: L3\([^\n]*?\)\s*\+\s*\(RC \? " · Ankara" : ""\)/.test(c)) ? " · Ankara" : "") : srcS || (meta ? meta.src : "");
        /* the Planck note is computed in the film (ℓ_P from ħ, G, c): the same value here */
        const lP = Math.sqrt(1.054571817e-34 * 6.6743e-11 / 2.99792458e8 ** 3), lPs = `${(lP / 1e-35).toFixed(3)} × 10⁻³⁵ m`;
        const note = id === "planck" ? [`= ${lPs} · computed from ħ, G, c`, `= ${lPs} · ħ, G, c’den hesaplandı`, `= ${lPs} · aus ħ, G, c berechnet`][li] : (firstL3(c, "note") || ["", "", ""])[li], tex = (/tex: \[([^\]]*)\]/.exec(c) || [, ""])[1].split(",").map(k => k.trim().replace(/"/g, "")).filter(Boolean);
        /* the poster frame, when tools/qa/posters has made one (assets/img/genesis/NN-id.webp) */
        const poster = `assets/img/genesis/${String(n).padStart(2, "0")}-${id}.webp`, hasP = fs.existsSync(path.join(__dirname, "..", poster));
        return `      <li class="gn-scene" id="${id}">
        ${hasP ? `<img class="gn-poster" src="${lang === "en" ? "" : "../"}${poster}" width="960" height="600" loading="lazy" decoding="async" alt="${esc(title)}">` : ""}
        <p class="gn-src"><span>${String(n).padStart(2, "0")}</span> ${esc(source)}</p>
        <h3>${esc(title)}</h3>
        <div class="gn-eq">${tex.map(k => html[k] || "").join("")}</div>
        ${note ? `<p class="gn-note">${esc(note)}</p>` : ""}
        <a class="gn-open" href="index.html#genesis=${id}">${T.open[li]} →</a>
      </li>`;
      }).join("\n");
      return `  <section class="gn-act" id="act-${A.n.toLowerCase()}">
    <header class="gn-acth"><p>${A.n}</p><h2>${esc(A.name[li])}</h2><p class="gn-q">${esc(A.q[li])}</p></header>
    <ol class="gn-list">
${items}
    </ol>
  </section>`;
    }).join("\n");
    const main = `<main id="main" class="gn-page">
  <section class="gn-hero container">
    <p class="gn-eyebrow">${T.eyebrow[li]}</p>
    <h1 class="gn-h1">Genesis</h1>
    <p class="gn-lede">${esc(T.lede[li])}</p>
    <p class="gn-cta"><a class="gn-btn" href="index.html?genesis">${T.full[li]} · ${order.length} ${T.scenes[li]}</a></p>
  </section>
  <div class="container gn-body">
${sections}
  </div>
</main>`;
    const css = `<link rel="stylesheet" href="${lang === "en" ? "" : "../"}assets/css/genesis-page.css?v=2">\n`;
    page = fix(head).replace("</head>", css + "</head>") + main + fix(tail);
    const dest = path.join(__dirname, "..", lang === "en" ? "" : lang, "genesis.html");
    fs.writeFileSync(dest, page);
    console.log(path.relative(process.cwd(), dest), page.length, "bytes,", n, "scenes");
  }
}
