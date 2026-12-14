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
  chlA: String.raw`w=\cos(m\pi x)\cos(n\pi y)\pm\cos(n\pi x)\cos(m\pi y)`,
  chlB: String.raw`w=0\;\Rightarrow\;\text{nodal lines}`,
  minA: mins[0], minB: `${mins[6]},\\qquad ${mins[7]}`, minC: `${mins[2]},\\qquad ${mins[8]}`
});
const html = {};
for (const [k, tex] of Object.entries(TEX)) html[k] = katex.renderToString(tex, { displayMode: true, output: "htmlAndMathml", throwOnError: true, trust: false, strict: "error" });
const META = {};
/* the manuscript's own equation labels, made readable: \eqFormB → "eq. Form B", eq:class → "eq. class" */
const readable = l => "eq. " + (l.startsWith("\\eq") ? l.slice(3).replace(/([a-z])([A-Z])/g, "$1 $2") : l.replace(/^eq:/, "").replace(/-/g, " "));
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
