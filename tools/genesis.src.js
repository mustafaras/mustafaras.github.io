/* genesis.js — the opening film for mustafaras.github.io.
   A modal <dialog> over the untouched homepage. The film runs through the
   author's own formula corpus (horizon atlas → urban manuscript → fractal
   papers) and hands over to the live hero: the name condenses onto the
   real h1, Form B lands on the hero's own Form B, the spark lands on the
   brand dot, and the frame turns over in tiles onto the page. Nothing in the page's DOM or
   styles is written; positions are only read.
   Honesty: every equation is the formula sheet's own LaTeX; every number on
   screen is a physical constant, a model parameter, or computed from the
   frame it describes. Synthetic inputs are labelled as synthetic. */
(() => {
"use strict";
const html = document.documentElement;
const PROTO = __PROTO__;
const done = () => html.classList.add("genesis-done");

const LANG = Math.max(0, ["en", "tr", "de"].indexOf(html.lang));
const L3 = (en, tr, de) => [en, tr, de][LANG];
const probe = document.createElement("canvas").getContext("webgl2");
const capable = !!(probe && probe.getExtension("EXT_color_buffer_float")) && !!window.HTMLDialogElement;

/* ---------------- the magic replay button ----------------
   Lives in the header next to the theme toggle on the three front pages.
   A press casts a burst of sparks and a wave of the current ground across
   the page, then the page reopens with the film in whatever theme is on. */
function replay(btn, scene) {
  if (document.getElementById("genesis") || html.classList.contains("genesis-casting")) return;
  html.classList.add("genesis-casting");
  try { sessionStorage.removeItem("genesis-seen"); } catch (e) {}
  const r = btn ? btn.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const x = r.left + r.width / 2, y = r.top + r.height / 2, d = 2.1 * Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const warp = document.createElement("div"); warp.className = "genesis-warp";
  warp.style.cssText = `left:${x}px;top:${y}px;--d:${d}px`;
  const burst = document.createElement("div"); burst.className = "genesis-burst";
  burst.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${x}px;top:${y}px;--a:${(i / 14 * 360 + Math.random() * 18).toFixed(1)}deg;--r:${(46 + Math.random() * 46).toFixed(0)}px;--s:${(.6 + Math.random() * .9).toFixed(2)}"></i>`).join("");
  document.body.append(warp, burst);
  if (btn) btn.classList.add("is-casting");
  requestAnimationFrame(() => requestAnimationFrame(() => warp.classList.add("go")));
  /* the site's cross-document view transition would race the film's modal dialog on the next page: skip it */
  addEventListener("pageswap", e => { if (e.viewTransition) e.viewTransition.skipTransition(); }, { once: true });
  const url = new URL(location.href); url.hash = ""; url.searchParams.delete("genesis");
  const q = url.search ? url.search + "&genesis" : "?genesis";
  setTimeout(() => location.assign(url.pathname + q + (scene ? "#genesis=" + scene : "")), still ? 40 : 760);
}
function mountMagic() {
  const host = document.querySelector(".nav-actions");
  if (!host || host.querySelector(".genesis-magic")) return;
  /* without WebGL2 the button opens the film page, the film's static version */
  const label = capable ? L3("Replay the opening film", "Açılış filmini yeniden oynat", "Eröffnungsfilm erneut abspielen") : L3("The opening film, scene by scene", "Açılış filmi, sahne sahne", "Der Eröffnungsfilm, Szene für Szene");
  const b = document.createElement("button");
  b.type = "button"; b.className = "icon-btn genesis-magic"; b.setAttribute("aria-label", label); b.title = label;
  b.innerHTML = `<span class="gm-halo" aria-hidden="true"></span><span class="gm-ring" aria-hidden="true"></span><i class="gm-orbit" aria-hidden="true"><b></b></i>
<svg viewBox="0 0 24 24" aria-hidden="true"><path class="gm-star" d="M12 3l1.85 5.65L19.5 10.5l-5.65 1.85L12 18l-1.85-5.65L4.5 10.5l5.65-1.85z"/><path class="gm-mini" d="M18.6 15.2l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/><path class="gm-mini b" d="M5.4 15.6l.45 1.3 1.3.45-1.3.45-.45 1.3-.45-1.3-1.3-.45 1.3-.45z"/></svg>`;
  b.addEventListener("click", () => capable ? replay(b) : location.assign("genesis.html"));
  host.insertBefore(b, host.querySelector(".theme-toggle"));
}
mountMagic();
/* #genesis typed into the address bar on the same page casts the same spell */
/* #genesis=<scene> (e.g. #genesis=lisa) opens the film at that scene; while the film plays it jumps there */
const deepOf = h => { const m = /^#genesis(?:=([a-z]+))?$/.exec(h || ""); return m ? (m[1] || "") : null; };
let onDeep = null;
addEventListener("hashchange", () => { const d = deepOf(location.hash); if (d === null) return; if (onDeep) onDeep(d); else replay(document.querySelector(".genesis-magic"), d); });

let seen = false;
try { seen = sessionStorage.getItem("genesis-seen") === "1"; } catch (e) {}
const force = PROTO || /[?&#]genesis\b/.test(location.href);
const DEEP = deepOf(location.hash);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* autoplay respects reduced motion; a replay the reader asked for does not need to */
if ((seen && !force) || (reduced && !force) || !capable) { done(); return; }
/* the film opens a modal dialog at once: an incoming cross-document view transition is skipped, not aborted */
addEventListener("pagereveal", e => { if (e.viewTransition) e.viewTransition.skipTransition(); }, { once: true });
if (force) {
  html.classList.add("genesis-force");
  try { const u = new URL(location.href); u.searchParams.delete("genesis"); if (deepOf(u.hash) !== null) u.hash = ""; history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {}
}

/* the film itself is a second file, fetched only now that it will play */
window.__genesis = { DEEP, setDeep: f => { onDeep = f; }, replay: scene => replay(document.querySelector(".genesis-magic"), scene) };
{ const me = document.currentScript, sc = document.createElement("script");
  sc.src = me && me.src ? me.src.replace(/genesis\.js(\?|$)/, "genesis-film.js$1") : "assets/js/genesis-film.js";
  sc.onerror = done; document.head.appendChild(sc); }
})();
/*@@FILM@@*/
(() => {
"use strict";
const html = document.documentElement;
const PROTO = __PROTO__;
const TEX = __TEX__;
const META = __META__;
const CITY = __CITY__;   /* the real city (tools/data/ankara.json) or null */
const CITY2 = __CITY2__; /* the second city for the comparison (tools/data/izmir.json) or null */
const done = () => html.classList.add("genesis-done");
const LANG = Math.max(0, ["en", "tr", "de"].indexOf(html.lang));
const L3 = (en, tr, de) => [en, tr, de][LANG];
const G0 = window.__genesis || { DEEP: null, setDeep: () => {} }, DEEP = G0.DEEP;
let onDeep = null; const setDeep = f => { onDeep = f; G0.setDeep(f); };
const qs = new URLSearchParams(location.search);
const AT = parseFloat(qs.get("gxat"));

/* ---------------- timeline (s) ---------------- */
const T = {
  planck: 0, horizon: 2.2, einstein: 5.4, rt: 8.8, base: 11.8, drum: 14.8, chl: 18.1, minimal: 24.5, mobius: 26.3, torus: 28.1,
  jac: 30.0, phase: 33.3, hes: 36.6, kde: 40.4, rip: 44.2, krig: 48.0, zipf: 51.8, perc: 55.6, cities: 59.4, dla: 63.2,
  huff: 67.0, cpt: 70.8, acc: 74.6, iso: 78.4, lap: 82.2, div: 86.0, lisa: 89.8, cls: 93.6,
  fractal: 101.6, m0: 103.8, m1: 104.8, formb: 105.3, r1: 106.7, c0: 107.0, fly: 108.4, flip0: 109.5, spk0: 108.5, spk1: 109.45,
  sweep0: 110.5, sweep1: 111.3, end: 111.7
};

/* ---------------- the acts: five movements of the film (also the film page's sections) ---------------- */
const ACTS = [
  { from: "planck", n: "I", name: ["Cosmos", "Kozmos", "Kosmos"], q: ["How small can space be?", "Uzay ne kadar küçük olabilir?", "Wie klein kann Raum sein?"] },
  { from: "base", n: "II", name: ["Form", "Form", "Form"], q: ["How does a form grow?", "Bir form nasıl büyür?", "Wie wächst eine Form?"] },
  { from: "jac", n: "III", name: ["Fields", "Alanlar", "Felder"], q: ["How does a map stretch and flow?", "Bir harita nasıl gerilir ve akar?", "Wie dehnt und strömt eine Karte?"] },
  { from: "hes", n: "IV", name: ["City · measure", "Kent · ölçü", "Stadt · Maß"], q: ["How is a city measured?", "Bir kent nasıl ölçülür?", "Wie misst man eine Stadt?"] },
  { from: "huff", n: "V", name: ["City · reach", "Kent · erişim", "Stadt · Reichweite"], q: ["How do people and places reach each other?", "İnsanlar ve yerler birbirine nasıl ulaşır?", "Wie erreichen sich Menschen und Orte?"] },
  { from: "fractal", n: "VI", name: ["Coda", "Koda", "Coda"], q: ["Measured, then signed", "Ölçülür, sonra imzalanır", "Gemessen, dann signiert"] }
];

/* ---------------- easing & helpers ---------------- */
function bezier(x1, y1, x2, y2) {
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const it = 1 - t, cx = 3*x1*t*it*it + 3*x2*t*t*it + t*t*t - x;
      if (Math.abs(cx) < 1e-5) break;
      const dx = 3*x1*it*it + 6*(x2 - x1)*t*it + 3*(1 - x2)*t*t;
      t = Math.min(1, Math.max(0, t - cx / (dx || 1e-6)));
    }
    const it = 1 - t;
    return 3*y1*t*it*it + 3*y2*t*t*it + t*t*t;
  };
}
const sci = bezier(.16, 1, .3, 1), inout = bezier(.65, 0, .35, 1), meas = bezier(.33, 1, .68, 1), flight = bezier(.7, 0, .18, 1);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const up = (t, a, d) => inout(span(t, a, a + d)), down = (t, a, d) => 1 - inout(span(t, a, a + d));
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = rng(1955);
const SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sciFmt = (x, d = 2) => { if (!isFinite(x) || x === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / 10 ** e; return `${m.toFixed(d)} × 10${String(e).split("").map(c => SUP[c]).join("")}`; };

/* ---------------- physical constants (CODATA 2018) ---------------- */
const HB = 1.054571817e-34, G = 6.6743e-11, C = 2.99792458e8, KB = 1.380649e-23, MSUN = 1.98847e30;
const LP = Math.sqrt(HB * G / C ** 3);
const TH = M => HB * C ** 3 / (8 * Math.PI * G * M * KB);
const RSm = M => 2 * G * M / C ** 2;
const SBH = M => 4 * Math.PI * RSm(M) ** 2 / (4 * LP * LP);
const massAt = t => 10 ** (1.3 * inout(span(t, T.horizon + .3, T.einstein - .2)));     /* 1 → 20 M☉ */

/* ---------------- DOM ---------------- */
const dlg = document.createElement("dialog");
dlg.id = "genesis";
dlg.setAttribute("aria-label", L3("Opening sequence", "Açılış sekansı", "Eröffnungssequenz"));
dlg.innerHTML = `
<div class="gx-stage">
  <canvas class="gx-gl"></canvas><canvas class="gx-fx"></canvas>
  <div class="gx-hud" aria-hidden="true">
    <i class="gx-mk a"></i><i class="gx-mk b"></i><i class="gx-mk c"></i><i class="gx-mk d"></i>
    <i class="gx-cross x"></i><i class="gx-cross y"></i>
    <div class="gx-tl"><b>MRS · Instrument 01</b><span class="gx-phase"></span></div>
    <div class="gx-tr"><span class="gx-clock"></span><span class="gx-scale"></span><span class="gx-honest"></span><span class="gx-credit"></span></div>
    <div class="gx-params"></div>
    <div class="gx-bl"></div>
    <div class="gx-coord"><span class="gx-lat"></span> · <span class="gx-lon"></span><small class="gx-coord-note"></small></div>
  </div>
</div>
<div class="gx-eq" aria-live="off"></div>
<p class="gx-sr" aria-live="polite" aria-atomic="true"></p>
<i class="gx-lb t" aria-hidden="true"></i><i class="gx-lb b" aria-hidden="true"></i>
<div class="gx-act" aria-hidden="true"><b></b><span></span></div>
<div class="gx-card" aria-hidden="true"><p class="gx-k">MRS · Instrument 01</p><h2>Genesis</h2><p class="gx-s"></p><p class="gx-by"></p></div>
<div class="gx-exp" role="group" hidden><label><span class="gx-exp-n"></span><output class="gx-exp-v"></output></label><input type="range" min="0" max="1000" step="1"><p class="gx-exp-h"></p></div>
<div class="gx-menu" role="dialog" aria-modal="false" aria-label="${L3("Chapters", "Bölümler", "Kapitel")}" hidden><div class="gx-menu-in"><header><h2>${L3("Chapters", "Bölümler", "Kapitel")}</h2><a class="gx-page" href="genesis.html">${L3("All scenes as a page", "Tüm sahneler bir sayfada", "Alle Szenen als Seite")}</a><button type="button" class="gx-copy">${L3("Copy link to this scene", "Bu sahnenin bağlantısını kopyala", "Link zu dieser Szene kopieren")}</button><button type="button" class="gx-x" aria-label="${L3("Close", "Kapat", "Schließen")}">×</button></header><ol></ol></div></div>
<div class="gx-help" role="dialog" aria-modal="false" aria-label="${L3("Keyboard shortcuts", "Klavye kısayolları", "Tastenkürzel")}" hidden><div class="gx-help-in"><h2>${L3("Keyboard shortcuts", "Klavye kısayolları", "Tastenkürzel")}</h2><dl></dl><p class="gx-text"><a href="genesis.html">${L3("Read every scene as text", "Her sahneyi metin olarak oku", "Jede Szene als Text lesen")} →</a></p><p>${L3("Drag to turn the camera · scroll to move through the film", "Kamerayı döndürmek için sürükleyin · filmde ilerlemek için kaydırın", "Ziehen dreht die Kamera · Scrollen bewegt durch den Film")}</p></div></div>
<nav class="gx-end" aria-label="${L3("Sources", "Kaynaklar", "Quellen")}"></nav>
<canvas class="gx-top"></canvas>
<div class="gx-spark"></div>
<div class="gx-ctl">
  <div class="gx-theme" role="group" aria-label="${L3("Theme", "Tema", "Farbschema")}">${["light", "dark", "forge"].map(k => `<button type="button" data-t="${k}">${{ light: L3("Light", "Açık", "Hell"), dark: L3("Dark", "Koyu", "Dunkel"), forge: L3("Doomsday", "Doomsday", "Doomsday") }[k]}</button>`).join("")}</div>
  <div class="gx-tp" role="group" aria-label="${L3("Playback", "Oynatma", "Wiedergabe")}">
    <button class="gx-play" type="button" aria-label="${L3("Pause", "Duraklat", "Pause")}" title="${L3("Pause / play · space", "Duraklat / oynat · boşluk", "Pause / Wiedergabe · Leertaste")}"><svg viewBox="0 0 12 12" aria-hidden="true"><path class="gx-i-pause" d="M3 2h2v8H3zM7 2h2v8H7z"/><path class="gx-i-play" d="M3 1.5v9l7.5-4.5z"/></svg></button>
    <button class="gx-mode" type="button" aria-pressed="false" title="${L3("Scroll to move through the film · ← → jump scenes", "Filmde kaydırarak ilerle · ← → sahne atla", "Durch den Film scrollen · ← → Szenen springen")}">${L3("Scroll", "Kaydır", "Scrollen")}</button>
    <button class="gx-chap" type="button" aria-haspopup="dialog" aria-expanded="false" title="${L3("Chapters · c", "Bölümler · c", "Kapitel · c")}" aria-label="${L3("Chapters", "Bölümler", "Kapitel")}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z"/></svg></button>
    <button class="gx-snd" type="button" aria-pressed="false" title="${L3("Sound · m", "Ses · m", "Ton · m")}"><svg viewBox="0 0 14 12" aria-hidden="true"><path d="M1 4h3l4-3v10L4 8H1z"/><path class="gx-i-wave" d="M10 3.5c1.2 1.4 1.2 3.6 0 5M11.8 1.8c2.2 2.4 2.2 6 0 8.4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></button>
  </div>
  <button class="gx-skip" type="button">${L3("Skip intro", "Girişi geç", "Intro überspringen")}<kbd>esc</kbd></button>
</div>`;
const $ = s => dlg.querySelector(s);
const card = $(".gx-card"), endCard = $(".gx-end"), lbs = [...dlg.querySelectorAll(".gx-lb")];
const stage = $(".gx-stage"), cv = $(".gx-gl"), fx = $(".gx-fx"), top = $(".gx-top"), hud = $(".gx-hud"), eqbox = $(".gx-eq"), spark = $(".gx-spark"), skipBtn = $(".gx-skip");

/* ---------------- palette, read live from the site's own tokens ---------------- */
const pc = document.createElement("canvas").getContext("2d");
const rgbOf = s => { pc.fillStyle = "#000"; pc.fillStyle = s.trim() || "#000"; const v = pc.fillStyle; if (v[0] === "#") return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)); return v.match(/[\d.]+/g).slice(0, 3).map(Number); };
let PAL;
function readPalette() {
  const cs = getComputedStyle(html), g = n => cs.getPropertyValue(n);
  const bg = rgbOf(g("--bg")), lum = (bg[0] * .2126 + bg[1] * .7152 + bg[2] * .0722) / 255;
  const paper = lum > .5 ? 1 : 0;
  const ink = rgbOf(g("--ink")), sig = rgbOf(g("--signal")), cyan = rgbOf(g("--cyan") || "#5fd8d4");
  const copper = rgbOf(g("--copper") || g("--signal"));
  PAL = {
    bg, ink, ink3: rgbOf(g("--ink-3")), a: sig, b: paper ? copper.map(v => v * .7) : copper.map((v, i) => lerp(v, [255, 205, 150][i], .5)),
    hot: paper ? ink : ink.map((v, i) => lerp(v, [255, 244, 226][i], .5)), cool: cyan, paper, glow: paper ? 0 : .8,
    css: { sig: g("--signal").trim(), ink: g("--ink").trim(), ink3: g("--ink-3").trim(), rule: g("--rule-strong").trim(), bg: g("--bg").trim(), cool: g("--cyan").trim() }
  };
}
readPalette();
new MutationObserver(readPalette).observe(html, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
const n3 = c => c.map(v => v / 255);
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

/* ---------------- theme: switchable while the film plays ---------------- */
const THEMES = ["light", "dark", "forge"];
function setTheme(th) {
  const btn = document.querySelector(".theme-toggle");
  for (let i = 0; i < 3 && btn && html.getAttribute("data-theme") !== th; i++) btn.click();
  if (html.getAttribute("data-theme") !== th) {   /* fallback, same effect as the site's applyTheme */
    html.setAttribute("data-theme", th);
    try { localStorage.setItem("mrs-theme", th); } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", { light: "#f6f4ef", dark: "#07070a", forge: "#0b1f16" }[th]);
  }
}
function markTheme() { const cur = html.getAttribute("data-theme") || "dark"; dlg.querySelectorAll(".gx-theme [data-t]").forEach(b => { b.classList.toggle("cur", b.dataset.t === cur); b.setAttribute("aria-pressed", String(b.dataset.t === cur)); }); }
dlg.querySelectorAll(".gx-theme [data-t]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); setTheme(b.dataset.t); }));
dlg.addEventListener("keydown", e => { if ((e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopPropagation(); const cur = html.getAttribute("data-theme") || "dark"; setTheme(THEMES[(THEMES.indexOf(cur) + 1) % 3]); } });
new MutationObserver(markTheme).observe(html, { attributes: true, attributeFilter: ["data-theme"] });
markTheme();

/* ---------------- open ---------------- */
document.body.appendChild(dlg);
dlg.addEventListener("cancel", e => { e.preventDefault(); if (typeof closeOverlays === "function" && closeOverlays()) return; skip(); });
/* if the browser closes the dialog itself (its close-watcher can skip the cancel event), finish the hand-off anyway */
dlg.addEventListener("close", () => { if (closed) return; try { dlg.showModal(); } catch (e) {} skip(); });
skipBtn.addEventListener("click", skip);
/* ?gxposter: the frame alone, without HUD, equations, plate or controls (the film page's poster frames) */
const POSTER = qs.has("gxposter"); if (POSTER) dlg.classList.add("gx-poster");
dlg.tabIndex = -1;
dlg.showModal();
dlg.focus();
html.classList.add("genesis-on");
$(".gx-honest").textContent = L3("equations verbatim from the formula sheet, the homepage chapters and standard definitions · synthetic fields labelled", "denklemler formül sayfasından, ana sayfa bölümlerinden ve standart tanımlardan aynen · sentetik alanlar belirtilmiştir", "Gleichungen wörtlich aus Formelblatt, Startseiten-Kapiteln und Standarddefinitionen · synthetische Felder gekennzeichnet") + (CITY ? (CITY2 ? L3(" · Ankara, İzmir: real building footprints", " · Ankara, İzmir: gerçek bina tabanları", " · Ankara, İzmir: reale Gebäudegrundrisse") : L3(" · Ankara: real building footprints", " · Ankara: gerçek bina tabanları", " · Ankara: reale Gebäudegrundrisse")) : "");
{ const h1 = document.querySelector(".hero h1"), nm = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : "";
  queueMicrotask(() => { const NSC = ORDER.length; card.querySelector(".gx-s").textContent = L3(`From the Planck length to the city · ${NSC} scenes, computed live`, `Planck uzunluğundan kente · canlı hesaplanan ${NSC} sahne`, `Von der Planck-Länge zur Stadt · ${NSC} Szenen, live berechnet`); });   /* ORDER is defined further down */
  card.querySelector(".gx-by").textContent = nm;
  const ln = (href, txt, sub) => `<a href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}><b>${txt}</b><small>${sub}</small></a>`;
  endCard.innerHTML = `<p>${L3("Sources", "Kaynaklar", "Quellen")}</p>` + ln("math.html", L3("Formula sheet", "Formül sayfası", "Formelblatt"), L3("every equation, verbatim", "her denklem, aynen", "jede Gleichung, wörtlich"))
    + ln("work.html", L3("Papers & projects", "Makaleler ve projeler", "Artikel & Projekte"), L3("urban manuscript · fractal papers", "kent makalesi · fraktal makaleler", "Stadtmanuskript · Fraktalartikel"))
    + ln("https://github.com/mustafaras/horizon-quantum-gravity-atlas", L3("Horizon atlas", "Ufuk atlası", "Horizont-Atlas"), "GitHub")
    + (CITY ? ln("https://github.com/microsoft/GlobalMLBuildingFootprints", L3("Building footprints", "Bina tabanları", "Gebäudegrundrisse"), "© Microsoft · ODbL 1.0") : ""); }
if (CITY) $(".gx-credit").textContent = `${[CITY, CITY2].filter(Boolean).map(c => `${c.name} · ${c.n.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])}`).join(" · ")} ${L3("buildings", "bina", "Gebäude")} · © Microsoft · ${CITY.source} · ${CITY.licence}`;
done();

const VW = innerWidth, VH = innerHeight, ASPECT = VW / VH;
addEventListener("resize", () => { if (Math.abs(innerWidth - VW) > 40 || Math.abs(innerHeight - VH) > 40) skip(); });
const DPR = Math.min(devicePixelRatio || 1, 1.5), FDPR = Math.min(devicePixelRatio || 1, 2);
cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR);
for (const c of [fx, top]) { c.width = Math.round(VW * FDPR); c.height = Math.round(VH * FDPR); }
const g = fx.getContext("2d"); g.scale(FDPR, FDPR);
const gt = top.getContext("2d"); gt.scale(FDPR, FDPR);

/* ---------------- WebGL2 ---------------- */
const gl = cv.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
gl.getExtension("EXT_color_buffer_float");
const FLIN = !!gl.getExtension("OES_texture_float_linear");
const EXT = 1.3;
const SH = 460, SW = Math.min(980, Math.round(SH * ASPECT)), SA = SW / SH;
const UH = 160, UW = Math.round(UH * SA);
const AH = 80, AW = Math.round(AH * SA);

function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function prog(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, shader(gl.VERTEX_SHADER, vs)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace("[0]", "")] = gl.getUniformLocation(p, a.name); }
  return { p, u };
}
const J0GLSL = `float J0(float x){ float s = 0.; for (int i = 0; i < 16; i++) s += cos(x*sin((float(i) + .5)*.19634954)); return s/16.; }`;
const QUAD_VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
/* Jacobian: F(P) = P + k G(P, t);  Hessian: f = flat min + sharp max + sharp min (a saddle between) */
const JHGLSL = `
vec2 Gm(vec2 P, float t){ return vec2(.17*sin(2.3*P.y + .6*t)*cos(1.5*P.x), .17*sin(2.0*P.x - .5*t)*cos(1.3*P.y)); }
mat2 dG(vec2 P, float t){
  float a = 2.3*P.y + .6*t, b = 2.0*P.x - .5*t;
  return mat2(-.17*1.5*sin(a)*sin(1.5*P.x), .17*2.0*cos(b)*cos(1.3*P.y),     /* column 0: ∂/∂x */
              .17*2.3*cos(a)*cos(1.5*P.x), -.17*1.3*sin(b)*sin(1.3*P.y));    /* column 1: ∂/∂y */
}
float detJ(vec2 P, float k, float t){ mat2 J = mat2(1.) + k*dG(P, t); return J[0][0]*J[1][1] - J[1][0]*J[0][1]; }
/* Chladni figure on a square: w = cos(mπx)cos(nπy) ± cos(nπx)cos(mπy); two modes cross-fade (M = m, n, ±1, weight) */
float chlS(vec2 Q, vec4 M){ float a = 3.14159265; return cos(M.x*a*Q.x)*cos(M.y*a*Q.y) + M.z*cos(M.y*a*Q.x)*cos(M.x*a*Q.y); }
float chlW(vec2 Q, float t){ return chA.w*chlS(Q, chA)*cos((1.6 + .55*length(chA.xy))*t) + chB.w*chlS(Q, chB)*cos((1.6 + .55*length(chB.xy))*t + 1.); }
/* tiles pop up with a slight overshoot (ease-out-back) */
float pop(float x){ x = clamp(x, 0., 1.); float y = x - 1.; return 1. + 2.70158*y*y*y + 1.70158*y*y; }`;
const COMMON = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
/* barrier field B(x,y): a river-like band east of the centre (synthetic) */
float Bf(vec2 uv, float sa){ vec2 q = (uv-.5)*vec2(sa,1.); float d = q.x - (.2 + .28*q.y); return exp(-d*d/.0009) * smoothstep(.46, .3, abs(q.y)); }`;

/* the urban manuscript's governing equation, explicit Euler on the unit square:
   ∂u/∂t = D∇²u + r u(1−u) + κ A(1−u) − β ∇·(u∇A) − λ B u */
const FORM_FS = `#version 300 es
precision highp float;
uniform sampler2D s, aT; uniform vec2 px; uniform float sa, D, R, kap, beta, lam; uniform vec4 seed;
in vec2 uv; out vec4 o;
${COMMON}
void main(){
  float u = texture(s, uv).x;
  float ue = texture(s, uv+vec2(px.x,0.)).x, uw = texture(s, uv-vec2(px.x,0.)).x, un = texture(s, uv+vec2(0.,px.y)).x, us = texture(s, uv-vec2(0.,px.y)).x;
  float A = texture(aT, uv).x;
  float ae = texture(aT, uv+vec2(px.x,0.)).x, aw = texture(aT, uv-vec2(px.x,0.)).x, an = texture(aT, uv+vec2(0.,px.y)).x, as_ = texture(aT, uv-vec2(0.,px.y)).x;
  float div = .25*((ue-uw)*(ae-aw) + (un-us)*(an-as_)) + u*(ae+aw+an+as_-4.*A);
  float As = A > .06 ? A : 0.;   /* synthetic A has compact support */
  float du = D*(ue+uw+un+us-4.*u) + R*u*(1.-u) + kap*As*(1.-u) - beta*div - lam*Bf(uv, sa)*u;
  u = clamp(u + du, 0., 1.);
  u = u < .002 ? 0. : u;          /* numerical floor */
  if (seed.w > 0. && length((uv-seed.xy)*vec2(sa,1.)) < seed.z) u = max(u, .95);
  o = vec4(u, 0., 0., 1.);
}`;

/* Gray–Scott street fabric, confined to the urbanised area u > ½ */
const GS_FS = `#version 300 es
precision highp float;
uniform sampler2D s; uniform vec2 px; uniform float sa; uniform vec3 wave; uniform float lanes[5];
in vec2 uv; out vec4 o;
${COMMON}
void main(){
  vec2 c = texture(s, uv).xy;
  vec2 l = -c
    + .2 *(texture(s,uv+vec2(px.x,0.)).xy + texture(s,uv-vec2(px.x,0.)).xy + texture(s,uv+vec2(0.,px.y)).xy + texture(s,uv-vec2(0.,px.y)).xy)
    + .05*(texture(s,uv+px).xy + texture(s,uv-px).xy + texture(s,uv+vec2(px.x,-px.y)).xy + texture(s,uv+vec2(-px.x,px.y)).xy);
  vec2 qd = (uv-.5)*vec2(sa,1.);
  float rr = length(qd), ang = atan(qd.y, qd.x), corr = 0., lane = 0.;
  for (int i = 0; i < 5; i++) {
    float d = abs(mod(ang - lanes[i] + 3.14159265, 6.2831853) - 3.14159265) * rr;
    corr = max(corr, exp(-d*d/.00025));
    lane = max(lane, exp(-d*d/.0011));
  }
  /* a dense coral core thins into replicating spots at the fringe */
  float k = smoothstep(.10, .42, rr);
  float F = mix(.0545, .0367, k), K = mix(.0620, .0649, k);
  float u = c.x, v = c.y, q = u*v*v;
  u += .78*l.x - q + F*(1.-u);
  v += .39*l.y + q - (F+K)*v;
  /* urban envelope: irregular core, five corridors, satellite towns; the countryside decays */
  float lobe = .27 + .05*sin(3.*ang + 1.3) + .035*sin(5.*ang + 4.1) + .02*sin(9.*ang + 2.);
  vec2 sc = qd*13.; vec2 si = floor(sc);
  float town = step(.86, hash(si + 19.)) * step(length(fract(sc) - .5 + (vec2(hash(si+1.), hash(si+2.)) - .5)*.3), .17 + .12*hash(si+5.));
  float inside = max(max(step(rr, lobe), step(.2, lane)*step(.12, rr)), town);
  v *= 1. - .05*(1. - inside);
  if (wave.z > 0. && rr < wave.x && rr > wave.x - wave.y) {
    vec2 cell = floor(uv/px), blk = floor(cell/8.);
    float dens = .1 + .9*exp(-rr*rr/.03) + .8*corr + .5*town;
    vec2 c0 = blk*8. + 4. + (vec2(hash(blk+3.1), hash(blk+7.7)) - .5)*4.;
    if (hash(blk) < dens && length(cell - c0) < 1.7) { u = .5; v = .5; }
  }
  o = vec4(clamp(u,0.,1.), clamp(v,0.,1.), 0., 1.);
}`;

/* the city's tower height at a mesh coordinate: used by the vertex shader and by the shadow march */
const CITY_GLSL = `
float cityH(vec2 p){
  vec2 g1 = p*vec2(TX, TY), ci = floor(g1);
  bool split = hash(ci + 11.) > .55;
  vec2 gs = split ? g1*2. : g1, cell = floor(gs), f = fract(gs);
  vec4 k = texture(kT, (cell + .5)/(split ? vec2(TX, TY)*2. : vec2(TX, TY)));
  float hc = hash(cell + (split ? 71. : 13.));
  float lot = step(.1, f.x)*step(f.x, .9)*step(.1, f.y)*step(f.y, .9);
  float H = k.w*(.04 + .34*pow(hc, 2.6));
  float tier = step(.32, f.x)*step(f.x, .68)*step(.32, f.y)*step(f.y, .68)*step(.55, hc);
  float H0 = (H + tier*H*.55)*lot;
  /* building types, changed block by block in a wave from the centre (cty): each block sinks and rises again as
     the next type — a slab across the lot, a perimeter block round a courtyard, then a podium with a tower. The
     wave leaves a gradient: podium towers at the core, courtyards around it, slabs outside */
  if (cty > 0.) {
    vec2 cc = (cell + .5)/(split ? vec2(TX, TY)*2. : vec2(TX, TY)), Pc = vec2((cc.x*2. - 1.)*ext*sa, (cc.y*2. - 1.)*ext);
    float ph = clamp(cty - length(Pc)*.62 - hash(cell + 5.)*.3, 0., 2.999), ty = floor(ph), fr = fract(ph);
    /* a block sinks and rises at each change; once it is the last type (the podium tower) it stays up */
    float amp = ph <= 0. ? 1. : (ty > 1.5 && fr > .5) ? clamp((fr - .5)*7., 0., 1.) : clamp(min(fr, 1. - fr)*7., 0., 1.);
    bool sw = hash(cell + 9.) > .5; vec2 g = sw ? f.yx : f;
    float slab = step(.1, g.x)*step(g.x, .9)*step(.36, g.y)*step(g.y, .64)*(H*.62 + .02);
    float ring = lot*(1. - step(.3, f.x)*step(f.x, .7)*step(.3, f.y)*step(f.y, .7))*(H*.42 + .016);
    float pod = lot*(H*.22 + .012) + step(.38, f.x)*step(f.x, .62)*step(.38, f.y)*step(f.y, .62)*(H*1.7 + .05);
    float cur = ty < .5 ? (fr < .5 ? H0 : slab) : ty < 1.5 ? (fr < .5 ? slab : ring) : (fr < .5 ? ring : pod);
    if (ph <= 0.) cur = H0;
    H0 = cur*amp;
  }
  H0 = k.x < .25 ? -.045*lot : H0;
  return H0*k.y;
}`;
const MESH_VS = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 p; uniform sampler2D s, uT, aT, kT, lfT; uniform mat4 mvp; uniform float sa, ext, hgt, wS, wUh, wT, wB, wK, wC, rs, TX, TY;
uniform float wD, DX, DY, Da, dtime, a1, a2, a3, a4, wJ, wL, jk, jt, JX, JY, HX, HY, wF, wCh, rJ, rF, rCh, chT, chS, CX, CY; uniform vec4 Aph, chA, chB;
uniform float mzP, MZX, MZY, cty;
out vec2 uv; out vec3 wp; out float depth; out float vw; out float vin; out vec4 mzv;
float MZL = 0.; vec2 PORIG;
${JHGLSL}
${J0GLSL}
${COMMON}
${CITY_GLSL}
float funnel(float r){ return (2.*sqrt(rs*max(r-rs,0.)) - .62)*.85; }
void body(vec2 p){
  uv = p;
  vec2 P = vec2((p.x*2.-1.)*ext*sa, (p.y*2.-1.)*ext);
  float h = funnel(length(P))*wS + texture(uT, p).x*.16*wUh + texture(aT, p).x*.34*wT - Bf(p, sa)*.13*wB
          + smoothstep(.08,.38,texture(s, p).y)*hgt*wC;
  if (wK > 0.) h += cityH(p)*wK;
  vw = 0.; vin = 0.;
  if (wD > 0.) {
    vec2 tc = (floor(p*vec2(DX, DY)) + .5)/vec2(DX, DY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float r = length(Pc)/Da;
    if (r < 1.) {
      vin = 1.;
      vw = (a1*J0(2.4048*r)*cos(2.4048*.9*dtime) + a2*J0(5.5201*r)*cos(5.5201*.9*dtime + 1.3) + a3*J0(8.6537*r)*cos(8.6537*.9*dtime + 2.6) + a4*J0(11.7915*r)*cos(11.7915*.9*dtime + 3.9)) / max(.6*(a1 + a2 + a3 + a4), 1.);
      h += vw*.3*wD + .02*wD;
    }
  }
  vec2 Pm = P;
  /* every landscape rises tile by tile in a wave from the centre */
  vec2 tcL = (floor(p*vec2(HX, HY)) + .5)/vec2(HX, HY), PcL = vec2((tcL.x*2.-1.)*ext*sa, (tcL.y*2.-1.)*ext);
  float rL = length(PcL)*1.1;
  #define RISE(T_) clamp(((T_) - rL)/.7, 0., 1.)
  if (wJ > 0.) {
    /* the grid is carried by F; each tile stands at log det J: stretch rises, squeeze sinks */
    vec2 tc = (floor(p*vec2(JX, JY)) + .5)/vec2(JX, JY), Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    Pm = P + wJ*jk*Gm(P, jt);
    float r = pop(((rJ) - length(Pc)*1.1)/.7);
    h += wJ*(clamp(log(max(detJ(Pc, jk, jt), .05)), -.5, .5)*.42 + .015)*r;
  }
  if (wF > 0.) {
    /* the phase portrait: each tile stands at the speed |A x| */
    vec2 v = vec2(Aph.x*PcL.x + Aph.y*PcL.y, Aph.z*PcL.x + Aph.w*PcL.y);
    float r = pop(RISE(rF));
    h += wF*(.26*tanh(length(v)*.32) + .012)*r;
  }
  if (wL > 0.) {
    /* scenes 13–17: the tile heights are computed per tile on the CPU and arrive as a small texture */
    h += wL*texture(lfT, tcL).x;
  }
  if (wCh > 0.) {
    /* the square plate: standing modes as height, nodal sand slightly raised */
    vec2 tcC = (floor(p*vec2(CX, CY)) + .5)/vec2(CX, CY), Q = vec2((tcC.x*2.-1.)*ext*sa, (tcC.y*2.-1.)*ext)/.82;
    if (max(abs(Q.x), abs(Q.y)) < 1.) {
      vec2 Q1 = Q*.5 + .5;
      float w = chlW(Q1, chT);
      float r = pop(RISE(rCh));
      h += wCh*(w*.11 + (1. - smoothstep(.06, .2, abs(w)))*.035*chS + .015)*r;
    }
  }
  h += MZL;
  /* the mosaic reads a tile at its centre but every vertex keeps its own place: the tile stands as a block with
     straight walls, it never collapses to a point (which drew long triangles to its neighbours) */
  Pm += vec2((PORIG.x - p.x)*2.*ext*sa, (PORIG.y - p.y)*2.*ext);
  wp = vec3(Pm.x, h, Pm.y);
  gl_Position = mvp*vec4(wp, 1.);
  depth = gl_Position.w;
}
/* the scene change as a 3D mosaic: a wave travels out from the centre; inside its crest every tile is read at its
   own centre (so the relief, colour and all, becomes square blocks) and lifted like a key, then settles into the
   new scene's surface */
void main(){
  vec2 q = p; mzv = vec4(0.); MZM = 0.; PORIG = p;
  if (mzP > 0. && mzP < 1.) {
    vec2 cell = floor(p*vec2(MZX, MZY)), tc = (cell + .5)/vec2(MZX, MZY);
    vec2 Pc = vec2((tc.x*2. - 1.)*ext*sa, (tc.y*2. - 1.)*ext);
    float z = clamp((mzP*2.1 - length(Pc)*.6 - hash(cell)*.05)/.5, 0., 1.), crest = sin(3.14159265*z);
    /* all or nothing: a tile inside the crest is read at its centre, so it stands as one clean block (never a sliver
       or a spike); the tile changes scene at the top of its rise, hidden while it is lifted */
    q = crest > .03 ? tc : p;
    MZM = step(.5, z);
    MZL = crest*(.07 + .025*hash(cell + 3.7));
    mzv = vec4(fract(p*vec2(MZX, MZY)), crest, MZM);
  }
  body(q);
}`;

const MESH_FS = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D s, uT, aT, kT, lfT, lcT; uniform float sa, tilt, grid, gridN, paper, time, hgt;
uniform float wP, wS, wR, wU, wT, wB, wK, wC, pr, rs, Rd, TX, TY, sweep, wD, DX, DY, Da, wJ, wL, jk, jt, JX, JY, HX, HY, ext, wF, wCh, chT, chS, CX, CY;
uniform vec4 Aph, chA, chB; uniform float sunA, shQ, fogS, cty;
uniform vec3 bg, ink, ca, cb, hot, cool;
in vec2 uv; in vec3 wp; in float depth; in float vw; in float vin; in vec4 mzv; out vec4 o;
${COMMON}
${JHGLSL}
${CITY_GLSL}
float iso(float v, float L, float w){ return 1. - smoothstep(0., w, abs(v - L) / max(fwidth(v), 1e-4)); }
float bands(float f, float w){ return 1. - smoothstep(0., w, abs(fract(f) - .5) / max(fwidth(f), 1e-4)); }
float atanh_(float x){ return .5*log((1.+x)/(1.-x)); }
void main(){
  vec3 Ld = normalize(vec3(-.55,.62,-.55));
  vec3 n = normalize(cross(dFdx(wp), dFdy(wp))); if (n.y < 0.) n = -n;
  float lam = clamp(dot(n, Ld), 0., 1.);
  float shade = mix(1., .3 + 1.*lam, tilt);
  vec2 P = wp.xz; float r = length(P);
  vec3 em = vec3(0.); float inkA = 0.;
  /* Planck lattice: a foam of cells around the seed */
  if (wP > 0.) {
    float f = sin(P.x*95. + time*.6)*sin(P.y*95. - time*.5);
    float env = exp(-r*r/(pr*pr));
    float l = bands(f*1.4 + 2., .9)*env;
    em += mix(ca, hot, env)*l*.75*wP + ca*.05*env*wP; inkA += l*.7*wP;
  }
  /* potential well on the Schwarzschild sheet */
  if (wS > 0.) {
    float sS = rs/(r + .03), I = min(sS, 1.)*.6, l = bands(sS*6., .9), gA = .3 + .7*min(I*1.5, 1.);
    em += (ca*.09*I + mix(ca, hot, I)*l*gA)*wS*shade; inkA += (.08*I + .75*l*gA)*wS;
  }
  /* Poincaré disk: rings of equal hyperbolic distance and radial geodesics */
  if (wR > 0.) {
    float q = r/Rd;
    if (q < 1.) {
      float rho = 2.*atanh_(min(q, .995));
      float l = bands(rho*2.2 + .5, .9)*(1. - smoothstep(.97, 1., q));
      float sp = bands(atan(P.y, P.x)*12./6.2831853 + .5, .9)*.55*smoothstep(.05, .25, q);
      em += (ca*(.012 + .025*q) + mix(ca, hot, .3)*(l*.5 + sp*.28))*wR; inkA += (l*.6 + sp*.3)*wR;
    }
    float edge = 1. - smoothstep(0., 1.6, abs(r - Rd)/max(fwidth(r), 1e-4));
    em += hot*edge*.6*wR; inkA += edge*wR;
  }
  /* the development potential A: a lit landscape drawn in ridge-lines; the Jacobi sweep crosses it */
  if (wT > 0.) {
    float A = texture(aT, uv).x;
    float rl = bands(P.y*30. + .5, .8);
    float hyp = smoothstep(.04, 1., A);
    vec3 land = mix(cb*.6, hot, hyp);
    float sw = sweep >= 0. ? exp(-pow((uv.x - sweep)*36., 2.)) : 0.;
    em += (ca*.03*shade + land*rl*(.14 + .8*hyp)*(.45 + .75*lam) + mix(ca, hot, .5)*sw*.6*(.35 + lam))*wT;
    inkA += (.04 + .7*rl*(.25 + .75*hyp) + .5*sw)*wT;
  }
  /* the density u of the governing form: engraved alone, glowing settlements on the landscape */
  if (wU > 0.) {
    float u = texture(uT, uv).x;
    float l = bands(u*6., .9)*step(.015, u), front = iso(u, .5, 1.3);
    em += (ca*(.045 + .2*wT)*u*shade + mix(ca, hot, u)*l*.75*(1. - .55*wT) + hot*front*.95*wT)*wU;
    inkA += (.08*u + .7*l*(1. - .5*wT) + .7*front*wT)*wU;
  }
  /* the barrier B, carved into the landscape as a valley */
  if (wB > 0.) {
    float B = Bf(uv, sa);
    em += cool*(B*.18*(.35 + lam) + bands(B*4., .9)*step(.06, B)*.28)*wB; inkA += B*.35*wB;
  }
  /* the circular membrane: hundreds of columns carrying w = Σ Aₙ J₀(kₙr) cos(ωₙt) */
  if (wD > 0.) {
    vec2 g2 = uv*vec2(DX, DY), f = fract(g2);
    float tile = smoothstep(0., .14, f.x)*smoothstep(1., .86, f.x)*smoothstep(0., .14, f.y)*smoothstep(1., .86, f.y);
    float a = abs(vw), node = 1. - smoothstep(.02, .09, a);
    vec3 cc = vw > 0. ? mix(ca, hot, smoothstep(.25, .9, a)) : mix(cool*.7, cool, smoothstep(.25, .9, a));
    float lit = .3 + .95*lam;
    em += (cc*(.1 + .6*a)*lit*tile*(1. - .85*node) + ink*.05*node*tile + cc*.06*(1. - tile)*a)*vin*wD;
    inkA += ((.12 + .6*a)*tile*(1. - .7*node) + .1)*vin*wD;
    float rim = 1. - smoothstep(0., 1.6, abs(length(P) - Da)/max(fwidth(length(P)), 1e-4));
    em += hot*rim*.5*wD; inkA += rim*.6*wD;
  }
  /* the Jacobian: tiles of the source grid, carried by F, coloured by det J (stretch ember, squeeze cool) */
  if (wJ > 0.) {
    vec2 g2 = uv*vec2(JX, JY), f = fract(g2), tc = (floor(g2) + .5)/vec2(JX, JY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    float lg = log(max(detJ(Pc, jk, jt), .05)), e = clamp(lg*3.2, -1., 1.);
    vec2 Ps = vec2((uv.x*2.-1.)*ext*sa, (uv.y*2.-1.)*ext);
    float lgs = log(max(detJ(Ps, jk, jt), .05));
    float one = iso(lgs, 0., 1.3)*smoothstep(.05, .3, jk), cnt = bands(lgs*14. + .5, .9)*.5;
    vec3 cc = e > 0. ? mix(ink*.3, ca, .3 + .7*e) : mix(ink*.3, cool, .3 - .7*e);
    float lit = smoothstep(.03, .3, abs(e));
    em += (cc*(.025 + .5*abs(e)*lit)*(.35 + .9*lam)*tile + hot*(one*.8 + cnt*.18) + mix(ca, hot, .5)*(1. - tile)*.05)*wJ;
    inkA += ((.12 + .55*abs(e)*lit)*tile + one*.8 + cnt*.25 + .12*(1. - tile))*wJ;
  }
  /* scenes 13–17: tile colour and glow from the CPU (rgb, intensity); contours from a bilinear read of the scaled field */
  if (wL > 0.) {
    vec2 g2 = uv*vec2(HX, HY), f = fract(g2), tc = (floor(g2) + .5)/vec2(HX, HY);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    vec4 Lc = texture(lcT, tc), Lf = texture(lfT, uv);
    float cont = bands(Lf.y + .5, .9)*Lf.z, ao = texture(lfT, tc).w;
    float lit = smoothstep(.03, .35, Lc.a), occ = 1. - .55*ao;
    /* cast shadows: march towards the light over the tile heights; a taller tile in the way shades this one */
    if (shQ > 0. && tilt > .05) {
      vec2 dir = normalize(Ld.xz); float rise = Ld.y/length(Ld.xz), sh = 0.;
      for (int k = 1; k <= 12; k++) {
        float d = float(k)*.035; vec2 q = wp.xz + dir*d, qu = vec2(q.x/(ext*sa), q.y/ext)*.5 + .5;
        if (qu.x < 0. || qu.x > 1. || qu.y < 0. || qu.y > 1.) break;
        float hq = texture(lfT, (floor(qu*vec2(HX, HY)) + .5)/vec2(HX, HY)).x*wL;
        sh = max(sh, smoothstep(.0, .03, hq - (wp.y + d*rise))*(1. - float(k)/14.));
      }
      occ *= 1. - .5*sh*tilt;
    }
    em += (Lc.rgb*(.025 + .6*Lc.a*lit)*(.35 + .9*lam)*tile*occ + Lc.rgb*(1. - tile)*.05 + hot*cont*.22)*wL;
    inkA += ((.12 + .55*Lc.a*lit)*tile + .3*cont + .12*(1. - tile) + .18*ao*tile)*wL;
  }
  /* the phase portrait of x' = A x: speed as height, colour by flow (out ember, in cool, around white) */
  if (wF > 0.) {
    vec2 g2 = uv*vec2(HX, HY), f = fract(g2), tc = (floor(g2) + .5)/vec2(HX, HY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    vec2 v = vec2(Aph.x*Pc.x + Aph.y*Pc.y, Aph.z*Pc.x + Aph.w*Pc.y);
    float sp = length(v), rad = dot(v, Pc)/(sp*length(Pc) + 1e-4);
    vec3 cc = rad > .25 ? mix(hot, ca, smoothstep(.25, .9, rad)) : (rad < -.25 ? mix(hot, cool, smoothstep(.25, .9, -rad)) : hot*.6);
    float mag = 1. - exp(-sp/1.8);
    vec2 vw_ = vec2(Aph.x*wp.x + Aph.y*wp.z, Aph.z*wp.x + Aph.w*wp.z);
    float cnt = bands(length(vw_)*5. + .5, .9)*.45;
    em += (cc*(.03 + .36*mag)*(.35 + .8*lam)*tile + hot*cnt*.18 + mix(ca, hot, .5)*(1. - tile)*.04)*wF;
    inkA += ((.1 + .55*mag)*tile + cnt*.25 + .1*(1. - tile))*wF;
  }
  /* the Chladni plate: modes in ember and cool, sand glowing on the nodal lines */
  if (wCh > 0.) {
    vec2 g2 = uv*vec2(CX, CY), f = fract(g2), tc = (floor(g2) + .5)/vec2(CX, CY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext), Q = Pc/.82;
    if (max(abs(Q.x), abs(Q.y)) < 1.) {
      vec2 Q1 = Q*.5 + .5;
      float w = chlW(Q1, chT);
      float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
      float a = clamp(abs(w)/1.4, 0., 1.), sand = (1. - smoothstep(.06, .2, abs(w)))*(.25 + .75*chS);
      vec3 cc = w > 0. ? mix(ink*.25, ca, .3 + .7*a) : mix(ink*.25, cool, .3 + .7*a);
      em += (cc*(.03 + .45*a)*(.35 + .9*lam)*tile*(1. - sand) + hot*sand*(.45 + .3*lam)*tile)*wCh;
      inkA += ((.12 + .5*a)*(1. - sand) + sand*.85)*tile*wCh;
    }
    vec2 Qw = wp.xz/.82; float edge = 1. - smoothstep(0., 1.6, abs(max(abs(Qw.x), abs(Qw.y)) - 1.)*.82/max(fwidth(wp.x), 1e-4));
    em += hot*edge*.5*wCh; inkA += edge*.6*wCh;
  }
  /* three classes of change, built as a city: roofs carry the class, windows burn in its colour */
  if (wK > 0.) {
    vec2 g1 = uv*vec2(TX, TY), ci = floor(g1);
    bool split = hash(ci + 11.) > .55;
    vec2 gs = split ? g1*2. : g1, cell = floor(gs);
    vec4 kq = texture(kT, (cell + .5)/(split ? vec2(TX, TY)*2. : vec2(TX, TY)));
    vec3 cq = kq.x < .25 ? cool : (kq.x > .75 ? mix(ca, hot, .25) : mix(cb, ink, .3)*.75);
    float wall = 1. - smoothstep(.35, .6, n.y), roof = smoothstep(.75, .95, n.y)*step(.004, wp.y);
    float along = abs(n.x) > abs(n.z) ? P.y : P.x;
    vec2 wg = vec2(along*95., wp.y*85.), wf = fract(wg);
    float win = step(.3, wf.x)*step(wf.x, .7)*step(.32, wf.y)*step(wf.y, .72)*step(.68, hash(floor(wg) + cell*7.13));
    /* a low sun walks round the city: march towards it over the tower heights */
    float sh = 0.;
    if (shQ > 0.) {
      vec3 Ls = normalize(vec3(cos(sunA), .58, sin(sunA)));
      for (int i = 1; i <= 22; i++) { vec3 q = wp + Ls*(float(i)*.0105); vec2 qu = (q.xz/vec2(ext*sa, ext))*.5 + .5; if (cityH(qu)*wK > q.y + .003) { sh = 1.; break; } }
    }
    float lit_ = 1. - .66*sh*shQ;
    em += (cq*win*wall*.55 + (cq*roof*(.16 + .45*lam) + cq*wall*(.03 + .05*lam))*lit_)*kq.y*wK;
    inkA += (win*wall*.7 + roof*.45 + .1 + .22*sh*shQ)*kq.y*wK;
  }
  if (false) {
    vec2 g2 = uv*vec2(TX, TY), f = fract(g2);
    vec4 k = texture(kT, (floor(g2) + .5)/vec2(TX, TY));
    float tile = smoothstep(0., .12, f.x)*smoothstep(1., .88, f.x)*smoothstep(0., .12, f.y)*smoothstep(1., .88, f.y);
    bool act = k.x < .25 || k.x > .75;
    vec3 cc = k.x < .25 ? cool : (k.x > .75 ? mix(ca, hot, .25) : ink*.5);
    float a_ = act ? 1. : .16;
    em += cc*(a_*.4*(.25 + .95*lam)*tile + .08*a_*(1. - tile))*k.y*wK;
    inkA += (a_*.65*tile + .15)*k.y*wK;
  }
  /* street fabric */
  if (wC > 0.) {
    float v = texture(s, uv).y, Ic = smoothstep(.08, .36, v);
    float l1 = iso(v, .10, .9), l2 = iso(v, .18, .9), l3 = iso(v, .26, 1.), core = smoothstep(.31, .37, v);
    vec3 emC = ca*.05*Ic*shade + ca*.42*l1 + mix(ca, cb, .5)*.6*l2 + hot*.7*l3 + hot*.28*core*shade;
    em += emC*mix(1., .7 + .5*lam, tilt)*wC; inkA += clamp(.10*Ic + .35*l1 + .6*l2 + .9*l3 + .5*core, 0., 1.)*wC;
  }
  float mx = max(max(em.r, em.g), max(em.b, 1e-3));
  vec3 inkCol = mix(ink, em/mx*.55, .6);
  vec3 c = mix(bg + em, mix(bg, inkCol, clamp(inkA*1.7, 0., .95)), paper);
  vec2 gg = abs(fract(wp.xz*gridN - .5) - .5) / fwidth(wp.xz*gridN);
  float grl = (1. - min(min(gg.x, gg.y), 1.))*grid*(1. + 1.6*wS*exp(-r*r/.06));
  c = mix(c, mix(bg + ink*.55, ink, paper), grl);
  /* the scene-change mosaic: calm blocks with a shaded groove between them and a thin lit bevel on top */
  if (mzv.z > .03) {
    vec2 f = mzv.xy; float ed = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y));
    float groove = 1. - smoothstep(.015, .05, ed), rim = smoothstep(.04, .06, ed)*(1. - smoothstep(.06, .1, ed));
    vec3 face = c*(1. + .08*mzv.z*(1. - paper));
    face = mix(face, mix(face, ink, .35), rim*.35*mzv.z);
    c = mix(c, mix(face, mix(bg, c, .35), groove), smoothstep(0., .3, mzv.z));
  }
  float fog = smoothstep(3.*fogS, 5.6*fogS, depth)*tilt;
  vec2 e = smoothstep(0., .07, uv)*smoothstep(1., .93, uv);
  o = vec4(mix(bg, c, e.x*e.y*(1. - fog*.92)), 1.);
}`;

/* the minimal-surface lattice: X_α = C cos α + S sin α, catenoid (α = π/2) → helicoid (α = 0) */
const SURF_VS = `#version 300 es
precision highp float;
in vec2 p; uniform mat4 mvp; uniform float alpha, m1, m2, spin, lift, grow;
out vec2 par; out vec3 wp; out float csgn; out float edge; out float depth;
vec3 rotX(vec3 w, float a){ float c = cos(a), s = sin(a); return vec3(w.x, c*w.y - s*w.z, s*w.y + c*w.z); }
void main(){
  /* minimal: X_α = C cos α + S sin α */
  float u0 = (p.x*2. - 1.)*3.14159265, v0 = (p.y*2. - 1.)*1.45, ca_ = cos(alpha), sa_ = sin(alpha);
  vec3 Xm = vec3(ca_*sinh(v0)*sin(u0) + sa_*cosh(v0)*cos(u0), -ca_*sinh(v0)*cos(u0) + sa_*cosh(v0)*sin(u0), u0*ca_ + v0*sa_);
  vec3 Pm = vec3(Xm.x, Xm.z, Xm.y)*.19;
  float cm = 2.*pow(1./pow(cosh(v0), 4.), .55) - 1.;
  /* Möbius: ρ = R + v cos(u/2), z = v sin(u/2), R = 1, w = .45 */
  float u = p.x*6.2831853, v = (p.y*2. - 1.)*.45, rho = 1. + v*cos(u*.5);
  vec3 Pb = rotX(vec3(rho*cos(u), v*sin(u*.5), rho*sin(u))*.52, .35);
  float cb_ = clamp(sin(u*.5)*v/.45*1.4, -1., 1.);
  /* torus: ρ = R + r cos v, z = r sin v, R = 1, r = .42 */
  float vt = (p.y*2. - 1.)*3.14159265, rt = 1. + .42*cos(vt);
  vec3 Pt = rotX(vec3(rt*cos(u), .42*sin(vt), rt*sin(u))*.46, .62);
  float Kt = cos(vt)/(.42*(1. + .42*cos(vt)));
  float ct = Kt > 0. ? clamp(Kt/1.677, 0., 1.) : -clamp(-Kt/4.105, 0., 1.);
  vec3 w = mix(mix(Pm, Pb, m1), Pt, m2)*grow;
  float c = cos(spin), s = sin(spin); w.xz = vec2(c*w.x - s*w.z, s*w.x + c*w.z);
  w.y += lift;
  csgn = mix(mix(cm, cb_, m1), ct, m2);
  edge = smoothstep(.94, 1., abs(p.y*2. - 1.))*(1. - m2);
  par = p; wp = w;
  gl_Position = mvp*vec4(w, 1.); depth = gl_Position.w;
}`;
const SURF_FS = `#version 300 es
precision highp float;
uniform vec3 bg, ink, ca, hot, cool; uniform float paper, fade;
in vec2 par; in vec3 wp; in float csgn; in float edge; in float depth; out vec4 o;
void main(){
  vec2 f = fract(vec2(par.x*64., par.y*24.));
  if (edge < .5 && (f.x < .1 || f.x > .9 || f.y < .13 || f.y > .87)) discard;
  vec3 n = normalize(cross(dFdx(wp), dFdy(wp)));
  float lam = abs(dot(n, normalize(vec3(-.5, .75, -.4)))), spec = pow(lam, 18.);
  float zero = 1. - smoothstep(.0, .12, abs(csgn));
  vec3 col = csgn > 0. ? mix(ca*.8, ca, csgn) : mix(cool*.7, cool, -csgn);
  col = mix(col, hot, zero*.45);
  vec3 lit = col*(.14 + .7*lam) + hot*spec*.45 + hot*edge*.8;
  vec3 c = mix(bg + lit*fade, mix(bg, mix(ink, ca, max(csgn, 0.)*.75), (.3 + .6*lam)*fade), paper);
  o = vec4(c, 1.);
}`;
/* the hand-off: the frame breaks into tiles that turn over in a wave from the city's centre */
/* the hand-off to the page: the last frame is pushed gently towards the viewer while a soft iris opens from the
   centre of the relief onto the untouched page; a faint signal rim rides the opening's edge */
const REVEAL_FS = `#version 300 es
precision highp float;
uniform sampler2D s; uniform vec2 org; uniform float k, asp, paper; uniform vec3 sig;
in vec2 uv; out vec4 o;
void main(){
  float e = k*k*(3. - 2.*k);
  vec2 z = org + (uv - org)/(1. + .09*e);
  float d = length((uv - org)*vec2(asp, 1.)), R = mix(-.1, 2.05, pow(k, 1.3)), f = .26;
  float m = smoothstep(R - f, R, d);
  vec3 c = texture(s, z).rgb;
  float ring = exp(-pow((d - R + f*.3)/.03, 2.))*(1. - k)*mix(.5, .28, paper);
  float a = m*(1. - smoothstep(.92, 1., k));
  o = vec4((c*(1. - .15*e) + sig*ring)*a, a);
}`;

const DOWN_FS = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec3 bg; in vec2 uv; out vec4 o;
void main(){ o = vec4(max(texture(s, uv).rgb - bg, 0.), 1.); }`;
const BLUR_FS = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec2 dir; in vec2 uv; out vec4 o;
void main(){ vec3 c = texture(s, uv).rgb*.227 + (texture(s, uv+dir*1.385).rgb + texture(s, uv-dir*1.385).rgb)*.316 + (texture(s, uv+dir*3.231).rgb + texture(s, uv-dir*3.231).rgb)*.07; o = vec4(c, 1.); }`;
const COMP_FS = `#version 300 es
precision highp float;
uniform sampler2D s, b1, b2; uniform vec3 bg; uniform float glow, time, paper, dof, focus, grade, tm, gon; uniform vec2 px;
in vec2 uv; out vec4 o;
/* ACES filmic curve (Narkowicz fit), normalised so that white stays white */
vec3 aces(vec3 x){ return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
/* per-theme grade: the ACES shoulder rolls off what the bloom pushes past white (mid-tones are left as drawn),
   then a light split tone, a gentle S-curve and saturation */
vec3 gradeC(vec3 c){
  /* hue-preserving: the curve acts on the largest channel, with white at 2 (bloom headroom), and only past ~0.85 */
  const float E = 1.6;
  float mc = max(max(c.r, c.g), max(c.b, 1e-4)), fm = aces(vec3(mc*E)).x/aces(vec3(2.*E)).x;
  vec3 t = c*mix(1., fm/mc, tm*smoothstep(.85, 1.6, mc));
  float l = dot(t, vec3(.2126, .7152, .0722));
  vec3 sh = grade < .5 ? vec3(-.005, .001, .009) : grade < 1.5 ? vec3(.005, .002, -.004) : vec3(-.003, .006, .002);
  vec3 hi = grade < .5 ? vec3(.012, .004, -.008) : grade < 1.5 ? vec3(.002, 0., -.005) : vec3(.014, .004, -.010);
  t += sh*(1. - smoothstep(0., .45, l)) + hi*smoothstep(.5, 1., l);
  vec3 s_ = clamp(t, 0., 1.); t = mix(t, s_*s_*(3. - 2.*s_), grade > .5 && grade < 1.5 ? .04 : .09);
  return mix(vec3(dot(t, vec3(.2126, .7152, .0722))), t, grade > .5 && grade < 1.5 ? .97 : 1.04);
}
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time)*43758.5453); }
float h0(vec2 p){ return fract(sin(dot(p, vec2(41.37,289.13)))*15731.743); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h0(i), h0(i + vec2(1., 0.)), f.x), mix(h0(i + vec2(0., 1.)), h0(i + 1.), f.x), f.y); }
void main(){
  vec3 c = texture(s, uv).rgb;
  /* tilt-shift: the band around the focus stays sharp, the near and far ground soften */
  float coc = dof*smoothstep(.14, .62, abs(uv.y - focus));
  if (coc > .02) {
    vec3 a = c; for (int i = 0; i < 12; i++) { float an = float(i)*2.39996, r = sqrt((float(i) + .5)/12.); a += texture(s, uv + vec2(cos(an), sin(an))*r*coc*10.*px).rgb; }
    c = a/13.;
  }
  c += (texture(b1, uv).rgb*.9 + texture(b2, uv).rgb*1.1)*glow;
  /* the grade moves every colour but the ground: the page's own --bg is kept exactly for the hand-off */
  c = mix(c, gradeC(c) + (bg - gradeC(bg)), gon);
  vec2 q = uv - .5;
  c = mix(c, bg, smoothstep(.3, .95, length(q*vec2(1.,.8)))*(1. - paper)*.7);
  /* paper: a faint fibre and tooth on the light theme */
  float fib = vn(gl_FragCoord.xy*vec2(.045, .9)) *.6 + vn(gl_FragCoord.xy*.12)*.4;
  c *= 1. - paper*(.035*fib + .02*smoothstep(.25, .9, length(q*vec2(1.,.8))));
  c += (h(gl_FragCoord.xy) - .5)*mix(.028, .02, paper);
  o = vec4(c, 1.);
}`;

/* during a scene change every scene weight in the mesh shaders is chosen per tile: the old scene's weights until the
   mosaic crest has lifted that tile, the new scene's after (MW). The rewrite leaves the uniform declarations alone. */
const WNAMES = ["wP", "wS", "wR", "wU", "wUh", "wT", "wB", "wD", "wCh", "wJ", "wF", "wL", "wK", "wC"];
function mosaicW(src, fs) {
  const head = `\nuniform float wO[${WNAMES.length}], wN[${WNAMES.length}], mzOn;\n${fs ? "float MZM = 0.;" : "float MZM = 0.;"}\n#define MW(c, i) (mzOn > .5 ? mix(wO[i], wN[i], MZM) : (c))\n`;
  const lines = src.split("\n"), out = [];
  lines.forEach((ln, k) => {
    if (k === 1) { out.push(ln + head); return; }
    if (/\buniform\b/.test(ln)) { out.push(ln); return; }
    out.push(ln.replace(/\bw(P|S|R|U|Uh|T|B|D|Ch|J|F|L|K|C)\b/g, (m) => `MW(${m}, ${WNAMES.indexOf(m)})`));
  });
  let r = out.join("\n");
  if (fs) r = r.replace("void main(){", "void main(){\n  MZM = mzv.w;");
  return r;
}
const PR = { form: prog(QUAD_VS, FORM_FS), gs: prog(QUAD_VS, GS_FS), mesh: prog(mosaicW(MESH_VS, false), mosaicW(MESH_FS, true)), surf: prog(SURF_VS, SURF_FS), reveal: prog(QUAD_VS, REVEAL_FS), down: prog(QUAD_VS, DOWN_FS), blur: prog(QUAD_VS, BLUR_FS), comp: prog(QUAD_VS, COMP_FS) };

const quad = gl.createVertexArray(); gl.bindVertexArray(quad);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const mesh = gl.createVertexArray(); gl.bindVertexArray(mesh);
const verts = new Float32Array(SW * SH * 2);
for (let j = 0, k = 0; j < SH; j++) for (let i = 0; i < SW; i++) { verts[k++] = i / (SW - 1); verts[k++] = j / (SH - 1); }
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const idx = new Uint32Array((SW - 1) * (SH - 1) * 6);
for (let j = 0, k = 0; j < SH - 1; j++) for (let i = 0; i < SW - 1; i++) { const a = j * SW + i, b = a + 1, c = a + SW, d = c + 1; idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
const SU = 260, SV = 96;
const surf = gl.createVertexArray(); gl.bindVertexArray(surf);
const sv = new Float32Array(SU * SV * 2); for (let j = 0, k = 0; j < SV; j++) for (let i = 0; i < SU; i++) { sv[k++] = i / (SU - 1); sv[k++] = j / (SV - 1); }
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, sv, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const sidx = new Uint32Array((SU - 1) * (SV - 1) * 6);
for (let j = 0, k = 0; j < SV - 1; j++) for (let i = 0; i < SU - 1; i++) { const a = j * SU + i, b = a + 1, c = a + SU, d = c + 1; sidx[k++] = a; sidx[k++] = c; sidx[k++] = b; sidx[k++] = b; sidx[k++] = c; sidx[k++] = d; }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, sidx, gl.STATIC_DRAW);
gl.bindVertexArray(null);

function tex(w, h, internal, format, type, data, filter) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data || null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
function target(w, h, internal, format, type, data, filter = gl.LINEAR) {
  const t = tex(w, h, internal, format, type, data, filter);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  return { tex: t, fb, w, h };
}
const FF = FLIN ? gl.LINEAR : gl.NEAREST;
const gsInit = new Float32Array(SW * SH * 4); for (let i = 0; i < SW * SH; i++) { gsInit[i * 4] = 1; gsInit[i * 4 + 3] = 1; }
let gs = [target(SW, SH, gl.RGBA32F, gl.RGBA, gl.FLOAT, gsInit, FF), target(SW, SH, gl.RGBA32F, gl.RGBA, gl.FLOAT, gsInit, FF)];
let us = [target(UW, UH, gl.RGBA32F, gl.RGBA, gl.FLOAT, null, FF), target(UW, UH, gl.RGBA32F, gl.RGBA, gl.FLOAT, null, FF)];
const aTex = tex(AW, AH, gl.R16F, gl.RED, gl.FLOAT, new Float32Array(AW * AH), gl.LINEAR);
const kTex = tex(UW, UH, gl.RGBA16F, gl.RGBA, gl.FLOAT, new Float32Array(UW * UH * 4), gl.LINEAR);
const TX = 44, TY = Math.round(44 / SA);
const LANES = Array.from({ length: 5 }, (_, i) => i * 1.2566 + (rand() - .5) * .7);
let SWEEP = -1;
const JXN = 66, JYN = Math.round(66 / SA), HXN = 72, HYN = Math.round(72 / SA);
const jacK = t => .9 * inout(span(t, T.jac + .3, T.jac + 1.7));
const Gm = (x, y, t) => [.17 * Math.sin(2.3 * y + .6 * t) * Math.cos(1.5 * x), .17 * Math.sin(2.0 * x - .5 * t) * Math.cos(1.3 * y)];
const Fmap = (x, y, k, t) => { const g = Gm(x, y, t); return [x + k * g[0], y + k * g[1]]; };
const Jm = (x, y, k, t) => { const a = 2.3 * y + .6 * t, b = 2.0 * x - .5 * t;
  return [1 - k * .17 * 1.5 * Math.sin(a) * Math.sin(1.5 * x), k * .17 * 2.3 * Math.cos(a) * Math.cos(1.5 * x),
          k * .17 * 2.0 * Math.cos(b) * Math.cos(1.3 * y), 1 - k * .17 * 1.3 * Math.sin(b) * Math.sin(1.3 * y)]; };   /* [J11, J12, J21, J22] */
/* phase portrait: A walks node → saddle → spiral → centre */
const AKEYS = [[-1, 0, 0, -2], [1.2, 0, 0, -1.2], [-.35, -1.6, 1.6, -.35], [0, -1.6, 1.6, 0]];
function phaseA(t) { const q = clamp((t - T.phase - .5) / 2.6) * (AKEYS.length - 1), i = Math.min(AKEYS.length - 2, Math.floor(q)), k = inout(q - i); return AKEYS[i].map((v, j) => lerp(v, AKEYS[i + 1][j], k)); }
function phaseClass(A) {
  const tr = A[0] + A[3], det = A[0] * A[3] - A[1] * A[2], disc = tr * tr - 4 * det;
  if (det < -1e-3) return [tr, det, L3("saddle", "semer", "Sattel")];
  if (disc >= 0) return [tr, det, tr < 0 ? L3("stable node", "kararlı düğüm", "stabiler Knoten") : L3("unstable node", "kararsız düğüm", "instabiler Knoten")];
  if (Math.abs(tr) < .06) return [tr, det, L3("centre", "merkez", "Zentrum")];
  return [tr, det, tr < 0 ? L3("stable spiral", "kararlı sarmal", "stabile Spirale") : L3("unstable spiral", "kararsız sarmal", "instabile Spirale")];
}
/* Chladni: six modes take turns, one second each; sand gathers anew in every mode (m, n, ±) */
const CHM = [[1, 2, -1], [2, 3, -1], [1, 4, 1], [3, 5, -1], [2, 5, 1], [4, 5, -1]];
const chlJ = (Q1x, Q1y, [m, n, sg]) => Math.cos(m * Math.PI * Q1x) * Math.cos(n * Math.PI * Q1y) + sg * Math.cos(n * Math.PI * Q1x) * Math.cos(m * Math.PI * Q1y);
function chlPair(t) {
  const q = (t - T.chl - .3) / 1.0, i = clamp(Math.floor(q), 0, CHM.length - 1), f = q - i, fade = i < CHM.length - 1 ? inout(clamp((f - .72) / .28)) : 0;
  return { i, A: CHM[i], wA: 1 - fade, B: CHM[Math.min(i + 1, CHM.length - 1)], wB: fade, sand: .15 + .85 * inout(clamp(f / .55)) * (1 - fade) };
}
/* streak particles for the two flow scenes */
const PARTS = Array.from({ length: 260 }, () => ({ x: (rand() * 2 - 1) * 1.45, y: (rand() * 2 - 1) * .9, life: rand() * 2, tr: [] }));
function flowStep(field, dt) {
  for (const q of PARTS) {
    const v1 = field(q.x, q.y), mx = q.x + v1[0] * dt * .5, my = q.y + v1[1] * dt * .5, v2 = field(mx, my);
    q.x += v2[0] * dt; q.y += v2[1] * dt; q.life -= dt; q.tr.push([q.x, q.y]); if (q.tr.length > 14) q.tr.shift();
    if (q.life < 0 || Math.abs(q.x) > 1.5 || Math.abs(q.y) > .95 || Math.hypot(v2[0], v2[1]) < .01) { q.x = (rand() * 2 - 1) * 1.45; q.y = (rand() * 2 - 1) * .9; q.life = 1.2 + rand() * 1.8; q.tr = []; }
  }
}
function eig2([a, b, c]) {
  const tr = a + c, d = Math.sqrt(Math.max(tr * tr / 4 - (a * c - b * b), 0)), l1 = tr / 2 - d, l2 = tr / 2 + d;
  const vec = l => { const v = Math.abs(b) > 1e-9 ? [l - c, b] : (Math.abs(a - l) < Math.abs(c - l) ? [1, 0] : [0, 1]); const n = Math.hypot(v[0], v[1]) || 1; return [v[0] / n, v[1] / n]; };
  return [l1, l2, vec(l1), vec(l2)];
}
/* the Jacobian probe: a small cell at p0, its exact image under F and its linear image J·cell */
const JP = [-.3, .14], JS = .09;
function jacProbe(t) {
  const k = jacK(t), tt = t - T.jac, edge = [];
  for (let side = 0; side < 4; side++) for (let i = 0; i < 12; i++) {
    const u = i / 12, d = [[-1 + 2 * u, -1], [1, -1 + 2 * u], [1 - 2 * u, 1], [-1, 1 - 2 * u]][side];
    edge.push(Fmap(JP[0] + d[0] * JS / 2, JP[1] + d[1] * JS / 2, k, tt));
  }
  let area = 0; for (let i = 0; i < edge.length; i++) { const a = edge[i], b = edge[(i + 1) % edge.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const J = Jm(JP[0], JP[1], k, tt);
  return { edge, J, det: J[0] * J[3] - J[1] * J[2], ratio: Math.abs(area / 2) / (JS * JS), c: Fmap(JP[0], JP[1], k, tt) };
}
const riseAt = (tt, x, y) => popJ((tt * 1.15 - Math.hypot(x, y) * 1.1) / .7);
const jacY = (t, x, y) => { const J = Jm(x, y, jacK(t), t - T.jac); return (clamp(Math.log(Math.max(J[0] * J[3] - J[1] * J[2], .05)), -.5, .5) * .42 + .015) * W.J * riseAt(t - T.jac, x, y); };
const phaseY = (t, x, y) => { const A = phaseA(t); return (.26 * Math.tanh(Math.hypot(A[0] * x + A[1] * y, A[2] * x + A[3] * y) * .32) + .012) * W.F * riseAt(t - T.phase, x, y); };
/* ---------------- scenes 13–17: one synthetic polycentric city, five readings of it ---------------- */
/* centres: x, y, width s, height A, pulse phase, pulse rate; the last two are voids (a lake, a park) */
const UC = [[.05, .02, .05, .78, 0, 1.7], [-.72, .32, .06, .5, 1.3, 1.4], [.78, -.38, .045, .55, 2.6, 2.1], [.62, .5, .07, .42, 4.0, 1.2], [-.55, -.5, .05, .45, 5.1, 1.9],
  [-.15, -.4, .05, -.38, .7, 1.1], [1.05, .1, .08, -.28, 3.3, 1.5]];
/* the centres breathe and drift; the fourth emerges during the Hessian scene */
const centresS = t => UC.map(([x, y, s, A, ph, w], k) => { const tt = t - T.hes; return [x + .06 * Math.sin(.45 * tt + ph), y + .05 * Math.cos(.38 * tt + ph), s, A * (k === 3 ? up(tt, 1.4, 1.2) : 1) * (1 + .32 * Math.sin(w * tt + ph))]; });
const densS = (C, x, y) => { let v = 0; for (const [cx, cy, s, A] of C) v += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); return v; };
const gradS = (C, x, y) => { let gx = 0, gy = 0; for (const [cx, cy, s, A] of C) { const e = A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); gx -= 2 * (x - cx) / s * e; gy -= 2 * (y - cy) / s * e; } return [gx, gy]; };
const hessS = (C, x, y) => { const H = [0, 0, 0]; for (const [cx, cy, s, A] of C) { const dx = x - cx, dy = y - cy, e = A * Math.exp(-(dx * dx + dy * dy) / s); H[0] += e * (4 * dx * dx / (s * s) - 2 / s); H[1] += e * 4 * dx * dy / (s * s); H[2] += e * (4 * dy * dy / (s * s) - 2 / s); } return H; };
/* ---------------- the real city: Ankara building footprints (Microsoft Global ML Building Footprints, ODbL) ----------------
   tools/fetch_city.py reduces the footprints in a 19.2 × 11.9 km box to 72×45 tiles (built area, building count),
   140 buildings drawn at random and the settlement clusters; the film reads those grids. Without them it falls
   back to the synthetic city above. North is away from the camera at azimuth 0 (−y). */
const RC = (() => {
  if (!CITY) return null;
  const nx = CITY.nx, ny = CITY.ny, ratio = CITY.km[0] / CITY.km[1];
  /* the data box fitted inside the tile field (contain): outside it there is no data, density 0 */
  const RX = SA >= ratio ? EXT * ratio : EXT * SA, RY = RX / ratio, kmPer = CITY.km[0] / (2 * RX);
  const pct = (a, q) => { const b = Float32Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(q * b.length))]; };
  const a99 = pct(CITY.area, .99), c99 = pct(CITY.count, .99);
  const cover = Float32Array.from(CITY.area, v => v / a99), cnt = Float32Array.from(CITY.count, v => v / c99);
  /* Gaussian scale space of the built area (σ in tiles), each level normalised to its maximum */
  const blur = (src, sg) => {
    const R = Math.ceil(sg * 3), K = []; let S = 0; for (let d = -R; d <= R; d++) { const w = Math.exp(-d * d / (2 * sg * sg)); K.push(w); S += w; }
    const tmp = new Float32Array(nx * ny), o = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let v = 0; for (let d = -R; d <= R; d++) { const ii = i + d; if (ii >= 0 && ii < nx) v += K[d + R] * src[j * nx + ii]; } tmp[j * nx + i] = v / S; }
    let mx = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let v = 0; for (let d = -R; d <= R; d++) { const jj = j + d; if (jj >= 0 && jj < ny) v += K[d + R] * tmp[jj * nx + i]; } o[j * nx + i] = v / S; mx = Math.max(mx, v / S); }
    for (let k = 0; k < o.length; k++) o[k] /= mx; return o;
  };
  const SIG = [4, 3, 2.2, 1.8], LV = SIG.map(sg => blur(cover, sg));
  const uv = (x, y) => [(x / RX + 1) / 2, (1 - y / RY) / 2];
  const world = (u, v) => [(2 * u - 1) * RX, (1 - 2 * v) * RY];
  const samp = (L, x, y) => {
    const [u, v] = uv(x, y); if (u < 0 || u > 1 || v < 0 || v > 1) return 0;
    const fx = clamp(u * nx - .5, 0, nx - 1), fy = clamp(v * ny - .5, 0, ny - 1), i = Math.min(nx - 2, Math.floor(fx)), j = Math.min(ny - 2, Math.floor(fy)), a = fx - i, b = fy - j;
    return (L[j * nx + i] * (1 - a) + L[j * nx + i + 1] * a) * (1 - b) + (L[(j + 1) * nx + i] * (1 - a) + L[(j + 1) * nx + i + 1] * a) * b;
  };
  const cell = (L, x, y) => { const [u, v] = uv(x, y); if (u < 0 || u >= 1 || v < 0 || v >= 1) return 0; return L[Math.floor(v * ny) * nx + Math.floor(u * nx)]; };
  /* the level in use: a position on the σ ladder, set per frame by cityAt(t) */
  let lev = 1;
  const dens = (x, y) => { const i = Math.min(SIG.length - 2, Math.floor(lev)), f = lev - i; return lerp(samp(LV[i], x, y), samp(LV[i + 1], x, y), f); };
  const h = 2 * RX / nx;   /* finite-difference step: one data tile */
  const grad = (x, y) => [(dens(x + h, y) - dens(x - h, y)) / (2 * h), (dens(x, y + h) - dens(x, y - h)) / (2 * h)];
  const hess = (x, y) => { const f0 = dens(x, y);
    return [(dens(x + h, y) - 2 * f0 + dens(x - h, y)) / (h * h), (dens(x + h, y + h) - dens(x + h, y - h) - dens(x - h, y + h) + dens(x - h, y - h)) / (4 * h * h), (dens(x, y + h) - 2 * f0 + dens(x, y - h)) / (h * h)]; };
  /* density peaks on a σ = 2.4 level: 3×3 maxima, strongest first, at least 0.42 apart */
  const L1 = blur(cover, 2.4), cand = [];
  for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const v = L1[j * nx + i]; let m = true; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) if ((di || dj) && L1[(j + dj) * nx + i + di] > v) m = false; if (m && v > .2) cand.push([v, ...world((i + .5) / nx, (j + .5) / ny)]); }
  cand.sort((p, q) => q[0] - p[0]);
  /* the spacing scales with the box (it is smaller on a portrait screen), so the same centres are found */
  const sep = .42 * RX / (EXT * ratio), peaks = []; for (const c of cand) if (peaks.every(p => Math.hypot(p[1] - c[1], p[2] - c[2]) > sep)) peaks.push(c);
  const C = peaks.slice(0, 7).map(([v, x, y]) => [x, y, .05, v]);
  /* Hessian scale: |λ| at the 90th percentile on the middle level */
  lev = 1.5; const lam = []; for (let j = 0; j < ny; j += 2) for (let i = 0; i < nx; i += 2) { const [x, y] = world((i + .5) / nx, (j + .5) / ny), [a, b, c] = hess(x, y), tr = a + c, d = Math.sqrt(Math.max(tr * tr / 4 - (a * c - b * b), 0)); lam.push(Math.max(Math.abs(tr / 2 - d), Math.abs(tr / 2 + d))); }
  const hsc = Math.sqrt(pct(lam, .9)) * 1.1; lev = 1;
  /* the probe's path: from the lowest point within reach of the main peak, straight up to it */
  const P0 = C[0]; let lo = [1e9, P0[0], P0[1]];
  lev = 3; for (let k = 0; k < 400; k++) { const an = k * 2.39996, r = .25 + .55 * (k / 400); const x = P0[0] + r * Math.cos(an), y = P0[1] + r * Math.sin(an), [u, v] = uv(x, y); if (u > .05 && u < .95 && v > .05 && v < .95) { const f = dens(x, y); if (f < lo[0]) lo = [f, x, y]; } } lev = 1;
  const path = [[lo[1], lo[2]], [lerp(lo[1], P0[0], .45), lerp(lo[2], P0[1], .45)], [lerp(lo[1], P0[0], .8), lerp(lo[2], P0[1], .8)], [P0[0], P0[1]]];
  return { nx, ny, RX, RY, kmPer, uv, world, samp, cell, cover, cnt, dens, grad, hess, C, hsc, path, setLev: v => { lev = clamp(v, 0, SIG.length - 1); }, SIG, n: CITY.n };
})();
/* the Hessian scene walks the σ ladder from coarse to fine: a few broad caps split into the real centres */
const cityAt = t => { if (RC) RC.setLev(t < T.kde ? 3 * inout(span(t, T.hes + .6, T.hes + 3.0)) : 3); };
const centres = RC ? () => RC.C : centresS;
const densC = RC ? (C, x, y) => RC.dens(x, y) : densS, gradC = RC ? (C, x, y) => RC.grad(x, y) : gradS, hessC = RC ? (C, x, y) => RC.hess(x, y) : hessS;
const HSC = RC ? RC.hsc : 5.5;
const kmOf = w => RC ? w * RC.kmPer : null;
const LN = HXN * HYN, LF = new Float32Array(LN * 4), LC = new Float32Array(LN * 4), LTMP = new Float32Array(LN), KTMP = new Float32Array(LN), LBUF = [new Float32Array(LN * 7), new Float32Array(LN * 7)];
const tileX = i => ((i + .5) / HXN * 2 - 1) * EXT * SA, tileY = j => ((j + .5) / HYN * 2 - 1) * EXT;
const tileOf = (x, y) => [clamp(Math.floor((x / (EXT * SA) + 1) / 2 * HXN), 0, HXN - 1), clamp(Math.floor((y / EXT + 1) / 2 * HYN), 0, HYN - 1)];
const lfTex = tex(HXN, HYN, gl.RGBA16F, gl.RGBA, gl.FLOAT, LF, gl.LINEAR), lcTex = tex(HXN, HYN, gl.RGBA16F, gl.RGBA, gl.FLOAT, LC, gl.NEAREST);
const popJ = x => { x = clamp(x); const y = x - 1; return 1 + 2.70158 * y * y * y + 1.70158 * y * y; };
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const keyAt = (K, s) => { if (s <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (s < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], inout((s - K[i][0]) / (K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
let LPAL = null;   /* palette, 0–1, refreshed per frame */

/* 13 · Hessian of the density: caps are centres, saddles the corridors between them, bowls the voids */
function hesTile(t, x, y, C, o) {
  const f = densC(C, x, y), [a, b, c] = hessC(C, x, y), tr = a + c, dt = a * c - b * b, d = Math.sqrt(Math.max(tr * tr / 4 - dt, 0));
  const mag = clamp(Math.sqrt(Math.max(Math.abs(tr / 2 - d), Math.abs(tr / 2 + d))) / HSC);
  const col = dt < 0 ? mix3(LPAL.ink.map(v => v * .3), LPAL.hot, .35 + .65 * mag) : tr > 0 ? mix3(LPAL.ink.map(v => v * .25), LPAL.cool, .3 + .7 * mag) : mix3(LPAL.ink.map(v => v * .25), LPAL.a, .3 + .7 * mag);
  o[0] = f * .46 + .015; o[1] = f * 16; o[2] = smooth(.01, .08, Math.abs(f)); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = mag;
}
/* 14 · kernel density: points drawn from that city, smoothed back with bandwidth h */
let KD = null;
function kdeInit() {
  const C = centresS(T.kde).filter(c => c[3] > 0), r = rng(77), pts = [];
  if (RC) for (const [u, v] of CITY.pts) pts.push(RC.world(u, v));   /* 140 real buildings */
  else {
    let fm = 0; for (let k = 0; k < 400; k++) fm = Math.max(fm, densS(C, (r() * 2 - 1) * 1.5, (r() * 2 - 1) * .9)); fm *= 1.2;
    while (pts.length < 140) { const x = (r() * 2 - 1) * 1.5, y = (r() * 2 - 1) * .9; if (r() * fm < densS(C, x, y)) pts.push([x, y]); }
  }
  const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sg = Math.sqrt((pts.reduce((a, p) => a + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0) / n) / 2), hs = sg * Math.pow(n, -1 / 6);
  /* integrated squared error against the true density on a coarse grid: one bandwidth per frame (kdeISE) */
  /* the truth: the synthetic density, or the count of all buildings per tile in the real city */
  const BX = RC ? RC.RX : 1.5, BY = RC ? RC.RY : .9, G = [], gx = 48, gy = 30, dA = (2 * BX / gx) * (2 * BY / gy); let Z = 0;
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const x = ((i + .5) / gx * 2 - 1) * BX, y = ((j + .5) / gy * 2 - 1) * BY, p = RC ? RC.cell(RC.cnt, x, y) : Math.max(densS(C, x, y), 0); G.push([x, y, p]); Z += p * dA; }
  KD = { pts, n, sg, hs, G, Z, dA, ise: [], hopt: hs, arr: pts.map((_, i) => .1 + .9 * i / n), iseAsync: !!WK };
  if (WK) WK.postMessage({ type: "ise", P: pts, G, Z, dA });
}
/* pure cores, shared by the main thread and the worker (the worker gets their source text) */
function kdeCore(P, Wt, h, XS, YS) {
  const h2 = 2 * h * h, cut = 9 * h * h, f = new Float32Array(XS.length * YS.length); let mx = 1e-9, k = 0;
  for (let j = 0; j < YS.length; j++) for (let i = 0; i < XS.length; i++, k++) {
    const x = XS[i], y = YS[j]; let v = 0;
    for (let q = 0; q < P.length; q++) { const w = Wt[q]; if (w <= 0) continue; const d2 = (x - P[q][0]) ** 2 + (y - P[q][1]) ** 2; if (d2 < cut) v += w * Math.exp(-d2 / h2); }
    f[k] = v; if (v > mx) mx = v;
  }
  return { f, mx };
}
function iseCore(P, G, Z, dA) {
  const n = P.length, out = [];
  for (let q = 0; q < 28; q++) { const h = .02 * Math.pow(20, q / 27); let e = 0;
    for (const [x, y, p] of G) { let f = 0; for (const [px, py] of P) f += Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * h * h)); f /= n * 2 * Math.PI * h * h; e += (f - p / Z) ** 2 * dA; }
    out.push([h, e]); }
  return out;
}
function kdeISE() {
  if (KD.iseAsync) return;
  const q = KD.ise.length; if (q >= 28) return;
  const h = .02 * Math.pow(20, q / 27); let e = 0;
  for (const [x, y, p] of KD.G) { let f = 0; for (const [px, py] of KD.pts) f += Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * h * h)); f /= KD.n * 2 * Math.PI * h * h; e += (f - p / KD.Z) ** 2 * KD.dA; }
  KD.ise.push([h, e]); if (KD.ise.length === 28) KD.hopt = KD.ise.reduce((a, b) => b[1] < a[1] ? b : a)[0];
}
/* explore overrides (null = the film's own choreography) */
const XP = { h: null, beta: null, delta: null };
const kdeH = t => XP.h !== null ? XP.h : KD ? keyAt([[0, .1], [1.1, .1], [1.8, .028], [2.7, .4], [3.4, KD.hopt]], t - T.kde) : .1;
const kdeW = (t, i) => popJ(((t - T.kde) - KD.arr[i]) / .25);
/* the KDE tiles: computed in the worker one frame behind (a pure function of h and the point weights), or here */
const XS = Float32Array.from({ length: HXN }, (_, i) => tileX(i)), YS = Float32Array.from({ length: HYN }, (_, j) => tileY(j));
function kdeField(t) {
  const h = kdeH(t), Wt = Float32Array.from(KD.pts, (_, q) => kdeW(t, q));
  if (WK) {
    if (!WQ.kdeBusy) { WQ.kdeBusy = true; WK.postMessage({ type: "kde", P: KD.pts, W: Wt, h, XS, YS }); }
    if (WQ.kde) { KTMP.set(WQ.kde.f); return WQ.kde.mx; }
  }
  const r = kdeCore(KD.pts, Wt, h, XS, YS); KTMP.set(r.f); return r.mx;
}
function kdeTile(k, mx, o) {
  const v = KTMP[k] / mx, col = v > .7 ? mix3(LPAL.a, LPAL.hot, (v - .7) / .3) : mix3(LPAL.ink.map(c => c * .25), LPAL.a, .3 + v);
  o[0] = v * .4 + .012; o[1] = v * 10; o[2] = smooth(.02, .1, v); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.sqrt(v);
}
/* 15 · Huff catchments: each tile splits its demand over the centres by size and distance */
const HUFFC = () => [LPAL.a, LPAL.cool, mix3(LPAL.a, LPAL.hot, .45), mix3(LPAL.cool, LPAL.ink, .3), mix3(LPAL.a, LPAL.cool, .5)];
const huffB = t => XP.beta !== null ? XP.beta : keyAt([[0, 1.1], [.6, 1.1], [2.0, 3.2], [2.8, 1.8], [3.8, 2.6]], t - T.huff);
function huffAt(C, beta, x, y) {
  let S = 0, best = 0, bi = 0; const P = [];
  for (let j = 0; j < Math.min(5, C.length); j++) { const v = Math.max(C[j][3], .02) * Math.pow(Math.hypot(x - C[j][0], y - C[j][1]) + .05, -beta); P.push(v); S += v; if (v > best) { best = v; bi = j; } }
  return [P.map(v => v / S), bi, best / S];
}
let SHARES = [0, 0, 0, 0, 0];
function huffTile(C, beta, x, y, o, pal, acc) {
  const [P, bi, pm] = huffAt(C, beta, x, y), D = Math.max(densC(C, x, y), 0);
  if (acc) for (let j = 0; j < P.length; j++) acc[j] += P[j] * D;
  const q = clamp((pm - .2) / .8), col = mix3(LPAL.ink.map(c => c * .25), pal[bi], .3 + .55 * q);
  o[0] = .02 + .32 * Math.pow(q, 1.3); o[1] = pm * 8; o[2] = .8; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .5 * q;
}
/* 16 · diffusion of a blocky density (the D∇²u of the governing form), explicit Euler, Neumann edges */
const LAP = { u: null, p: null, v: null, u0: null, steps: 0, acc: 0, added: 0, mass0: 0, sc: 0 };
const blockU = (C, i, j, seed) => { const bi = Math.floor(i / 2), bj = Math.floor(j / 2), hh = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5453; return v - Math.floor(v); };
  const x = tileX(i), y = tileY(j); let d = 0; for (const [cx, cy, s, A] of C) if (A > 0) d += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (s * 3.2));
  return hh(bi, bj) < .22 ? 0 : clamp(d * 1.3) * (.3 + .95 * hh(bi + 7, bj + 3)); };
/* real city: new blocks are hashed lots (synthetic development, labelled) */
const blockR = (i, j, seed) => { const v = Math.sin(Math.floor(i / 2) * 127.1 + Math.floor(j / 2) * 311.7 + seed) * 43758.5453, h = v - Math.floor(v); return h < .22 ? 0 : .45 + .6 * h; };
function lapInit() {
  const C = centres(T.lap), u = new Float32Array(LN);
  /* the built area of each tile (real) or a blocky synthetic density */
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) u[k] = RC ? Math.min(RC.cell(RC.cover, tileX(i), tileY(j)), 1.3) : blockU(C, i, j, 1.7);
  LAP.u = u; LAP.p = u.slice(); LAP.v = u.slice(); LAP.u0 = u.slice(); LAP.mass0 = u.reduce((a, v) => a + v, 0);
}
const LAPNEW = { t: 2.3, c: RC ? RC.path[0] : [.95, .45], r: .36 };
function lapStep(t, dt) {
  if (!LAP.u) lapInit();
  const s = t - T.lap, u = LAP.u;
  /* new development: blocks drop onto one district at s = 1.9 and rise over 0.35 s */
  const want = popJ((s - LAPNEW.t) / .35);
  if (want > LAP.added) { const dk = want - LAP.added; LAP.added = want; const C = centres(T.lap);
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) { const d = Math.hypot(tileX(i) - LAPNEW.c[0], tileY(j) - LAPNEW.c[1]); if (d < LAPNEW.r) { const add = dk * (RC ? blockR(i, j, 9.3) : blockU(C, i, j, 9.3) * 1.4) * (1 - d / LAPNEW.r) ** .5; u[k] += add; LAP.p[k] += add; } } }
  /* a smooth onset, and every step is shown as a blend from the previous state: no jumps between steps */
  LAP.acc += 13 * smooth(1.0, 1.7, s) * dt; let n = Math.min(8, Math.floor(LAP.acc)); LAP.acc -= n;
  while (n-- > 0) {
    LAP.p.set(u);
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
      const c = u[k], e = i < HXN - 1 ? u[k + 1] : c, w = i ? u[k - 1] : c, nn = j < HYN - 1 ? u[k + HXN] : c, ss = j ? u[k - HXN] : c;
      LTMP[k] = c + .2 * (e + w + nn + ss - 4 * c);
    }
    u.set(LTMP); LAP.steps++;
  }
  const fr = LAP.acc; for (let k = 0; k < LN; k++) LAP.v[k] = LAP.p[k] + (u[k] - LAP.p[k]) * fr;
}
const lapOf = (u, i, j) => { const k = j * HXN + i, c = u[k]; return (i < HXN - 1 ? u[k + 1] : c) + (i ? u[k - 1] : c) + (j < HYN - 1 ? u[k + HXN] : c) + (j ? u[k - HXN] : c) - 4 * c; };
function lapTile(i, j, k, sc, o) {
  const v = LAP.v[k], L = lapOf(LAP.v, i, j), m = clamp(Math.abs(L) / sc), col = L < 0 ? mix3(LPAL.ink.map(c => c * .25), LPAL.a, .3 + .7 * m) : mix3(LPAL.ink.map(c => c * .25), LPAL.cool, .3 + .7 * m);
  o[0] = Math.min(v, 1.3) * .42 + .012; o[1] = v * 12; o[2] = smooth(.02, .08, v); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.max(Math.sqrt(m), .25 * clamp(v));
}
/* 17 · commuting flows: v = k(t)∇φ + rot ψ; homes are sources in the morning, sinks in the evening */
let HOMES = [[-.95, .45, .09, -.55], [-.6, -.55, .08, -.5], [.4, .62, .09, -.45], [.95, .05, .08, -.4]], JOBS = [[.05, .02, .06, .85], [.78, -.38, .05, .55]];
let RING = [[.05, .02, .32, .22], [-.7, .1, .08, -.18]];
/* real city: jobs on the two strongest density peaks, homes on the next four, the ring road round the first */
if (RC && RC.C.length >= 6) { const P = RC.C; JOBS = [[P[0][0], P[0][1], .06, .85], [P[1][0], P[1][1], .05, .55]];
  HOMES = [2, 3, 4, 5].map((q, k) => [P[q][0], P[q][1], .08 + .01 * (k & 1), -.55 + .05 * k]); RING = [[P[0][0], P[0][1], .32, .22], [P[2][0], P[2][1], .08, -.18]]; }
const commK = t => Math.cos(Math.PI * inout(span(t - T.div, 1.4, 2.9)));
const gG = (x, y, [cx, cy, s, A]) => { const e = A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); return [-2 * (x - cx) / s * e, -2 * (y - cy) / s * e]; };
const lG = (x, y, [cx, cy, s, A]) => { const r2 = (x - cx) ** 2 + (y - cy) ** 2; return A * Math.exp(-r2 / s) * (4 * r2 / (s * s) - 4 / s); };
const velDv = (t, x, y) => { const k = commK(t); let vx = 0, vy = 0; for (const c of [...HOMES, ...JOBS]) { const g_ = gG(x, y, c); vx += k * g_[0]; vy += k * g_[1]; } for (const c of RING) { const g_ = gG(x, y, c); vx += g_[1]; vy -= g_[0]; } return [vx, vy]; };
const divJ = (t, x, y) => commK(t) * [...HOMES, ...JOBS].reduce((v, c) => v + lG(x, y, c), 0), curlJ = (x, y) => -RING.reduce((v, c) => v + lG(x, y, c), 0);
function divTile(t, x, y, o) {
  const dv = divJ(t, x, y), cu = curlJ(x, y), cm = clamp(Math.abs(cu) / 12), dm = clamp(Math.abs(dv) / 30);
  /* sources ember, sinks cyan; turning lifts the tile toward white */
  const col = mix3(mix3(LPAL.ink.map(c => c * .25), dv > 0 ? LPAL.a : LPAL.cool, .3 + .7 * dm), LPAL.hot, .7 * cm);
  o[0] = clamp(dv * .0048, -.28, .28) + .014; o[1] = dv * .25; o[2] = smooth(1, 6, Math.abs(dv)) * .7; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.max(cm, dm);
}
const divProbe = t => { if (probeOn()) return UP.w; const a = (t - T.div) * .9, c = RC ? RC.C[0] : [-.05, .05]; return [c[0] + .55 * Math.cos(a), c[1] + .38 * Math.sin(a)]; };

/* 18 · LISA: z of Δu as tiles, then the tiles shuffle through the permutation null, then only significant clusters stand */
function lisaTile(t, k, o) {
  const L = LISA, s = t - T.lisa, d = LPAL.ink.map(c => c * .25);
  if (!L || isNaN(L.z[k])) { o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  const z = L.z[k], pm = smooth(1.0, 1.25, s) * (1 - smooth(2.0, 2.35, s));
  const hsh = Math.sin(k * 12.9898 + Math.floor(s * 9) * 78.233) * 43758.5453, zp = L.perm[Math.floor((hsh - Math.floor(hsh)) * L.perm.length)];
  const zz = lerp(z, zp, pm), hz = .03 + .09 * clamp(zz, -1.5, 3), colZ = mix3(d, zz >= 0 ? LPAL.a : LPAL.cool, .25 + .5 * clamp(Math.abs(zz) / 2.5));
  const sig = L.p[k] <= .05 && !isNaN(L.I[k]), q = L.quad[k], ck = smooth(2.2, 2.6, s), rise = popJ((s - 2.2 - L.p[k] * 8) / .45);
  const qc = q === 1 ? LPAL.a : q === 3 ? LPAL.cool : q === 4 ? mix3(LPAL.a, LPAL.hot, .6) : mix3(LPAL.cool, LPAL.hot, .5);
  const hI = sig ? .04 + .34 * clamp(Math.abs(L.I[k]) / L.I95) * rise : .008, colI = sig ? mix3(d, qc, .45 + .55 * rise) : d;
  const col = mix3(colZ, colI, ck);
  o[0] = lerp(hz, hI, ck); o[1] = (ck > .5 ? (sig ? Math.abs(L.I[k]) / L.I95 * 6 : 0) : zz * 5); o[2] = .5; o[3] = col[0]; o[4] = col[1]; o[5] = col[2];
  o[6] = lerp(.25 + .35 * clamp(Math.abs(zz) / 2.5), sig ? .5 + .5 * rise : .05, ck);
}

/* Ripley's K and L on the 140 points of scene 14: K̂(r) = A/(n(n−1)) Σ I(d ≤ r), L̂ = √(K̂/π); the envelope is the
   min/max of the same estimator over 99 patterns of complete spatial randomness in the same box (no edge
   correction on either side, so the comparison is fair) */
let RP = null;
/* L̂(r) at r = (b+1)/NB · RMAX, b = 0 … NB−1, without edge correction (pure; tested in tools/test_genesis.mjs) */
function ripleyL(P, A, NB, RMAX) {
  const n = P.length, c = new Float64Array(NB);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); if (d < RMAX) c[Math.floor(d / RMAX * NB)] += 2; }
  const L = new Float64Array(NB); let cum = 0; for (let b = 0; b < NB; b++) { cum += c[b]; L[b] = Math.sqrt(A * cum / (n * (n - 1)) / Math.PI); } return L;
}
function ripInit() {
  if (!KD) kdeInit();
  const BX = RC ? RC.RX : 1.5, BY = RC ? RC.RY : .9, A = 4 * BX * BY, n = KD.n, NB = 48, RMAX = .6;
  const Lof = P => ripleyL(P, A, NB, RMAX);
  const L = Lof(KD.pts), lo = new Float64Array(NB).fill(1e9), hi = new Float64Array(NB).fill(-1e9), r = rng(3141);
  for (let s = 0; s < 99; s++) { const P = Array.from({ length: n }, () => [(r() * 2 - 1) * BX, (r() * 2 - 1) * BY]), Ls = Lof(P); for (let b = 0; b < NB; b++) { lo[b] = Math.min(lo[b], Ls[b]); hi[b] = Math.max(hi[b], Ls[b]); } }
  let bs = 0; for (let b = 0; b < NB; b++) if (L[b] - (b + 1) / NB * RMAX > L[bs] - (bs + 1) / NB * RMAX) bs = b;
  const out = []; for (let b = 0; b < NB; b++) if (L[b] > hi[b]) out.push(b);
  RP = { A, n, NB, RMAX, L, lo, hi, rStar: (bs + 1) / NB * RMAX, lam: n / A, BX, BY, above: out.length, r: .04 };
}
const ripR = t => RP ? keyAt([[0, .04], [.9, .04], [2.5, .55], [3.3, RP.rStar]], t - T.rip) : .04;
const ripAt = (L, r) => { const q = clamp(r / RP.RMAX * RP.NB - 1, 0, RP.NB - 1), i = Math.min(RP.NB - 2, Math.floor(q)); return lerp(L[i], L[i + 1], q - i); };
/* each tile: the points within r of it against the CSR expectation λπr², as a Poisson z */
function ripTile(t, x, y, o) {
  const d = LPAL.ink.map(c => c * .25), r = RP.r, r2 = r * r, e = RP.lam * Math.PI * r2;
  if (Math.abs(x) > RP.BX || Math.abs(y) > RP.BY) { o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  let c = 0; for (const p of KD.pts) if ((p[0] - x) ** 2 + (p[1] - y) ** 2 <= r2) c++;
  const z = (c - e) / Math.sqrt(Math.max(e, .35)), q = clamp(Math.abs(z) / 5), col = mix3(d, z >= 0 ? (z > 4 ? mix3(LPAL.a, LPAL.hot, clamp((z - 4) / 4)) : LPAL.a) : LPAL.cool, .25 + .6 * q);
  o[0] = clamp(z, -1.5, 7) * .045 + .02; o[1] = z * 1.5; o[2] = .6; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .15 + .7 * q;
}
/* the rings of radius r round a few points */
function drawRip(t) {
  const a = W.L * up(t, T.rip, .5) * down(t, T.krig, .6); if (a <= .01 || !RP) return;
  const r = RP.r;
  for (let i = 0; i < KD.n; i += 9) { const [x, y] = KD.pts[i], gy = landY(t, x, y) + .015, ring = [];
    for (let k = 0; k <= 36; k++) { const an = k / 36 * 6.283; ring.push(project(MVP, x + r * Math.cos(an), gy, y + r * Math.sin(an))); }
    line(g, ring, PAL.cool, .55 * a, 1); }
}
/* rank–size: settlement clusters (buildings < 25 m apart join, City Clustering Algorithm) of the real city; without it,
   connected tiles of the synthetic density above 0.2 */
let ZP = null;
function zipfInit() {
  let S, RK = new Int32Array(LN);
  if (RC) { S = CITY.zipf; for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) RK[k] = RC.cell(CITY.crank, tileX(i), tileY(j)) | 0; }
  else {
    const C = centresS(T.zipf), D = new Float32Array(LN), lab = new Int32Array(LN).fill(-1), sz = [];
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) D[k] = densS(C, tileX(i), tileY(j));
    for (let k0 = 0; k0 < LN; k0++) { if (D[k0] <= .2 || lab[k0] >= 0) continue; const id = sz.length, st = [k0]; lab[k0] = id; let tot = 0;
      while (st.length) { const k = st.pop(), i = k % HXN, j = (k / HXN) | 0; tot += D[k]; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj, kk = jj * HXN + ii; if (ii >= 0 && ii < HXN && jj >= 0 && jj < HYN && D[kk] > .2 && lab[kk] < 0) { lab[kk] = id; st.push(kk); } } }
      sz.push(tot); }
    const ord = sz.map((v, i) => i).sort((a, b) => sz[b] - sz[a]), rk = new Int32Array(sz.length); ord.forEach((c, r) => { rk[c] = r + 1; });
    S = ord.map(c => sz[c]); for (let k = 0; k < LN; k++) RK[k] = lab[k] >= 0 ? rk[lab[k]] : 0;
  }
  const N = S.length, X = S.map((_, r) => Math.log(r + 1)), Y = S.map(v => Math.log(v)), mx = X.reduce((a, v) => a + v, 0) / N, my = Y.reduce((a, v) => a + v, 0) / N;
  let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < N; i++) { sxy += (X[i] - mx) * (Y[i] - my); sxx += (X[i] - mx) ** 2; syy += (Y[i] - my) ** 2; }
  const zeta = -sxy / (sxx || 1), b0 = my + zeta * mx, r2 = sxy * sxy / ((sxx * syy) || 1);
  let rmax = 1; for (let k = 0; k < LN; k++) rmax = Math.max(rmax, RK[k]);
  ZP = { S, N, RK, zeta, b0, r2, lmax: Y[0], lmin: Y[N - 1], rmax, Y, zci: 1.96 * zeta * Math.sqrt(2 / N) };
}
/* settlements rise in rank order, each a plateau at log S_r; then the residual from the fitted line colours them */
const zipfRev = t => ZP ? Math.exp(Math.log(ZP.N) * clamp((t - T.zipf - .5) / 1.8)) : 1;
function zipfTile(t, k, o) {
  const d = LPAL.ink.map(c => c * .25), r = ZP.RK[k], s = t - T.zipf;
  if (!r) { o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  const ls = ZP.Y[r - 1], hq = (ls - ZP.lmin) / (ZP.lmax - ZP.lmin || 1), rise = popJ((s - .5 - 1.8 * Math.log(r) / Math.log(ZP.N)) / .4);
  const res = ls - (ZP.b0 - ZP.zeta * Math.log(r)), kr = smooth(2.3, 2.8, s);
  const c0 = r === 1 ? mix3(LPAL.a, LPAL.hot, .35) : mix3(d, r <= 10 ? LPAL.a : LPAL.ink, .3 + .5 * hq), c1 = mix3(d, res >= 0 ? LPAL.a : LPAL.cool, .3 + .6 * clamp(Math.abs(res) / .8)), col = mix3(c0, c1, kr);
  o[0] = .012 + (.02 + .42 * Math.pow(hq, 1.4)) * rise; o[1] = hq * 7; o[2] = .4; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = (.15 + .5 * hq) * rise;
}

/* two cities on one ground: Ankara and İzmir in boxes of the same size (19.2 × 11.9 km), side by side as the
   camera sees them; each rises from its centre, then box grids from coarse to fine are laid over the tiles.
   The plate's N(ε) is counted on the occupied 25 m cells (tools/fetch_city.py); the tile boxes illustrate it.
   Without both cities the comparison is between two synthetic cities, counted on the tiles, and says so. */
let CP = null;
/* least squares with the slope's standard error and a 95 % interval (Student t, Cornish–Fisher for the quantile) */
const tq975 = df => { const z = 1.959964, z3 = z ** 3, z5 = z ** 5; return z + (z3 + z) / (4 * df) + (5 * z5 + 16 * z3 + 3 * z) / (96 * df * df); };
function olsFit(X, Y) {
  const n = X.length, mx = X.reduce((a, v) => a + v, 0) / n, my = Y.reduce((a, v) => a + v, 0) / n;
  let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (X[i] - mx) * (Y[i] - my); sxx += (X[i] - mx) ** 2; syy += (Y[i] - my) ** 2; }
  const b = sxy / (sxx || 1), a = my - b * mx, ssr = Math.max(0, syy - b * sxy), se = n > 2 ? Math.sqrt(ssr / (n - 2) / (sxx || 1)) : NaN;
  return { b, a, se, ci: n > 2 ? tq975(n - 2) * se : NaN, r2: sxx && syy ? sxy * sxy / (sxx * syy) : 1, n };
}
const olsSlope = (X, Y) => { const n = X.length, mx = X.reduce((a, v) => a + v, 0) / n, my = Y.reduce((a, v) => a + v, 0) / n; let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (X[i] - mx) * (Y[i] - my); sxx += (X[i] - mx) ** 2; } const b = sxy / (sxx || 1); return [b, my - b * mx]; };
function citiesInit() {
  const g = .16, ratio = 1.6, ry = Math.min((2 * EXT - g) / 4, EXT * SA / ratio * .96), rx = ry * ratio, real = !!(CITY && CITY2);
  const pct = (a, q) => { const b = Float32Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(q * b.length))] || 1; };
  const mk = (cover, nx, ny, name, n, box, zipf, side, unit) => {
    /* occupancy of the tile boxes 8, 4, 2, 1 for the drawing */
    const occ = [8, 4, 2, 1].map(b => { const m = new Uint8Array(Math.ceil(nx / b) * Math.ceil(ny / b)), w = Math.ceil(nx / b); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (cover[j * nx + i] > .05) m[((j / b) | 0) * w + ((i / b) | 0)] = 1; return { b, w, m }; });
    const fd = olsFit(box.map(e => Math.log(1 / e[0])), box.map(e => Math.log(e[1]))), [zs] = olsSlope(zipf.map((_, r) => Math.log(r + 1)), zipf.map(v => Math.log(v)));
    /* D₀: OLS slope ± t·SE over the box sizes; ζ: ± 1.96·ζ√(2/n), the Gabaix–Ibragimov standard error (rank data are not independent) */
    return { cover, nx, ny, name, n, box, zipf, D0: fd.b, D0ci: fd.ci, zeta: -zs, zci: 1.96 * -zs * Math.sqrt(2 / zipf.length), c: [0, side ? ry + g / 2 : -(ry + g / 2)], side, occ, unit };
  };
  let A, B;
  if (real) {
    const cv = C => { const p = pct(C.area, .99); return Float32Array.from(C.area, v => Math.min(1.3, v / p)); };
    A = mk(cv(CITY), CITY.nx, CITY.ny, CITY.name, CITY.n, CITY.box, CITY.zipf, 0, "m");
    B = mk(cv(CITY2), CITY2.nx, CITY2.ny, CITY2.name, CITY2.n, CITY2.box, CITY2.zipf, 1, "m");
  } else {
    /* two synthetic cities: the polycentric one, and the same centres turned and rescaled */
    const nx = 72, ny = 45, syn = (rot, sc) => { const C = centresS(T.cities), o = new Float32Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = ((i + .5) / nx * 2 - 1) * 1.5, y = -((j + .5) / ny * 2 - 1) * .9, c = Math.cos(rot), s_ = Math.sin(rot), u = (x * c - y * s_) / sc, v = (x * s_ + y * c) / sc; o[j * nx + i] = clamp(densS(C, u, v) * 1.2, 0, 1.3); } return o; };
    const stats = cover => { const box = [1, 2, 4, 8, 16].map(b => { const S = new Set(); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (cover[j * nx + i] > .2) S.add(((j / b) | 0) * 1000 + ((i / b) | 0)); return [b, Math.max(1, S.size)]; });
      const lab = new Int32Array(nx * ny).fill(-1), sz = []; for (let k0 = 0; k0 < nx * ny; k0++) { if (cover[k0] <= .2 || lab[k0] >= 0) continue; const st = [k0], id = sz.length; lab[k0] = id; let tot = 0;
        while (st.length) { const k = st.pop(), i = k % nx, j = (k / nx) | 0; tot += cover[k]; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj, kk = jj * nx + ii; if (ii >= 0 && ii < nx && jj >= 0 && jj < ny && cover[kk] > .2 && lab[kk] < 0) { lab[kk] = id; st.push(kk); } } } sz.push(tot); }
      sz.sort((a, b) => b - a); return { box, zipf: sz.length > 1 ? sz : [1, .5] }; };
    const ca = syn(0, 1), cb = syn(2.1, .8), sa = stats(ca), sb = stats(cb);
    A = mk(ca, nx, ny, L3("synthetic A", "sentetik A", "synthetisch A"), 0, sa.box, sa.zipf, 0, "tile");
    B = mk(cb, nx, ny, L3("synthetic B", "sentetik B", "synthetisch B"), 0, sb.box, sb.zipf, 1, "tile");
  }
  CP = { A, B, rx, ry, real };
}
const cityIdx = (C, x, y) => { const u = (x - C.c[0]) / (2 * CP.rx) + .5, v = .5 - (y - C.c[1]) / (2 * CP.ry); if (u < 0 || u >= 1 || v < 0 || v >= 1) return -1; return Math.floor(v * C.ny) * C.nx + Math.floor(u * C.nx); };
/* the box level on the tiles: −1 before, then 8, 4, 2, 1 tiles, half a second each */
const cityLevel = t => { const s = t - T.cities; return s < 1.45 ? -1 : Math.min(3, Math.floor((s - 1.45) / .5)); };
function citiesTile(t, x, y, o) {
  const d = LPAL.ink.map(c => c * .25), s = t - T.cities;
  let C = null, k = -1; for (const Q of [CP.A, CP.B]) { k = cityIdx(Q, x, y); if (k >= 0) { C = Q; break; } }
  if (!C) { o[0] = .006; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  const v = C.cover[k], hue = C.side ? LPAL.cool : LPAL.a, rise = popJ((s * 1.15 - .3 * C.side - Math.hypot(x - C.c[0], y - C.c[1]) * 1.25 + .2) / .6);
  /* empty tiles (the gulf, parks, fields) stay dark and low */
  let col = v > .02 ? mix3(d, hue, .22 + .62 * Math.sqrt(Math.min(v, 1))) : d.map(c => c * .45), lift = 0;
  const lv = cityLevel(t);
  if (lv >= 0) {
    const L = C.occ[lv], i = k % C.nx, j = (k / C.nx) | 0, bi = (i / L.b) | 0, bj = (j / L.b) | 0, on = L.m[bj * L.w + bi], f = clamp((s - 1.45 - lv * .5) / .5);
    col = on ? mix3(col, mix3(hue, LPAL.hot, .25), .35 * ((bi + bj) & 1 ? .6 : 1) * (1 - .5 * f)) : mix3(col, d, .5);
    lift = on ? .025 * (1 - f) : 0;
  }
  const empty = v <= .02;
  o[0] = (.012 + .3 * Math.pow(Math.min(v, 1.3), .85)) * rise + lift; o[1] = empty ? 0 : v * 8; o[2] = empty ? 0 : .6; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = empty ? .02 : (.12 + .5 * Math.min(v, 1)) * rise;
}
/* the names over the two boxes and a north arrow on each */
function drawCities(t) {
  const a = W.L * up(t, T.cities + .3, .5) * down(t, T.dla, .5); if (a <= .01 || !CP) return;
  g.save(); g.font = "500 11px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.textAlign = "center";
  for (const C of [CP.A, CP.B]) {
    /* the name over the box's far edge (the camera looks along +x here), kept clear of the HUD lines */
    const q = project(MVP, C.c[0] + CP.rx + .08, .05, C.c[1]), p = [clamp(q[0], 120, VW - 120), clamp(q[1] - 10, 132, VH - 160)], col = C.side ? PAL.cool : PAL.a;
    g.fillStyle = rgba(col, a); g.fillText(C.name.toLocaleUpperCase(["en", "tr", "de"][LANG]), p[0], p[1]);
    if (C.n) { g.fillStyle = rgba(PAL.ink, .7 * a); g.fillText(`${C.n.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("buildings", "bina", "Gebäude")}`, p[0], p[1] + 14); }
    const n0 = project(MVP, C.c[0] + CP.rx - .12, .03, C.c[1] - CP.ry + .2), n1 = project(MVP, C.c[0] + CP.rx - .12, .03, C.c[1] - CP.ry + .06);
    line(g, [n0, n1], PAL.ink, .7 * a, 1.2); g.fillStyle = rgba(PAL.ink, .7 * a); g.fillText(L3("N", "K", "N"), n1[0] + (n1[0] - n0[0]) * .6, n1[1] + (n1[1] - n0[1]) * .6 + 4);
  }
  g.restore();
}

/* ---------------- six more readings: kriging, percolation, DLA growth, central places, accessibility, isochrones ----------------
   All of them read the built area per tile (real Ankara, or the synthetic city without data) and speak the land's
   mosaic: tiles rise, change and settle in waves. */
let COVER = null;
function coverGrid() {
  if (COVER) return COVER; const c = new Float32Array(LN), C = centresS(T.hes);
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) c[k] = RC ? Math.min(RC.cell(RC.cover, tileX(i), tileY(j)), 1.3) : clamp(densS(C, tileX(i), tileY(j)) * 1.2, 0, 1.3);
  return (COVER = c);
}
const kmW = w => RC ? w * RC.kmPer : w;
const dimT = () => LPAL.ink.map(c => c * .25);
const flatT = (o, g = .02) => { const d = dimT(); o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = g; };
const tileR = k => Math.hypot(tileX(k % HXN), tileY((k / HXN) | 0));

/* --- kriging: 90 stratified samples of the built area, the empirical semivariogram, a spherical model fitted by
   weighted least squares, and ordinary kriging of every tile with its standard deviation --- */
const sph = (h, f) => h <= 0 ? 0 : f.c0 + f.c * (h < f.a ? 1.5 * h / f.a - .5 * (h / f.a) ** 3 : 1);
function solveInv(A) {   /* Gauss–Jordan inverse with partial pivoting (small systems) */
  const n = A.length, M = A.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => i === j ? 1 : 0)]);
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c] || 1e-12; for (let j = 0; j < 2 * n; j++) M[c][j] /= d;
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c]; if (f) for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[c][j]; } }
  return M.map(r => r.slice(n));
}
let KR = null;
function krigInit() {
  const cv = coverGrid(), r = rng(2024), pts = [], NB = 12, HM = 1.3;
  for (let a = 0; a < 10; a++) for (let b = 0; b < 9; b++) { const i = Math.min(HXN - 1, Math.floor((a + r()) * HXN / 10)), j = Math.min(HYN - 1, Math.floor((b + r()) * HYN / 9)), k = j * HXN + i; pts.push([tileX(i), tileY(j), cv[k], k]); }
  const n = pts.length, sum = new Float64Array(NB), cnt = new Float64Array(NB);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]); if (d < HM) { const b = Math.floor(d / HM * NB); sum[b] += (pts[i][2] - pts[j][2]) ** 2; cnt[b]++; } }
  const gam = []; for (let b = 0; b < NB; b++) if (cnt[b]) gam.push([(b + .5) / NB * HM, sum[b] / (2 * cnt[b]), cnt[b]]);
  const gmax = Math.max(...gam.map(g => g[1]), 1e-6); let fit = null;
  for (let ia = 0; ia < 40; ia++) for (let ic = 0; ic <= 10; ic++) {
    const a = .12 + ia * .04, c0 = gmax * ic / 20; let num = 0, den = 0;
    for (const [h, g, w] of gam) { const f = h < a ? 1.5 * h / a - .5 * (h / a) ** 3 : 1; num += w * f * (g - c0); den += w * f * f; }
    const c = Math.max(0, num / (den || 1)), F = { a, c0, c }; let e = 0; for (const [h, g, w] of gam) e += w * (g - sph(h, F)) ** 2;
    if (!fit || e < fit.e) fit = { ...F, e };
  }
  const G = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i === n || j === n ? (i === j ? 0 : 1) : sph(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]), fit)));
  const Gi = solveInv(G), z = new Float32Array(LN), v = new Float32Array(LN), g = new Float64Array(n + 1), samp = new Int16Array(LN).fill(-1);
  pts.forEach((p, q) => { samp[p[3]] = q; });
  let zmax = 1e-6, vmax = 1e-6;
  for (let k = 0; k < LN; k++) {
    const x = tileX(k % HXN), y = tileY((k / HXN) | 0);
    for (let i = 0; i < n; i++) g[i] = sph(Math.hypot(x - pts[i][0], y - pts[i][1]), fit); g[n] = 1;
    let zz = 0, vv = 0; for (let i = 0; i <= n; i++) { let l = 0; const Gr = Gi[i]; for (let j = 0; j <= n; j++) l += Gr[j] * g[j]; if (i < n) zz += l * pts[i][2]; vv += l * g[i]; }
    z[k] = Math.max(0, zz); v[k] = Math.max(0, vv); vmax = Math.max(vmax, v[k]);
  }
  /* scale by the 97th percentile, so a few extrapolated tiles cannot flatten the surface */
  { const zs_ = Float32Array.from(z).sort(); zmax = Math.max(1e-6, zs_[Math.floor(zs_.length * .97)]); }
  KR = { pts, gam, fit, z, v, zmax, vmax, samp, gmax };
}
function krigTile(t, k, o) {
  const s = t - T.krig, d = dimT(), q = KR.samp[k], R = tileR(k);
  const zs = Math.min(1.15, KR.z[k] / KR.zmax), sd = Math.sqrt(KR.v[k] / KR.vmax);
  const rise = popJ((s - 1.3 - R * .45) / .55), unc = smooth(2.5, 3.1, s);
  if (q >= 0) {   /* a sample: a needle first, then a marker on the surface */
    const zz = Math.min(1.15, KR.pts[q][2] / KR.zmax), pin = popJ((s - .15 - q / KR.pts.length * .9) / .35), col = mix3(LPAL.a, LPAL.hot, .4);
    o[0] = (.02 + .36 * zz) * pin + .02; o[1] = 0; o[2] = 0; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .7 * pin; return;
  }
  if (rise <= 0) { flatT(o); return; }
  const base = mix3(d, zs > .55 ? mix3(LPAL.a, LPAL.hot, Math.min(1, (zs - .55) / .45)) : LPAL.a, .35 + .6 * Math.min(1, zs)), col = mix3(base, mix3(d, LPAL.cool, .35 + .65 * sd), unc * .85);
  o[0] = (.015 + .36 * Math.pow(zs, 1.1)) * rise; o[1] = zs * 10; o[2] = .5; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = (.18 + .5 * Math.min(1, zs)) * rise * (1 - .5 * unc) + unc * .35 * sd;
}

/* --- percolation: tiles whose built area is above θ are occupied; θ falls and the largest connected cluster
   (4-neighbour) jumps from scattered islands to one spanning city --- */
let PC = null;
function largestCluster(cv, th, lab) {
  lab.fill(-1); let best = 0, bid = -1, occ = 0, id = 0; const st = [];
  for (let k0 = 0; k0 < LN; k0++) { if (cv[k0] <= th || lab[k0] >= 0) continue; let sz = 0; st.push(k0); lab[k0] = id;
    while (st.length) { const k = st.pop(), i = k % HXN, j = (k / HXN) | 0; sz++;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= HXN || jj >= HYN) continue; const kk = jj * HXN + ii; if (cv[kk] > th && lab[kk] < 0) { lab[kk] = id; st.push(kk); } } }
    occ += sz; if (sz > best) { best = sz; bid = id; } id++; }
  return { best, bid, occ };
}
function percInit() {
  const cv = coverGrid(), lab = new Int32Array(LN), NT = 64, th = [], Pi = [], p = [];
  let inside = 0; for (let k = 0; k < LN; k++) if (!RC || RC.uv(tileX(k % HXN), tileY((k / HXN) | 0)).every(v => v >= 0 && v <= 1)) inside++;
  for (let i = 0; i < NT; i++) { const v = 1.15 * (1 - i / (NT - 1)) + .01, r = largestCluster(cv, v, lab); th.push(v); Pi.push(r.occ ? r.best / r.occ : 0); p.push(r.occ / inside); }
  let ic = 1; for (let i = 1; i < NT; i++) if (Pi[i] - Pi[i - 1] > Pi[ic] - Pi[ic - 1]) ic = i;
  PC = { th, Pi, p, ic, thc: (th[ic] + th[ic - 1]) / 2, pc: (p[ic] + p[ic - 1]) / 2, lab, cur: null, inside };
}
const percTh = t => PC ? keyAt([[0, 1.1], [.5, 1.1], [2.6, .03], [3.4, PC.thc]], t - T.perc) : 1;
function percTile(t, k, o) {
  const s = t - T.perc, cv = COVER, th = percTh(t);
  if (!PC.cur || PC.cur.th !== th) PC.cur = { th, ...largestCluster(cv, th, PC.lab) };
  if (cv[k] <= th) { flatT(o); return; }
  const big = PC.lab[k] === PC.cur.bid, d = dimT(), col = big ? mix3(LPAL.a, LPAL.hot, .25 + .3 * clamp(cv[k])) : mix3(d, LPAL.cool, .35 + .3 * clamp(cv[k]));
  o[0] = big ? .1 + .14 * clamp(cv[k]) : .04 + .05 * clamp(cv[k]); o[1] = big ? 3 : 0; o[2] = .3; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = big ? .55 : .2;
}

/* --- DLA: random walkers stick to a growing cluster (Witten & Sander 1981), the classic fractal model of urban
   growth; its mass–radius dimension stands beside the cities' D₀ --- */
let DL = null;
function dlaInit() {
  const r = rng(1981), occ = new Uint8Array(LN), order = new Int32Array(LN).fill(-1), ci = HXN >> 1, cj = HYN >> 1, c0 = cj * HXN + ci;
  occ[c0] = 1; order[c0] = 0; let n = 1, rmax = 1; const lim = Math.min(ci, cj) - 2, N = Math.min(900, Math.floor(LN * .3));
  const nb = (i, j) => (i > 0 && occ[j * HXN + i - 1]) || (i < HXN - 1 && occ[j * HXN + i + 1]) || (j > 0 && occ[(j - 1) * HXN + i]) || (j < HYN - 1 && occ[(j + 1) * HXN + i]);
  for (let guard = 0; n < N && rmax < lim && guard < 40000; guard++) {
    const R0 = rmax + 4, an = r() * 6.2832; let i = Math.round(ci + R0 * Math.cos(an)), j = Math.round(cj + R0 * Math.sin(an));
    for (let st = 0; st < 20000; st++) {
      const m = (r() * 4) | 0; i += m === 0 ? 1 : m === 1 ? -1 : 0; j += m === 2 ? 1 : m === 3 ? -1 : 0;
      const dd = Math.hypot(i - ci, j - cj); if (dd > R0 * 2.2 || i < 1 || j < 1 || i >= HXN - 1 || j >= HYN - 1) break;
      if (nb(i, j) && !occ[j * HXN + i]) { occ[j * HXN + i] = 1; order[j * HXN + i] = n++; rmax = Math.max(rmax, dd); break; }
    }
  }
  /* mass–radius: N(r) inside r, fitted over 2 ≤ r ≤ 0.7·rmax (in tiles) */
  const X = [], Y = []; for (let rr = 2; rr <= rmax * .7; rr += .5) { let c = 0; for (let k = 0; k < LN; k++) if (occ[k] && Math.hypot(k % HXN - ci, ((k / HXN) | 0) - cj) <= rr) c++; X.push(Math.log(rr)); Y.push(Math.log(c)); }
  DL = { order, n, rmax, X, Y, fit: olsFit(X, Y) };
}
function dlaTile(t, k, o) {
  const s = t - T.dla, a = DL.order[k]; if (a < 0) { flatT(o); return; }
  const shown = DL.n * Math.pow(clamp((s - .2) / 2.6), 1.25), age = a / DL.n;
  if (a > shown) { flatT(o); return; }
  const fresh = clamp(1 - (shown - a) / (DL.n * .06)), col = mix3(mix3(LPAL.hot, LPAL.a, Math.min(1, age * 1.6)), LPAL.cool, Math.max(0, age - .6) * 1.6);
  o[0] = .03 + .26 * Math.pow(1 - age, .7) + .05 * fresh; o[1] = age * 9; o[2] = .4; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .3 + .5 * fresh;
}

/* --- central places (Christaller, K = 3): three nested hexagonal lattices anchored on the main density peak; each
   tile belongs to the market area of its nearest place, the higher orders spaced √3 apart and turned 30° --- */
let CPL = null;
function cptInit() {
  const P0 = RC ? RC.C[0] : [0, 0], d1 = 1.25, L = [], per = [];
  for (let lv = 0; lv < 3; lv++) {
    const d = d1 / Math.pow(Math.sqrt(3), lv), rot = lv * Math.PI / 6, u = [d * Math.cos(rot), d * Math.sin(rot)], v = [d * Math.cos(rot + Math.PI / 3), d * Math.sin(rot + Math.PI / 3)], pts = [];
    for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) { const x = P0[0] + a * u[0] + b * v[0], y = P0[1] + a * u[1] + b * v[1]; if (Math.abs(x) < EXT * SA + d && Math.abs(y) < EXT + d) pts.push([x, y]); }
    L.push(pts);
  }
  const near = new Int32Array(LN * 3), edge = new Float32Array(LN * 3), place = new Int8Array(LN).fill(-1), cnt = [0, 0, 0];
  for (let k = 0; k < LN; k++) { const x = tileX(k % HXN), y = tileY((k / HXN) | 0);
    for (let lv = 0; lv < 3; lv++) { let b1 = 1e9, b2 = 1e9, id = 0; L[lv].forEach(([px, py], q) => { const dd = Math.hypot(x - px, y - py); if (dd < b1) { b2 = b1; b1 = dd; id = q; } else if (dd < b2) b2 = dd; });
      near[k * 3 + lv] = id; edge[k * 3 + lv] = b2 - b1; } }
  const half = EXT * SA / HXN * 1.05;
  for (let lv = 2; lv >= 0; lv--) L[lv].forEach(([px, py]) => { const [i, j] = tileOf(px, py), k = j * HXN + i; if (Math.abs(tileX(i) - px) < half * 1.2 && Math.abs(tileY(j) - py) < half * 1.2 && Math.abs(px) < EXT * SA && Math.abs(py) < EXT) { place[k] = lv; } });
  for (let lv = 0; lv < 3; lv++) cnt[lv] = L[lv].filter(([x, y]) => Math.abs(x) < EXT * SA && Math.abs(y) < EXT).length;
  CPL = { L, near, edge, place, cnt, d1 };
}
function cptTile(t, k, o) {
  const s = t - T.cpt, cv = coverGrid(), R = tileR(k), d = dimT();
  const lvOn = s < .4 ? -1 : s < 1.4 ? 0 : s < 2.4 ? 1 : 2, lvK = Math.max(0, lvOn);
  if (lvOn < 0) { flatT(o); return; }
  const rise = popJ((s - .4 - lvK * 1.0 - R * .35) / .45), id = CPL.near[k * 3 + lvK], ed = CPL.edge[k * 3 + lvK], tsz = 2 * EXT * SA / HXN;
  const border = ed < tsz * .9, tint = [LPAL.a, LPAL.cool, mix3(LPAL.a, LPAL.hot, .5)][((id * 7) % 3 + 3) % 3];
  const pl = CPL.place[k], isPlace = pl >= 0 && pl <= lvK;
  let col = mix3(d, tint, border ? .12 : .22 + .25 * clamp(cv[k])), h = .015 + .05 * clamp(cv[k]);
  if (border) h += .025;
  if (isPlace) { h = [.46, .3, .18][pl]; col = mix3(LPAL.hot, LPAL.a, pl * .35); }
  o[0] = h * Math.max(rise, lvOn > lvK ? 1 : rise); o[1] = 0; o[2] = 0; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = isPlace ? .8 : border ? .05 : .2 + .2 * clamp(cv[k]);
}

/* --- accessibility (Hansen 1959): A_i = Σ_j D_j e^(−β d_ij) over the built area, for a sweep of β; and the gravity
   flows T_ij = P_i P_j / d_ij² between the density peaks --- */
let AC = null;
const AC_B = [8, 5, 3, 2, 1.3, .8];
function accInit() {
  const cv = coverGrid(), src = [];
  for (let j = 0; j < HYN; j += 2) for (let i = 0; i < HXN; i += 2) { let m = 0, c = 0; for (let dj = 0; dj < 2; dj++) for (let di = 0; di < 2; di++) if (i + di < HXN && j + dj < HYN) { m += cv[(j + dj) * HXN + i + di]; c++; } if (m > 0) src.push([tileX(Math.min(HXN - 1, i + .5)), tileY(Math.min(HYN - 1, j + .5)), m]); }
  const A = AC_B.map(b => { const a = new Float32Array(LN); let mx = 1e-9; for (let k = 0; k < LN; k++) { const x = tileX(k % HXN), y = tileY((k / HXN) | 0); let v = 0; for (const [sx, sy, m] of src) v += m * Math.exp(-b * Math.hypot(x - sx, y - sy)); a[k] = v; if (v > mx) mx = v; } for (let k = 0; k < LN; k++) a[k] /= mx; return a; });
  const P = (RC ? RC.C : centresS(T.acc).filter(c => c[3] > 0)).slice(0, 6), fl = [];
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) fl.push([i, j, P[i][3] * P[j][3] / Math.max(.05, Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1])) ** 2]);
  const fm = Math.max(...fl.map(f => f[2]), 1e-9); fl.forEach(f => { f[2] /= fm; });
  AC = { A, P, fl };
}
const accB = t => keyAt([[0, 8], [.7, 8], [2.3, .8], [3.3, 2]], t - T.acc);
function accField(t, k) { const b = accB(t), lb = Math.log(b), L = AC_B.map(Math.log); let i = 0; while (i < L.length - 2 && lb < L[i + 1]) i++; const f = clamp((L[i] - lb) / (L[i] - L[i + 1])); return lerp(AC.A[i][k], AC.A[i + 1][k], f); }
function accTile(t, k, o) {
  const a = accField(t, k), d = dimT(), col = a > .7 ? mix3(LPAL.a, LPAL.hot, (a - .7) / .3) : mix3(mix3(d, LPAL.cool, .5), LPAL.a, a / .7);
  o[0] = .012 + .36 * Math.pow(a, 1.25); o[1] = a * 12; o[2] = .6; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .1 + .55 * a;
}

/* --- isochrones: travel time from the main centre, the eikonal equation |∇T| = 1/v solved by Dijkstra on the
   8-neighbour tile grid; the speed rises with the built area (a schematic assumption, 12–36 km/h) --- */
let IS = null;
function isoInit() {
  const cv = coverGrid(), T_ = new Float32Array(LN).fill(Infinity), P0 = RC ? RC.C[0] : [0, 0], [ci, cj] = tileOf(P0[0], P0[1]), s0 = cj * HXN + ci;
  const v = k => 12 + 24 * clamp(cv[k]), hkm = kmW(2 * EXT * SA / HXN);   /* km/h, km per tile */
  T_[s0] = 0; const heap = [[0, s0]], push = e => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length) { const [tt, k] = pop(); if (tt > T_[k]) continue; const i = k % HXN, j = (k / HXN) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= HXN || jj >= HYN) continue;
      const kk = jj * HXN + ii, km = hkm * Math.hypot(di, dj), nt = tt + km / ((v(k) + v(kk)) / 2) * 60; if (nt < T_[kk]) { T_[kk] = nt; push([nt, kk]); } } }
  let tmax = 0; for (let k = 0; k < LN; k++) if (isFinite(T_[k])) tmax = Math.max(tmax, T_[k]);
  const tileKm2 = hkm * kmW(2 * EXT / HYN), curve = []; for (let m = 0; m <= 60; m++) { const tau = tmax * m / 60; let c = 0; for (let k = 0; k < LN; k++) if (T_[k] <= tau) c++; curve.push([tau, c * tileKm2]); }
  let r15 = 0; for (let k = 0; k < LN; k++) if (T_[k] <= 15) r15++;
  IS = { T: T_, tmax, curve, r15: r15 * tileKm2, P0 };
}
const isoTau = t => IS ? IS.tmax * inout(span(t - T.iso, .3, 3.1)) : 0;
function isoTile(t, k, o) {
  const tt = IS.T[k], tau = isoTau(t); if (!(tt <= tau)) { flatT(o); return; }
  const band = Math.floor(tt / 5), d = dimT(), front = clamp(1 - (tau - tt) / 4), q = 1 - tt / IS.tmax;
  const col = mix3(mix3(d, band % 2 ? LPAL.cool : LPAL.a, .5 + .45 * q), LPAL.hot, .7 * front);
  o[0] = .02 + .36 * Math.pow(Math.max(0, 1 - band * 5 / IS.tmax), 1.3) + .04 * front; o[1] = tt / 5; o[2] = .9; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .35 + .2 * q + .45 * front;
}

/* one frame of the land: the current reading, morphing from the previous one in a travelling wave of tiles */
const LSC = ["hes", "kde", "rip", "krig", "zipf", "perc", "cities", "dla", "huff", "cpt", "acc", "iso", "lap", "div", "lisa"];
function landStep(t, dt) {
  if (t >= T.phase && !KD) kdeInit();
  if (t >= T.kde && !RP) ripInit();
  if (t >= T.rip && !ZP) zipfInit();
  if (t >= T.zipf && !CP) citiesInit();
  /* the new readings are prepared one scene ahead, so no frame waits on them */
  if (t >= T.rip && !KR) krigInit(); if (t >= T.zipf && !PC) percInit(); if (t >= T.cities && !DL) dlaInit();
  if (t >= T.dla && !CPL) cptInit(); if (t >= T.huff && !AC) accInit(); if (t >= T.cpt && !IS) isoInit();
  if (KD) kdeISE();
  if (t >= T.lap && t < T.cls + 1) lapStep(t, dt);
}
function landScene(id, t, pre) {
  const C = centres(t), o = [0, 0, 0, 0, 0, 0, 0], out = LBUF[pre ? 1 : 0];
  let mx = 0, sc = 0, pal = null, beta = 0, acc = null;
  if (id === "kde") { if (!KD) kdeInit(); mx = kdeField(t); }
  if (id === "rip") { if (!RP) ripInit(); RP.r = ripR(t); }
  if (id === "zipf" && !ZP) zipfInit();
  if (id === "cities" && !CP) citiesInit();
  if (id === "krig" && !KR) krigInit(); if (id === "perc" && !PC) percInit(); if (id === "dla" && !DL) dlaInit();
  if (id === "cpt" && !CPL) cptInit(); if (id === "acc" && !AC) accInit(); if (id === "iso" && !IS) isoInit();
  if (id === "huff") { pal = HUFFC(); beta = huffB(t); acc = [0, 0, 0, 0, 0]; }
  if (id === "lap") { if (!LAP.u) lapInit(); for (let j = 0; j < HYN; j++) for (let i = 0; i < HXN; i++) sc = Math.max(sc, Math.abs(lapOf(LAP.v, i, j))); LAP.sc = LAP.sc ? lerp(LAP.sc, sc, .12) : sc; sc = Math.max(LAP.sc * .6, 1e-4); }
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const x = tileX(i), y = tileY(j);
    if (id === "hes") hesTile(t, x, y, C, o); else if (id === "kde") kdeTile(k, mx, o); else if (id === "huff") huffTile(C, beta, x, y, o, pal, acc); else if (id === "lap") lapTile(i, j, k, sc, o); else if (id === "lisa") lisaTile(t, k, o); else if (id === "rip") ripTile(t, x, y, o); else if (id === "zipf") zipfTile(t, k, o); else if (id === "cities") citiesTile(t, x, y, o);
    else if (id === "krig") krigTile(t, k, o); else if (id === "perc") percTile(t, k, o); else if (id === "dla") dlaTile(t, k, o);
    else if (id === "cpt") cptTile(t, k, o); else if (id === "acc") accTile(t, k, o); else if (id === "iso") isoTile(t, k, o); else divTile(t, x, y, o);
    out.set(o, k * 7);
  }
  if (acc && !pre) { const S = acc.reduce((a, v) => a + v, 0) || 1; SHARES = acc.map(v => v / S); }
  return out;
}
function landFrame(t) {
  let si = 0; LSC.forEach((id, i) => { if (t >= T[id]) si = i; });
  const cur = landScene(LSC[si], t, false), tt = t - T[LSC[si]];
  const morph = si > 0 && tt < 1.3, prev = morph ? landScene(LSC[si - 1], t, true) : null;
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const x = tileX(i), y = tileY(j), r = Math.hypot(x, y);
    let m = 1, crest = 0;
    if (morph) { const z = clamp((tt * 1.5 - r * .55) / .45); m = inout(z); crest = .07 * Math.sin(Math.PI * z); }
    const rise = si === 0 ? popJ((tt * 1.15 - r * 1.1) / .7) : 1, c = k * 7;
    const v = q => prev ? lerp(prev[c + q], cur[c + q], m) : cur[c + q];
    LF[k * 4] = v(0) * rise + crest * (1 + .6 * Math.sin(i * 1.7 + j * 2.3)); LF[k * 4 + 1] = v(1); LF[k * 4 + 2] = v(2) * rise; LF[k * 4 + 3] = 0;
    LC[k * 4] = v(3); LC[k * 4 + 1] = v(4); LC[k * 4 + 2] = v(5); LC[k * 4 + 3] = v(6) * (1 + 2.2 * crest);
  }
  /* ambient occlusion: a tile beside taller tiles sits in their shade */
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const h = LF[k * 4]; let oc = 0;
    if (i > 0) oc += Math.max(0, LF[(k - 1) * 4] - h); if (i < HXN - 1) oc += Math.max(0, LF[(k + 1) * 4] - h);
    if (j > 0) oc += Math.max(0, LF[(k - HXN) * 4] - h); if (j < HYN - 1) oc += Math.max(0, LF[(k + HXN) * 4] - h);
    LF[k * 4 + 3] = Math.min(.85, oc * 2.6);
  }
  gl.bindTexture(gl.TEXTURE_2D, lfTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HXN, HYN, gl.RGBA, gl.FLOAT, LF);
  gl.bindTexture(gl.TEXTURE_2D, lcTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HXN, HYN, gl.RGBA, gl.FLOAT, LC);
}
const landY = (t, x, y) => { const [i, j] = tileOf(x, y); return LF[(j * HXN + i) * 4] * W.L; };
const landRise = (t, x, y) => clamp((t - T.hes) * 1.15 - Math.hypot(x, y) * 1.1);

/* the Hessian probe walks from a void over a corridor saddle up to the main centre */
const HPATH = [[-.2, -.5], [-.36, -.22], [-.15, -.02], [.06, .04]];
function hesProbe(t) {
  const HP = RC ? RC.path : HPATH, C = centres(t), q = inout(span(t, T.hes + 1.1, T.kde - .2)) * (HP.length - 1), i = Math.min(HP.length - 2, Math.floor(q)), f = q - i;
  const [x, y] = probeOn() ? UP.w : [lerp(HP[i][0], HP[i + 1][0], f), lerp(HP[i][1], HP[i + 1][1], f)];
  const H = hessC(C, x, y), h = RC ? 2 * RC.RX / RC.nx : 1e-4, gxp = gradC(C, x + h, y), gxm = gradC(C, x - h, y), gyp = gradC(C, x, y + h), gym = gradC(C, x, y - h);
  const JG = [(gxp[0] - gxm[0]) / (2 * h), (gyp[0] - gym[0]) / (2 * h), (gxp[1] - gxm[1]) / (2 * h), (gyp[1] - gym[1]) / (2 * h)];
  const diff = Math.max(Math.abs(H[0] - JG[0]), Math.abs(H[1] - JG[1]), Math.abs(H[1] - JG[2]), Math.abs(H[2] - JG[3]));
  return { x, y, H, JG, diff, e: eig2(H), C };
}
/* the 2×2 singular value decomposition: J = U Σ Vᵀ */
function svd2([a, b, c, d]) {
  const e = (a + d) / 2, f = (a - d) / 2, g = (c + b) / 2, h = (c - b) / 2, q = Math.hypot(e, h), r = Math.hypot(f, g);
  const s1 = q + r, s2 = Math.abs(q - r), a1 = Math.atan2(g, f), a2 = Math.atan2(h, e), th = (a2 - a1) / 2, ph = (a2 + a1) / 2;
  return { s1, s2, u1: [Math.cos(ph), Math.sin(ph)], u2: [-Math.sin(ph), Math.cos(ph)], th };
}
const DXN = 92, DYN = Math.round(92 / SA);
let flipAt = null, flipOrigin = [VW / 2, VH / 2], flipRate = 1;
const flipProg = t => flipAt === null ? 0 : (t - flipAt) * flipRate;
const FLIP_TOTAL = 2.05;   /* seconds of the iris at rate 1 */
const surfAlpha = t => Math.PI / 2 * (1 - inout(span(t, T.minimal + .4, T.mobius - .3)));
/* the screen-sized targets; rebuilt when the resolution steps (dynamic DPR, see perfFrame) */
let scene, finalT, depthRB, bw, bh, cw, ch, bA, bB, cA, cB, curDPR = 0;
function buildTargets(dpr) {
  for (const q of [scene, finalT, bA, bB, cA, cB]) if (q) { gl.deleteTexture(q.tex); gl.deleteFramebuffer(q.fb); }
  if (depthRB) gl.deleteRenderbuffer(depthRB);
  curDPR = dpr; cv.width = Math.round(VW * dpr); cv.height = Math.round(VH * dpr);
  const RT = (w, h) => target(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
  scene = RT(cv.width, cv.height); finalT = RT(cv.width, cv.height);
  depthRB = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depthRB);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, cv.width, cv.height);
  gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRB);
  bw = Math.max(2, cv.width >> 2); bh = Math.max(2, cv.height >> 2); cw = Math.max(2, cv.width >> 3); ch = Math.max(2, cv.height >> 3);
  bA = RT(bw, bh); bB = RT(bw, bh); cA = RT(cw, ch); cB = RT(cw, ch);
}
/* scene changes outside the land's own morphs: the relief turns into a 3D mosaic that travels out from the centre */
const MOS = { at: -1e9, si: -1, o: null, n: null };
const wVec = w => Float32Array.from([w.P, w.S, w.R, w.U, w.Uh, w.A, w.B, w.D, w.Ch, w.J, w.F, w.L, w.K, w.C]);
const LANDI = () => [ORDER.indexOf("kde"), ORDER.indexOf("lisa")];
buildTargets(DPR);

/* ---------------- simulations ---------------- */
let steps = 0, ufSteps = 0;
const FP = { D: .08, R: .025, kap: 0, beta: 0, lam: 0 };
function stepForm(seed) {
  const [src, dst] = us, u = PR.form.u;
  gl.useProgram(PR.form.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, UW, UH);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(u.s, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, aTex); gl.uniform1i(u.aT, 1);
  gl.uniform2f(u.px, 1 / UW, 1 / UH); gl.uniform1f(u.sa, SA);
  gl.uniform1f(u.D, FP.D); gl.uniform1f(u.R, FP.R); gl.uniform1f(u.kap, FP.kap); gl.uniform1f(u.beta, FP.beta); gl.uniform1f(u.lam, FP.lam);
  gl.uniform4fv(u.seed, seed || [0, 0, 0, 0]);
  gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.activeTexture(gl.TEXTURE0);
  us = [dst, src]; ufSteps++;
}
function stepGS(wave) {
  const [src, dst] = gs, u = PR.gs.u;
  gl.useProgram(PR.gs.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, SW, SH);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(u.s, 0);
  gl.uniform2f(u.px, 1 / SW, 1 / SH); gl.uniform1f(u.sa, SA); gl.uniform3fv(u.wave, wave || [0, 0, 0]); gl.uniform1fv(u.lanes, LANES);
  gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.activeTexture(gl.TEXTURE0);
  gs = [dst, src]; steps++;
}
function readU() { const d = new Float32Array(UW * UH * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, us[0].fb); gl.readPixels(0, 0, UW, UH, gl.RGBA, gl.FLOAT, d); const o = new Float32Array(UW * UH); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; return o; }

/* seeds of the governing form: the origin and four settlements (synthetic) */
const SEEDS = [{ t: T.base + .05, x: .5, y: .5, r: 5 / UH }];
for (let i = 0; i < 4; i++) { const a = rand() * 6.283, d = .16 + rand() * .14; SEEDS.push({ t: T.base + .45 + i * .22, x: .5 + Math.cos(a) * d / SA, y: .5 + Math.sin(a) * d, r: 3 / UH }); }

/* A: synthetic development potential (three poles), its noisy raw estimate,
   and the manuscript's Jacobi sweep, run for real on an AW×AH grid */
const A_TRUE = new Float32Array(AW * AH), A_RAW = new Float32Array(AW * AH);
let A_CUR = new Float32Array(AW * AH), jac = { m: 0, norms: [] };
const POLES = [[-.36, -.1, 1, .2], [.3, .2, .85, .15], [.02, -.3, .6, .12]];
for (let j = 0; j < AH; j++) for (let i = 0; i < AW; i++) {
  const x = ((i + .5) / AW - .5) * SA, y = (j + .5) / AH - .5;
  let a = 0; for (const [px, py, h, s] of POLES) a += h * Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * s * s));
  const k = j * AW + i; A_TRUE[k] = clamp(a); A_RAW[k] = clamp(a + (rand() - .5) * .5);
}
const ALPHA = 12;
function jacobiSweep() {
  const nxt = new Float32Array(AW * AH); let d2 = 0;
  for (let j = 0; j < AH; j++) for (let i = 0; i < AW; i++) {
    const k = j * AW + i, at = (ii, jj) => A_CUR[clamp(jj, 0, AH - 1) * AW + clamp(ii, 0, AW - 1)];
    const v = clamp((A_RAW[k] + ALPHA * (at(i + 1, j) + at(i - 1, j) + at(i, j + 1) + at(i, j - 1))) / (1 + 4 * ALPHA));
    d2 += (v - A_CUR[k]) ** 2; nxt[k] = v;
  }
  A_CUR = nxt; jac.m++; jac.norms.push(Math.sqrt(d2 / (AW * AH)));
}
function uploadA() { gl.bindTexture(gl.TEXTURE_2D, aTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, AW, AH, gl.RED, gl.FLOAT, A_CUR); }

/* change classes (δ = 0.1) and residual-style Moran's I on Δu, computed from two snapshots */
let U0 = null, CL = null;
/* the change classes for a threshold δ (0.1 in the manuscript; the explore slider can move it) */
let CLSRC = null;
function classesFor(delta) {
  if (!CLSRC || !CL) return;
  const { U1, dlt } = CLSRC, K = new Float32Array(UW * UH * 4); let nd = 0, ns = 0, ng = 0;
  for (let i = 0; i < UW * UH; i++) {
    const d = dlt[i], settled = U0[i] > .02 || U1[i] > .02, c = d < -delta ? 0 : d > delta ? 1 : .5;
    K[i * 4] = c; K[i * 4 + 1] = settled ? 1 : 0; K[i * 4 + 2] = d; K[i * 4 + 3] = U1[i];
    if (settled) { if (c === 0) nd++; else if (c === 1) ng++; else ns++; }
  }
  gl.bindTexture(gl.TEXTURE_2D, kTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, UW, UH, gl.RGBA, gl.FLOAT, K);
  const tot = nd + ns + ng || 1; Object.assign(CL, { d: nd / tot, s: ns / tot, g: ng / tot, n: tot, delta });
}
function classify() {
  const U1 = readU();
  const dlt = new Float32Array(UW * UH);
  for (let i = 0; i < UW * UH; i++) dlt[i] = U1[i] - U0[i];
  CLSRC = { U1, dlt };
  /* Moran's I with rook contiguity on a 2× decimated grid */
  const w = UW >> 1, h = UH >> 1, x = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) x[j * w + i] = dlt[(j * 2) * UW + i * 2];
  const n = w * h; let mean = 0; for (const v of x) mean += v; mean /= n;
  let num = 0, den = 0, S0 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = x[j * w + i] - mean; den += a * a;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= w || jj >= h) continue; num += a * (x[jj * w + ii] - mean); S0++; }
  }
  CL = { I: n / S0 * num / (den || 1), d: 0, s: 0, g: 0, n: 0, delta: .1 };
  classesFor(XP.delta ?? .1);
  if (WK) { WQ.lisa = { id: ++WQ.lisaId, dlt, U0, U1 }; WK.postMessage({ type: "lisa", id: WQ.lisaId, dlt, U0, U1 }); }
  else LISA = lisaFrom(dlt, U0, U1);
}
/* local Moran on the tile grid: z of Δu over settled tiles, rook W row-standardised, 99 conditional permutations */
let LISA = null;
/* ---------------- the worker: KDE tiles, the ISE sweep and the LISA permutations off the main thread ---------------- */
let WK = null;
const WQ = { kde: null, kdeBusy: false, lisaId: 0, lisa: null };
function workerDown() {
  WK = null; WQ.kdeBusy = false;
  if (KD && KD.iseAsync && KD.ise.length < 28) { KD.iseAsync = false; KD.ise = []; }
  if (WQ.lisa && CL) { const q = WQ.lisa; WQ.lisa = null; LISA = lisaFrom(q.dlt, q.U0, q.U1); }
}
if (!qs.has("gxnoworker")) try {   /* ?gxnoworker keeps everything on the main thread (for comparison) */
  const src = `"use strict";const rng = ${rng};let LN, HXN, HYN, UW, UH;${kdeCore}${iseCore}${lisaFrom}
onmessage = e => { const m = e.data;
  if (m.type === "init") { ({ LN, HXN, HYN, UW, UH } = m); return; }
  if (m.type === "kde") { const r = kdeCore(m.P, m.W, m.h, m.XS, m.YS); postMessage({ type: "kde", f: r.f, mx: r.mx }, [r.f.buffer]); }
  else if (m.type === "ise") postMessage({ type: "ise", ise: iseCore(m.P, m.G, m.Z, m.dA) });
  else if (m.type === "lisa") postMessage({ type: "lisa", id: m.id, L: lisaFrom(m.dlt, m.U0, m.U1) });
};`;
  const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
  WK = new Worker(url); URL.revokeObjectURL(url);
  WK.postMessage({ type: "init", LN, HXN, HYN, UW, UH });
  WK.onmessage = e => { const m = e.data;
    if (m.type === "kde") { WQ.kde = m; WQ.kdeBusy = false; }
    else if (m.type === "ise" && KD) { KD.ise = m.ise; KD.hopt = m.ise.reduce((a, b) => b[1] < a[1] ? b : a)[0]; }
    else if (m.type === "lisa" && WQ.lisa && m.id === WQ.lisa.id) { WQ.lisa = null; if (CL) LISA = m.L; } };
  WK.onerror = e => { e.preventDefault(); try { WK.terminate(); } catch (er) {} workerDown(); };
} catch (e) { WK = null; }
function lisaFrom(dlt, U0, U1) {
  const x = new Float32Array(LN), cnt = new Float32Array(LN), ok = new Float32Array(LN);
  for (let j = 0; j < UH; j++) for (let i = 0; i < UW; i++) {
    const k = Math.min(HYN - 1, Math.floor(j * HYN / UH)) * HXN + Math.min(HXN - 1, Math.floor(i * HXN / UW)), q = j * UW + i;
    x[k] += dlt[q]; cnt[k]++; if (U0[q] > .02 || U1[q] > .02) ok[k]++;
  }
  const z = new Float32Array(LN).fill(NaN), idx = [];
  for (let k = 0; k < LN; k++) { x[k] /= cnt[k] || 1; if (cnt[k] && ok[k] > cnt[k] * .5) idx.push(k); }
  const n = idx.length; if (n < 8) return null;
  let mu = 0; for (const k of idx) mu += x[k]; mu /= n; let sd = 0; for (const k of idx) sd += (x[k] - mu) ** 2; sd = Math.sqrt(sd / n) || 1;
  for (const k of idx) z[k] = (x[k] - mu) / sd;
  const lag = new Float32Array(LN).fill(NaN), I = new Float32Array(LN).fill(NaN), p = new Float32Array(LN).fill(1), quad = new Uint8Array(LN), nbn = new Uint8Array(LN);
  const r = rng(1995); let sI = 0, sZ = 0; const pts = [];
  for (const k of idx) {
    const i = k % HXN, j = (k / HXN) | 0; let s = 0, m = 0;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= HXN || jj >= HYN) continue; const v = z[jj * HXN + ii]; if (!isNaN(v)) { s += v; m++; } }
    if (!m) continue;
    lag[k] = s / m; I[k] = z[k] * lag[k]; nbn[k] = m; sI += I[k]; sZ += z[k] * z[k];
    let c = 0; for (let q = 0; q < 99; q++) { let ss = 0; for (let e = 0; e < m; e++) { let o; do { o = idx[(r() * n) | 0]; } while (o === k); ss += z[o]; } if (Math.abs(z[k] * ss / m) >= Math.abs(I[k])) c++; }
    p[k] = (c + 1) / 100;
    quad[k] = z[k] >= 0 ? (lag[k] >= 0 ? 1 : 4) : (lag[k] >= 0 ? 2 : 3);   /* 1 HH, 2 LH, 3 LL, 4 HL */
    if (pts.length < 600 || r() < .3) pts.push([z[k], lag[k], p[k] <= .05 ? quad[k] : 0]);
  }
  const cnts = [0, 0, 0, 0, 0]; let nv = 0; for (const k of idx) if (!isNaN(I[k])) { nv++; if (p[k] <= .05) cnts[quad[k]]++; }
  const Iabs = idx.filter(k => !isNaN(I[k])).map(k => Math.abs(I[k])).sort((a, b) => a - b), I95 = Iabs[Math.floor(Iabs.length * .95)] || 1;
  /* Getis–Ord Gi*: the binary rook neighbourhood plus the tile itself, as a z score (Getis & Ord 1992, Ord & Getis 1995) */
  const xs = idx.map(k => x[k]), xb = xs.reduce((a, v) => a + v, 0) / n, S = Math.sqrt(xs.reduce((a, v) => a + v * v, 0) / n - xb * xb) || 1;
  let ghot = 0, gcold = 0; const gi = new Float32Array(LN).fill(NaN);
  for (const k of idx) {
    const i = k % HXN, j = (k / HXN) | 0; let sw = 1, sx = x[k];
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= HXN || jj >= HYN) continue; const kk = jj * HXN + ii; if (!isNaN(z[kk])) { sw++; sx += x[kk]; } }
    const g = (sx - xb * sw) / (S * Math.sqrt((n * sw - sw * sw) / (n - 1)));
    gi[k] = g; if (g > 1.96) ghot++; else if (g < -1.96) gcold++;
  }
  return { z, lag, I, p, quad, idx, n: nv, Ig: sI / (sZ || 1), cnts, pts: pts.slice(0, 900), I95, perm: Float32Array.from(idx.map(k => z[k])), gi, ghot, gcold };
}

/* box counting on the street fabric of this frame */
let M = null;
const cellWorld = (i, j) => [((i + .5) / SW * 2 - 1) * EXT * SA, ((j + .5) / SH * 2 - 1) * EXT];
function measure() {
  const data = new Float32Array(SW * SH * 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, gs[0].fb); gl.readPixels(0, 0, SW, SH, gl.RGBA, gl.FLOAT, data);
  const i0 = Math.floor(SW / 2 * (1 - 1 / EXT)), i1 = Math.ceil(SW / 2 * (1 + 1 / EXT)), j0 = Math.floor(SH / 2 * (1 - 1 / EXT)), j1 = Math.ceil(SH / 2 * (1 + 1 / EXT));
  const occ = new Uint8Array(SW * SH), cells = [];
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const v = data[(j * SW + i) * 4 + 1]; if (v > .2) { occ[j * SW + i] = 1; cells.push(i, j, v); } }
  const levels = [];
  for (const s of [64, 32, 16, 8, 4]) {
    const boxes = []; let N = 0;
    for (let by = j0; by < j1; by += s) for (let bx = i0; bx < i1; bx += s) {
      let hit = 0;
      for (let y = by; y < Math.min(by + s, j1) && !hit; y++) for (let x = bx; x < Math.min(bx + s, i1); x++) if (occ[y * SW + x]) { hit = 1; break; }
      if (hit) { N++; boxes.push(bx, by); }
    }
    levels.push({ s, N, boxes });
  }
  const xs = levels.map(l => Math.log2(1 / l.s)), ys = levels.map(l => Math.log2(Math.max(1, l.N)));
  const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; syy += (ys[i] - my) ** 2; }
  M = { levels, D: sxy / sxx, r2: sxy * sxy / (sxx * syy || 1), b0: my - sxy / sxx * mx, xs, ys, cells, i0, i1, j0, j1 };
}

/* ---------------- camera ---------------- */
const sub3 = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]], cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const dot3 = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2], norm = a => { const l = Math.hypot(...a) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
const persp = (fy, a, n, f) => { const t = 1 / Math.tan(fy / 2), nf = 1 / (n - f); return [t/a,0,0,0, 0,t,0,0, 0,0,(f+n)*nf,-1, 0,0,2*f*n*nf,0]; };
function lookAt(e, c, u) { const z = norm(sub3(e, c)), x = norm(cross(u, z)), y = cross(z, x); return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot3(x,e),-dot3(y,e),-dot3(z,e),1]; }
function mul(a, b) { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k*4+j] * b[i*4+k]; o[i*4+j] = s; } return o; }
function project(m, x, y, z) { const cx = m[0]*x + m[4]*y + m[8]*z + m[12], cy = m[1]*x + m[5]*y + m[9]*z + m[13], w = m[3]*x + m[7]*y + m[11]*z + m[15]; return [(cx / w * .5 + .5) * VW, (1 - (cy / w * .5 + .5)) * VH, w]; }
const FOV = 32 * Math.PI / 180, D0 = 1 / Math.tan(FOV / 2), PROJ = persp(FOV, ASPECT, .1, 40);
const KEYS = [   /* t, elevation°, azimuth, distance, look-at z */
  [0, 89.9, 0, 1, 0], [T.horizon + 1.5, 89.9, 0, 1, 0], [T.einstein + 2.2, 57, -.5, .95, .05], [T.rt, 58, -.7, .95, .05],
  [T.rt + 1.1, 89.9, 0, 1, 0], [T.base + .2, 89.9, 0, 1, 0], [T.base + 1.7, 56, .35, .95, .05],
  [T.drum + 1.1, 42, .65, 1.0, .04, 0, .16], [T.chl + .3, 58, .85, 1.04, .03, 0, .16], [T.chl + 2.4, 40, 1.05, .98, .04, 0, .16], [T.chl + 4.6, 64, 1.22, 1.0, .03, 0, .16],
  [T.minimal - .3, 50, 1.35, 1.04, .03, 0, .18], [T.minimal + 1.0, 16, 1.6, 1.12, 0, .34, .2], [T.mobius + .9, 34, 2.3, 1.12, 0, .3, .2], [T.torus + .9, 42, 2.85, 1.3, 0, .28, .2],
  [T.jac + .2, 52, 3.05, 1.12, .03, 0, .15], [T.jac + 2.4, 38, 3.3, 1.04, .05, .03, .16],
  [T.phase + .4, 56, 3.5, 1.22, .03, 0, .15], [T.phase + 2.6, 46, 3.75, 1.16, .04, .02, .16],
  [T.hes + 1.6, 36, 4.05, 1.0, .05, .05, .16], [T.kde + 1.9, 48, 4.14, .98, .05, .04, .16], [T.rip + 1.9, 56, 4.23, 1.12, .05, .03, .16],
  [T.krig + 1.9, 44, 4.32, 1.06, .05, .04, .16], [T.zipf + 1.9, 32, 4.41, 1.06, .06, .07, .16], [T.perc + 1.9, 62, 4.5, 1.16, .04, .02, .16],
  [T.cities + 1.9, 58, 4.62, 1.14, .02, .03, .16], [T.dla + 1.9, 72, 4.7, 1.02, .03, 0, .14], [T.huff + 1.9, 52, 4.8, 1.26, .04, .03, .16],
  [T.cpt + 1.9, 66, 4.88, 1.18, .04, .02, .16], [T.acc + 1.9, 40, 4.97, 1.08, .05, .05, .16], [T.iso + 1.9, 54, 5.06, 1.12, .04, .03, .16],
  [T.lap + 1.9, 40, 5.14, 1.1, .05, .05, .16], [T.div + 1.9, 50, 5.22, 1.06, .04, 0, .15], [T.lisa + 2.0, 60, 5.33, 1.22, .04, 0, .15],
  /* the city: a low pass between the towers, a climb as the types change, an overview at the end */
  [T.cls + 1.0, 36, 5.45, 1.02, .04, 0, .14], [T.cls + 2.6, 22, 5.72, .86, .1, .03, .14], [T.cls + 4.4, 30, 5.98, .92, .08, .02, .13],
  [T.cls + 6.2, 46, 6.12, 1.0, .05, .01, .12], [T.cls + 7.6, 58, 6.2, 1.1, .04, 0, .1],
  [T.fractal + .9, 89.9, 6.2832, 1, 0], [T.formb, 89.9, 6.2832, 1, 0], [T.r1, 54, 5.86, .9, .12], [T.end + 4, 51, 5.66, .92, .1]
];
let MVP, EYE, TILT = 0, HGT = 0, camAz = 0, camEl = 0, camZoom = 1;
/* portrait screens: the field is taller than wide, so the camera steps back to keep it in frame */
const PORTRAIT = ASPECT < 1.2 ? Math.pow(1.2 / ASPECT, .25) : 1;
/* the camera rides a spline through the keys: cubic Hermite with Catmull–Rom tangents (non-uniform knots),
   limited Fritsch–Carlson style so a held key or a turning point never overshoots; velocity is continuous */
const KT = KEYS.map(k => k[0]), KV = KEYS.map(k => [k[1], k[2], k[3], k[4], k[5] || 0, k[6] || 0]);
const KM = KV.map((v, i) => v.map((_, c) => {
  if (i === 0 || i === KV.length - 1) return 0;
  const d0 = (KV[i][c] - KV[i - 1][c]) / (KT[i] - KT[i - 1] || 1e-6), d1 = (KV[i + 1][c] - KV[i][c]) / (KT[i + 1] - KT[i] || 1e-6);
  if (d0 * d1 <= 0) return 0;
  const m = (KV[i + 1][c] - KV[i - 1][c]) / (KT[i + 1] - KT[i - 1]);
  return Math.sign(m) * Math.min(Math.abs(m), 3 * Math.abs(d0), 3 * Math.abs(d1));
}));
function camAt(t) {
  let i = 0; while (i < KT.length - 2 && t >= KT[i + 1]) i++;
  const h = KT[i + 1] - KT[i] || 1e-6, u = clamp((t - KT[i]) / h), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return KV[i].map((a, c) => h00 * a + h10 * h * KM[i][c] + h01 * KV[i + 1][c] + h11 * h * KM[i + 1][c]);
}
function camera(t) {
  const [e0, a0, d_, tz, ty, sx] = camAt(t), held = e0 < 89;
  const elD = clamp(e0 + (held ? camEl : 0), 8, 89.9), el = elD * Math.PI / 180, az = a0 + camAz, d = D0 * d_ * camZoom * PORTRAIT;
  EYE = [d * Math.cos(el) * Math.sin(az), d * Math.sin(el) + ty, d * Math.cos(el) * Math.cos(az) + tz];
  MVP = mul(PROJ, lookAt(EYE, [0, ty, tz], [0, 1, 0]));
  if (sx) for (let c = 0; c < 4; c++) MVP[c * 4] += sx * MVP[c * 4 + 3];   /* lens shift */
  TILT = clamp((89.9 - elD) / 35);
  HGT = .11 * inout(span(t, T.formb, T.r1));
}

/* ---------------- scene weights ---------------- */
const RS = .07, RD = .6;
const funnel = r => (2 * Math.sqrt(RS * Math.max(r - RS, 0)) - .62) * .85;
function weights(t) {
    return {
    P: up(t, .2, .6) * down(t, T.horizon + .2, .9),
    Hz: up(t, T.horizon, .6) * down(t, T.einstein + .5, 1.3),
    S: up(t, T.einstein, 1) * down(t, T.rt + .2, 1),
    R: up(t, T.rt + .3, .9) * down(t, T.base, 1),
    U: up(t, T.base, .4) * down(t, T.drum, .7),
    Uh: up(t, T.base, .4) * down(t, T.drum, .7),
    A: 0, B: 0,
    D: up(t, T.drum, .9) * down(t, T.chl, .9),
    Ch: up(t, T.chl, .8) * down(t, T.minimal, .9),
    Mn: up(t, T.minimal - .1, 1) * down(t, T.jac, .9),
    J: up(t, T.jac, .8) * down(t, T.phase, .9),
    F: up(t, T.phase, .8) * down(t, T.hes, .9),
    L: up(t, T.hes, .7) * down(t, T.cls, .9),
    K: up(t, T.cls, .6) * down(t, T.fractal + .2, .8),
    C: up(t, T.fractal, .5)
  };
}
let W = weights(0);

/* ---------------- render ---------------- */
function blurPass(src, dst, dx, dy) {
  gl.useProgram(PR.blur.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, dst.w, dst.h);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(PR.blur.u.s, 0);
  gl.uniform2f(PR.blur.u.dir, dx / dst.w, dy / dst.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
let prevW = null;
function render(t) {
  prevW = W; W = weights(t); camera(t);
  const Cc = { bg: n3(PAL.bg), ink: n3(PAL.ink), a: n3(PAL.a), b: n3(PAL.b), hot: n3(PAL.hot), cool: n3(PAL.cool) };
  gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb); gl.viewport(0, 0, scene.w, scene.h);
  gl.clearColor(Cc.bg[0], Cc.bg[1], Cc.bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
  const u = PR.mesh.u; gl.useProgram(PR.mesh.p);
  const bind = (unit, t_, name) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t_); gl.uniform1i(u[name], unit); };
  cityAt(t);
  if (W.L > .002) { LPAL = { a: n3(PAL.a), ink: n3(PAL.ink), hot: n3(PAL.hot), cool: n3(PAL.cool) }; landFrame(t); }
  bind(0, gs[0].tex, "s"); bind(1, us[0].tex, "uT"); bind(2, aTex, "aT"); bind(3, kTex, "kT"); bind(4, lfTex, "lfT"); bind(5, lcTex, "lcT");
  gl.uniformMatrix4fv(u.mvp, false, MVP);
  const f1 = (n, v) => gl.uniform1f(u[n], v);
  f1("sa", SA); f1("ext", EXT); f1("hgt", HGT); f1("tilt", TILT); f1("paper", PAL.paper); f1("time", t);
  f1("grid", Math.max(.07 * clamp(TILT * 2) * W.C * (1 - span(t, T.c0, T.c0 + .8)), .26 * W.S, .12 * W.Mn));
  f1("gridN", W.S > .02 ? 10 : 4);
  f1("wP", W.P); f1("wS", W.S); f1("wR", W.R); f1("wU", W.U); f1("wUh", W.Uh); f1("wT", W.A); f1("wB", W.B); f1("wK", W.K); f1("wC", W.C);
  f1("TX", TX); f1("TY", TY); f1("sweep", SWEEP);
  f1("wJ", W.J); f1("wL", W.L); f1("jk", jacK(t)); f1("jt", t - T.jac); f1("ext", EXT);
  f1("rJ", (t - T.jac) * 1.15); f1("rF", (t - T.phase) * 1.15); f1("rCh", (t - T.chl) * 1.15);
  f1("CX", Math.round(HXN * 2.6)); f1("CY", Math.round(HYN * 2.6));
  f1("wF", W.F); f1("wCh", W.Ch); f1("chT", t - T.chl); f1("sunA", 2.35 + 1.25 * inout(span(t, T.cls, T.fractal + 1))); f1("shQ", QUAL > 1 ? 1 : 0);
  { const A = phaseA(t); gl.uniform4f(u.Aph, A[0], A[1], A[2], A[3]); const c = chlPair(t);
    gl.uniform4f(u.chA, c.A[0], c.A[1], c.A[2], c.wA); gl.uniform4f(u.chB, c.B[0], c.B[1], c.B[2], c.wB); f1("chS", c.sand); }
  f1("JX", JXN); f1("JY", JYN); f1("HX", HXN); f1("HY", HYN); f1("fogS", PORTRAIT * camZoom);
  /* the classes city changes its building types from 2.8 s into the scene */
  f1("cty", t >= T.cls && t < T.fractal + 1 ? 3.6 * inout(span(t, T.cls + 2.8, T.cls + 7.0)) : 0);
  /* the mosaic: started by a scene change that the land's own tile morph does not already carry */
  { const si = sceneAt(t), [l0, l1] = LANDI();
    if (si !== MOS.si) { const land = si >= l0 && si <= l1 && MOS.si >= l0 - 1 && MOS.si <= l1 && Math.abs(si - MOS.si) === 1;
      if (MOS.si >= 0 && !land && flipAt === null) { MOS.at = t; MOS.o = wVec(prevW || W); MOS.n = wVec(weights(T[ORDER[si]] + 1.3)); }
      MOS.si = si; }
    const mp = clamp((t - MOS.at) / 1.35, 0, 1), on = mp > 0 && mp < 1 && MOS.o;
    f1("mzP", mp); f1("mzOn", on ? 1 : 0);
    if (on) { gl.uniform1fv(u.wO, MOS.o); gl.uniform1fv(u.wN, MOS.n); } f1("MZX", 46); f1("MZY", Math.round(46 / SA)); }
  f1("wD", W.D); f1("DX", DXN); f1("DY", DYN); f1("Da", .8); f1("dtime", t - T.drum);
  f1("a1", 1); f1("a2", up(t, T.drum + .7, .7)); f1("a3", up(t, T.drum + 1.4, .7)); f1("a4", up(t, T.drum + 2.1, .7));
  f1("pr", .05 + .25 * sci(span(t, .2, T.horizon))); f1("rs", RS); f1("Rd", RD);
  for (const k of ["bg", "ink", "a", "b", "hot", "cool"]) gl.uniform3fv(u[{ a: "ca", b: "cb" }[k] || k], Cc[k]);
  gl.bindVertexArray(mesh); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
  if (W.Mn > .002) {
    const su = PR.surf.u; gl.useProgram(PR.surf.p); gl.uniformMatrix4fv(su.mvp, false, MVP);
    gl.uniform1f(su.paper, PAL.paper);
    for (const k of ["bg", "ink", "hot", "cool"]) gl.uniform3fv(su[k], Cc[k]); gl.uniform3fv(su.ca, Cc.a);
    gl.uniform1f(su.alpha, surfAlpha(t)); gl.uniform1f(su.m1, inout(span(t, T.mobius - .45, T.mobius + .75))); gl.uniform1f(su.m2, inout(span(t, T.torus - .45, T.torus + .75)));
    gl.uniform1f(su.spin, t * .38); gl.uniform1f(su.lift, .38); gl.uniform1f(su.grow, sci(W.Mn) * lerp(1.35, 1.05, inout(span(t, T.torus - .45, T.torus + .75)))); gl.uniform1f(su.fade, W.Mn);
    gl.bindVertexArray(surf); gl.drawElements(gl.TRIANGLES, sidx.length, gl.UNSIGNED_INT, 0);
  }
  gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(quad); gl.activeTexture(gl.TEXTURE0);
  if (PAL.glow > 0 && QUAL > 0) {
    gl.useProgram(PR.down.p); gl.bindFramebuffer(gl.FRAMEBUFFER, bA.fb); gl.viewport(0, 0, bw, bh);
    gl.bindTexture(gl.TEXTURE_2D, scene.tex); gl.uniform1i(PR.down.u.s, 0); gl.uniform3fv(PR.down.u.bg, Cc.bg);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    blurPass(bA, bB, 1, 0); blurPass(bB, bA, 0, 1); blurPass(bA, cA, 1, 0); blurPass(cA, cB, 0, 1); blurPass(cB, cA, 1.6, 0); blurPass(cA, cB, 0, 1.6);
  }
  const flipping = flipAt !== null;
  gl.bindFramebuffer(gl.FRAMEBUFFER, flipping ? finalT.fb : null); gl.viewport(0, 0, cv.width, cv.height);
  const cu = PR.comp.u; gl.useProgram(PR.comp.p);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, scene.tex); gl.uniform1i(cu.s, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bA.tex); gl.uniform1i(cu.b1, 1);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, cB.tex); gl.uniform1i(cu.b2, 2);
  gl.uniform3fv(cu.bg, Cc.bg); gl.uniform1f(cu.glow, QUAL > 0 ? PAL.glow : 0); gl.uniform1f(cu.time, t % 7); gl.uniform1f(cu.paper, PAL.paper);
  { const fp = project(MVP, 0, .05, 0); gl.uniform1f(cu.dof, QUAL > 1 && !flipping ? .65 * TILT * (1 - W.Mn) * (1 - W.P) : 0); gl.uniform1f(cu.focus, clamp(1 - fp[1] / VH, .2, .8)); gl.uniform2f(cu.px, 1 / cv.width, 1 / cv.height); }
  { const th = html.getAttribute("data-theme"); gl.uniform1f(cu.grade, th === "light" ? 1 : th === "forge" ? 2 : 0); gl.uniform1f(cu.tm, PAL.paper ? 0 : 1); gl.uniform1f(cu.gon, NOGRADE ? 0 : 1); }
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.activeTexture(gl.TEXTURE0);
  if (flipping) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const ru = PR.reveal.u; gl.useProgram(PR.reveal.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, finalT.tex); gl.uniform1i(ru.s, 0);
    gl.uniform2f(ru.org, flipOrigin[0] / VW, 1 - flipOrigin[1] / VH); gl.uniform1f(ru.k, clamp(flipProg(t) / FLIP_TOTAL));
    gl.uniform1f(ru.asp, ASPECT); gl.uniform1f(ru.paper, PAL.paper); gl.uniform3fv(ru.sig, Cc.a);
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disable(gl.BLEND);
  }
}

/* ---------------- overlays ---------------- */
const ADD = () => PAL.paper ? "source-over" : "lighter";
const hot = () => PAL.paper ? PAL.a : PAL.hot;
function line(ctx, pts, col, a, wd = 1.2) { if (pts.length < 2) return; ctx.strokeStyle = rgba(col, a); ctx.lineWidth = wd; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }

/* the horizon: a sphere tiled in Planck-area cells, bits flickering */
function drawHorizon(t) {
  if (W.Hz <= .002) return;
  const M = massAt(t), R = (.15 + .011 * M) * down(t, T.einstein + .3, 1.2), rot = t * .55, tiltA = .42;
  if (R < .004) return;
  const ct = Math.cos(tiltA), st = Math.sin(tiltA), cr = Math.cos(rot), sr = Math.sin(rot);
  const P = (la, lo) => { let x = Math.cos(la) * Math.cos(lo), y = Math.sin(la), z = Math.cos(la) * Math.sin(lo); [x, z] = [x * cr - z * sr, x * sr + z * cr]; [y, z] = [y * ct - z * st, y * st + z * ct]; return [x, y, z]; };
  const Cn = [0, R * (1 - W.S) + funnel(0) * W.S * .5, 0];
  const scr = n => project(MVP, Cn[0] + n[0] * R, Cn[1] + n[1] * R, Cn[2] + n[2] * R);
  const vis = n => dot3(n, sub3(EYE, [Cn[0] + n[0] * R, Cn[1] + n[1] * R, Cn[2] + n[2] * R])) > 0;
  g.save(); g.globalCompositeOperation = ADD();
  const NL = 14, NO = 28;
  for (let i = 0; i < NL; i++) for (let j = 0; j < NO; j++) {
    const la0 = -Math.PI / 2 + Math.PI * i / NL, la1 = la0 + Math.PI / NL, lo0 = 2 * Math.PI * j / NO, lo1 = lo0 + 2 * Math.PI / NO;
    const c = P((la0 + la1) / 2, (lo0 + lo1) / 2); if (!vis(c)) continue;
    const q = [P(la0, lo0), P(la0, lo1), P(la1, lo1), P(la1, lo0)].map(scr);
    const bit = Math.sin(i * 12.9898 + j * 78.233 + Math.floor(t * 5) * 3.17) * 43758.5453 % 1;
    g.beginPath(); q.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
    if (Math.abs(bit) > .55) { g.fillStyle = rgba(PAL.a, .32 * W.Hz); g.fill(); }
    g.strokeStyle = rgba(hot(), .35 * W.Hz); g.lineWidth = .8; g.stroke();
  }
  g.restore();
}

/* two conceptual paths into the well */
const spPoint = (i, s) => { const r = .78 * Math.pow(1 - s, .8) + RS * 1.15, th = 1.1 + s * 7.2 + (i ? .55 * s * s : 0); return [r * Math.cos(th), funnel(r) * W.S, r * Math.sin(th)]; };
function drawPaths(t) {
  const k = inout(span(t, T.einstein + .9, T.rt + .2)), a = W.S * (1 - span(t, T.rt, T.rt + .6));
  if (k <= 0 || a <= .002) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  [[0, hot()], [1, PAL.paper ? PAL.ink : PAL.b]].forEach(([i, col]) => {
    const pts = []; for (let j = 0; j <= 220; j++) { const p = spPoint(i, k * j / 220); pts.push(project(MVP, p[0], p[1], p[2])); }
    line(g, pts, col, .85 * a, 1.4);
    const e = pts[pts.length - 1]; g.fillStyle = rgba(col, a); g.beginPath(); g.arc(e[0], e[1], 3, 0, 6.283); g.fill();
  });
  g.restore();
}

/* Ryu–Takayanagi: boundary region A and its minimal geodesic γ_A */
const rtTheta = t => lerp(.55, 2.75, inout(span(t, T.rt + .7, T.base - .3)));
const rtL = th => 2 * Math.log(2 / .01 * Math.sin(th / 2));
function drawRT(t) {
  if (W.R <= .01) return;
  const th = rtTheta(t), ph = -1.9 + .25 * (t - T.rt), a1 = ph - th / 2, a2 = ph + th / 2;
  const S = (x, z) => project(MVP, x, 0, z);
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  const arcA = []; for (let k = 0; k <= 80; k++) { const a = lerp(a1, a2, k / 80); arcA.push(S(RD * Math.cos(a), RD * Math.sin(a))); }
  line(g, arcA, PAL.a, W.R, 3);
  const cd = RD / Math.cos(th / 2), cr = RD * Math.tan(th / 2), cx = cd * Math.cos(ph), cz = cd * Math.sin(ph);
  const b1 = Math.atan2(RD * Math.sin(a1) - cz, RD * Math.cos(a1) - cx), b2 = Math.atan2(RD * Math.sin(a2) - cz, RD * Math.cos(a2) - cx);
  let d = b2 - b1; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283;
  const geo = []; for (let k = 0; k <= 90; k++) { const b = b1 + d * k / 90; geo.push(S(cx + cr * Math.cos(b), cz + cr * Math.sin(b))); }
  line(g, geo, hot(), .95 * W.R, 1.6);
  g.fillStyle = rgba(PAL.ink, W.R); g.font = "italic 400 18px " + getComputedStyle(html).getPropertyValue("--font-display");
  const mA = arcA[40], mG = geo[45];
  g.fillText("A", mA[0] + (mA[0] - VW / 2) * .06, mA[1] + (mA[1] - VH / 2) * .06);
  g.fillText("γ", mG[0] + 8, mG[1] - 6); g.font = "italic 400 12px " + getComputedStyle(html).getPropertyValue("--font-display"); g.fillText("A", mG[0] + 17, mG[1] - 2);
  g.restore();
}

/* the Jacobian overlay: where the source cell was, where F sends it, and the linear guess J·cell */
function drawJac(t) {
  if (W.J <= .01) return;
  const P = jacProbe(t), a = W.J * up(t, T.jac + .5, .6), k = jacK(t), tt = t - T.jac;
  if (a <= .01) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round"; g.lineJoin = "round";
  /* the displacement field F(P) − P, drawn on the tiles */
  g.strokeStyle = rgba(PAL.ink, .32 * a); g.lineWidth = 1; g.beginPath();
  for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
    const x = (i / 18 * 2 - 1) * 1.45, y = (j / 10 * 2 - 1) * .88, F_ = Fmap(x, y, k, tt), dx = F_[0] - x, dy = F_[1] - y, m = Math.hypot(dx, dy);
    if (m < .004 || riseAt(tt, x, y) < .5) continue;
    const s0 = project(MVP, F_[0] - dx, jacY(t, x, y) + .012, F_[1] - dy), s1 = project(MVP, F_[0], jacY(t, x, y) + .012, F_[1]);
    g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]);
    const an = Math.atan2(s1[1] - s0[1], s1[0] - s0[0]);
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(an - .5), s1[1] - 4 * Math.sin(an - .5));
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(an + .5), s1[1] - 4 * Math.sin(an + .5));
  }
  g.stroke();
  const yP = jacY(t, ...JP) + .03, S = (x, z) => project(MVP, x, yP, z);
  const ed = P.edge.map(([x, z]) => S(x, z)); line(g, [...ed, ed[0]], hot(), .95 * a, 1.8);
  const [j11, j12, j21, j22] = P.J, c = P.c;
  const lin = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => S(c[0] + (j11 * u + j12 * v) * JS / 2, c[1] + (j21 * u + j22 * v) * JS / 2));
  g.setLineDash([5, 4]); line(g, [...lin, lin[0]], PAL.a, .9 * a, 1.2); g.setLineDash([]);
  /* the two principal stretch directions, σ₁ and σ₂ long */
  const sv = svd2(P.J), o = S(c[0], c[1]);
  [[sv.u1, sv.s1, PAL.a], [sv.u2, sv.s2, PAL.cool]].forEach(([u_, sg, col]) => { const L = JS * 1.6 * sg, e1 = S(c[0] + u_[0] * L, c[1] + u_[1] * L), e2 = S(c[0] - u_[0] * L, c[1] - u_[1] * L); line(g, [e2, o, e1], col, a, 2.2); [e1, e2].forEach(e => { g.fillStyle = rgba(col, a); g.beginPath(); g.arc(e[0], e[1], 2.6, 0, 6.283); g.fill(); }); });
  g.fillStyle = rgba(hot(), a); g.beginPath(); g.arc(o[0], o[1], 3.2, 0, 6.283); g.fill();
  g.restore();
}
/* streaks on the two flow landscapes */
function drawFlow(t, hy, a) {
  if (a <= .01) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round"; g.lineWidth = 1.3;
  for (const [lo, hi, al] of [[0, 5, .25], [5, 10, .55], [9, 14, .95]]) {
    g.strokeStyle = rgba(hot(), al * a); g.beginPath();
    for (const q of PARTS) { const tr = q.tr; for (let i = Math.max(1, lo); i < Math.min(tr.length, hi); i++) { const s0 = project(MVP, tr[i - 1][0], hy(t, ...tr[i - 1]) + .015, tr[i - 1][1]), s1 = project(MVP, tr[i][0], hy(t, ...tr[i]) + .015, tr[i][1]); g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]); } }
    g.stroke();
  }
  g.restore();
}
/* KDE: the sample points rain onto the city, each a small hot dot */
function drawKde(t) {
  const a = W.L * up(t, T.kde, .4) * down(t, T.krig, .6); if (a <= .01 || !KD) return;
  const aRing = a * down(t, T.rip, .4);
  g.save(); g.globalCompositeOperation = ADD();
  for (let i = 0; i < KD.n; i++) {
    const s = (t - T.kde) - KD.arr[i]; if (s < -.35) continue;
    const [x, y] = KD.pts[i], fall = Math.max(0, -s) / .35, gy = landY(t, x, y), p = project(MVP, x, gy + .01 + fall * fall * .6, y);
    if (s < 0) { const q = project(MVP, x, gy + .01 + (fall * fall + .12) * .6, y); line(g, [q, p], hot(), .5 * a * (1 - fall), 1); }
    g.fillStyle = rgba(s < .3 ? hot() : PAL.ink, a * (s < 0 ? 1 - fall : .85)); g.beginPath(); g.arc(p[0], p[1], s < .3 ? 2.6 : 1.7, 0, 6.283); g.fill();
  }
  /* the current bandwidth, drawn as a ring on the ground at the main centre */
  const h = kdeH(t), C0 = centres(t)[0], ring = []; for (let k = 0; k <= 48; k++) { const an = k / 48 * 6.283; ring.push(project(MVP, C0[0] + h * Math.cos(an), .01, C0[1] + h * Math.sin(an))); }
  if (aRing > .01) line(g, ring, PAL.cool, .8 * aRing, 1.2);
  drawRip(t);
  g.restore();
}
/* Huff: centre rings sized by S, shoppers flowing to the winning centre */
function drawHuff(t) {
  const a = W.L * up(t, T.huff, .5) * down(t, T.cpt, .6); if (a <= .01) return;
  const C = centres(t), pal = [PAL.a, PAL.cool, PAL.hot, PAL.cool, PAL.a];
  g.save(); g.globalCompositeOperation = ADD();
  for (let j = 0; j < Math.min(5, C.length); j++) { const [x, y, , S] = C[j], R = .03 + .07 * clamp(S), gy = landY(t, x, y) + .02, ring = [];
    for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283; ring.push(project(MVP, x + R * Math.cos(an), gy, y + R * Math.sin(an))); }
    line(g, ring, pal[j], .95 * a, 1.6); const o = project(MVP, x, gy, y); g.fillStyle = rgba(pal[j], a); g.beginPath(); g.arc(o[0], o[1], 3, 0, 6.283); g.fill();
    g.fillStyle = rgba(PAL.ink, .8 * a); g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.fillText(`S${"₁₂₃₄₅"[j]}`, o[0] + 7, o[1] - 7); }
  g.restore();
}

/* the gravity flows between the density peaks, as arcs over the accessibility relief */
function drawAcc(t) {
  const a = W.L * up(t, T.acc + .8, .6) * down(t, T.iso, .5); if (a <= .01 || !AC) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  for (const [i, j, f] of AC.fl) { const A = AC.P[i], B_ = AC.P[j], d = Math.hypot(A[0] - B_[0], A[1] - B_[1]), pts = [];
    for (let k = 0; k <= 32; k++) { const u = k / 32, x = lerp(A[0], B_[0], u), y = lerp(A[1], B_[1], u); pts.push(project(MVP, x, landY(t, x, y) + .02 + Math.sin(Math.PI * u) * Math.min(.2, .05 + .08 * d), y)); }
    line(g, pts, PAL.a, (.2 + .6 * f) * a, .6 + 1.8 * f);
    const m = pts[16]; g.fillStyle = rgba(hot(), (.3 + .6 * f) * a); g.beginPath(); g.arc(m[0], m[1], 1.2 + 1.6 * f, 0, 6.283); g.fill(); }
  g.restore();
}
/* Christaller over Ankara: the real density peaks as rings, once all three orders stand */
function drawCpt(t) {
  const a = W.L * up(t, T.cpt + 2.7, .5) * down(t, T.acc, .5); if (a <= .01 || !RC) return;
  g.save(); g.globalCompositeOperation = ADD();
  for (const [x, y] of RC.C) { const gy = landY(t, x, y) + .02, ring = []; for (let k = 0; k <= 36; k++) { const an = k / 36 * 6.283; ring.push(project(MVP, x + .07 * Math.cos(an), gy, y + .07 * Math.sin(an))); } line(g, ring, PAL.cool, .9 * a, 1.4); }
  g.restore();
}
/* the Hessian overlay: the gradient field on the city and the two principal directions at the probe */
function drawHes(t) {
  const a = W.L * down(t, T.kde, .6);
  if (a <= .01) return;
  const C = centres(t);
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  g.strokeStyle = rgba(PAL.ink, .38 * a); g.lineWidth = 1; g.beginPath();
  for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
    const x = (i / 18 * 2 - 1) * 1.45, y = (j / 10 * 2 - 1) * .88, gr = gradC(C, x, y), m = Math.hypot(gr[0], gr[1]);
    if (m < .05 || landRise(t, x, y) < .5) continue;
    const L = .075 * Math.min(1, m / 3), ex = x + gr[0] / m * L, ey = y + gr[1] / m * L;
    const s0 = project(MVP, x, landY(t, x, y) + .01, y), s1 = project(MVP, ex, landY(t, ex, ey) + .01, ey);
    g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]);
    const ang = Math.atan2(s1[1] - s0[1], s1[0] - s0[0]);
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(ang - .5), s1[1] - 4 * Math.sin(ang - .5));
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(ang + .5), s1[1] - 4 * Math.sin(ang + .5));
  }
  g.stroke();
  const P = hesProbe(t), pa = a * up(t, T.hes + .9, .5);
  if (pa > .01) {
    const [l1, l2, v1, v2] = P.e, yP = landY(t, P.x, P.y) + .03, o = project(MVP, P.x, yP, P.y);
    [[l1, v1], [l2, v2]].forEach(([l, v]) => {
      const L = .1 + .1 * Math.min(1, Math.abs(l) / 12), col = l < 0 ? PAL.a : PAL.cool;
      const e1 = project(MVP, P.x + v[0] * L, yP, P.y + v[1] * L), e2 = project(MVP, P.x - v[0] * L, yP, P.y - v[1] * L);
      line(g, [e2, o, e1], col, pa, 2.2);
      [e1, e2].forEach(e => { g.fillStyle = rgba(col, pa); g.beginPath(); g.arc(e[0], e[1], 2.6, 0, 6.283); g.fill(); });
    });
    g.fillStyle = rgba(hot(), pa); g.beginPath(); g.arc(o[0], o[1], 3.4, 0, 6.283); g.fill();
  }
  g.restore();
}

/* box counting on the fabric */
function drawMeasure(t) {
  if (!M) return;
  const a = span(t, T.m0, T.m0 + .15) * (1 - span(t, T.formb + .1, T.formb + .55));
  if (a <= 0) return;
  const per = (T.m1 - T.m0 - .1) / M.levels.length, li = Math.min(M.levels.length - 1, Math.floor((t - T.m0) / per)), L = M.levels[li];
  const w0 = cellWorld(0, 0), w1 = cellWorld(SW - 1, SH - 1), p0 = project(MVP, w0[0], 0, w0[1]), p1 = project(MVP, w1[0], 0, w1[1]);
  const sx = i => p0[0] + (p1[0] - p0[0]) * (i - .5) / (SW - 1), sy = j => p0[1] + (p1[1] - p0[1]) * (j - .5) / (SH - 1);
  const local = clamp((t - T.m0 - li * per) / per), nb = Math.floor(L.boxes.length / 2 * sci(clamp(local * 1.6)));
  g.save(); g.fillStyle = PAL.css.sig; g.strokeStyle = PAL.css.sig; g.lineWidth = 1;
  g.globalAlpha = a * (PAL.paper ? .16 : .2);
  for (let k = 0; k < nb; k++) { const bx = L.boxes[k * 2], by = L.boxes[k * 2 + 1]; g.fillRect(sx(bx), sy(by), sx(bx + L.s) - sx(bx), sy(by + L.s) - sy(by)); }
  g.globalAlpha = a * .75; g.beginPath();
  for (let k = 0; k < nb; k++) { const bx = L.boxes[k * 2], by = L.boxes[k * 2 + 1]; g.rect(sx(bx) + .5, sy(by) + .5, sx(bx + L.s) - sx(bx) - 1, sy(by + L.s) - sy(by) - 1); }
  g.stroke(); g.globalAlpha = a * .5; g.strokeStyle = PAL.css.rule; g.beginPath();
  for (let i = M.i0; i <= M.i1; i += L.s) { g.moveTo(Math.round(sx(i)) + .5, sy(M.j0)); g.lineTo(Math.round(sx(i)) + .5, sy(M.j1)); }
  for (let j = M.j0; j <= M.j1; j += L.s) { g.moveTo(sx(M.i0), Math.round(sy(j)) + .5); g.lineTo(sx(M.i1), Math.round(sy(j)) + .5); }
  g.stroke(); g.restore();
}

/* ---------------- the instrument plate ---------------- */
const NP = 128;
const curve = f => { const o = new Float32Array(NP * 2); for (let i = 0; i < NP; i++) { const x = i / (NP - 1); o[i*2] = x; o[i*2+1] = clamp(f(x), -.05, 1.05); } return o; };
const lT = M => Math.log10(TH(M)), lT0 = lT(1), lT1 = lT(20);
const J0 = x => { let s = 0, term = 1; for (let m = 0; m < 40; m++) { if (m) term *= -(x * x / 4) / (m * m); s += term; } return s; };
const JZ = [2.4048, 5.5201, 8.6537, 11.7915];
const WAVE = { t0: T.fractal + .1, t1: T.m0 - .3, r1: .82 };
const PLATES = {
  horizon: { title: L3("Hawking temperature · log–log", "Hawking sıcaklığı · log–log", "Hawking-Temperatur · log–log"), ax: ["log M", "log T"],
    f: () => curve(x => (lT(10 ** (x * 1.3)) - lT1) / (lT0 - lT1)),
    mark: t => { const M = massAt(t); return [Math.log10(M) / 1.3, (lT(M) - lT1) / (lT0 - lT1)]; },
    read: t => { const M = massAt(t); return [`T = ${sciFmt(TH(M * MSUN))} K`, `${L3("entropy", "entropi", "Entropie")} S/k = ${sciFmt(SBH(M * MSUN))} · M = ${M.toFixed(1)} M☉`]; } },
  einstein: { title: L3("z(r) · embedding", "z(r) · gömme", "z(r) · Einbettung"), ax: ["r", "z"],
    f: () => curve(x => { const r = RS + x * (1 - RS); return Math.sqrt(RS * (r - RS)) / Math.sqrt(RS * (1 - RS)); }),
    read: () => [`2GM/c² = ${(RSm(20 * MSUN) / 1000).toFixed(1)} km`, L3("20 M☉ · paths conceptual, not geodesics", "20 M☉ · yollar temsili, jeodezik değil", "20 M☉ · Wege schematisch, keine Geodäten")] },
  rt: { title: L3("geodesic length vs boundary angle θ", "jeodezik uzunluk · sınır açısı θ", "Geodätenlänge · Randwinkel θ"), ax: ["θ", "L"],
    f: () => curve(x => (rtL(.2 + x * (Math.PI * 1.9 - .2)) - rtL(.2)) / (rtL(Math.PI) - rtL(.2))),
    mark: t => { const th = rtTheta(t); return [(th - .2) / (Math.PI * 1.9 - .2), (rtL(th) - rtL(.2)) / (rtL(Math.PI) - rtL(.2))]; },
    read: t => [`L = 2 ln[(2/ε) sin(θ/2)] = ${rtL(rtTheta(t)).toFixed(2)}`, L3("AdS₃ vacuum · unit radius · ε = 0.01", "AdS₃ vakum · birim yarıçap · ε = 0.01", "AdS₃-Vakuum · Einheitsradius · ε = 0.01")] },
  base: { title: L3("growth term r·u(1−u)", "büyüme terimi r·u(1−u)", "Wachstumsterm r·u(1−u)"), ax: ["u", "f(u)"],
    f: () => curve(x => 4 * x * (1 - x)),
    read: () => [`c* = 2√(rD) = ${(2 * Math.sqrt(.025 * .08)).toFixed(3)} ${L3("cells/step", "hücre/adım", "Zellen/Schritt")}`, `D = 0.08 · r = 0.025 · ${UW}×${UH}`] },
  drum: { title: L3("w(r) along a radius · J₀(k₁r)", "yarıçap boyunca w(r) · J₀(k₁r)", "w(r) entlang des Radius · J₀(k₁r)"), ax: ["r/a", "w"],
    f: t => { const a = [1, up(t, T.drum + .7, .7), up(t, T.drum + 1.4, .7), up(t, T.drum + 2.1, .7)], tt = t - T.drum, S = a[0] + a[1] + a[2] + a[3]; return curve(x => .5 + .5 * JZ.reduce((acc, k, n) => acc + a[n] * J0(k * x) * Math.cos(k * .9 * tt + 1.3 * n), 0) / Math.max(.6 * S, 1)); },
    g: () => curve(x => .5 + .5 * J0(JZ[0] * x)),
    read: () => [`j₀,ₙ ≈ 2.405 · 5.520 · 8.654 · 11.792`, `ω₂/ω₁ = ${(JZ[1] / JZ[0]).toFixed(3)} · ω₃/ω₁ = ${(JZ[2] / JZ[0]).toFixed(3)} · w(a,t) = 0`] },
  minimal: { title: L3("|K|(v) = 1/cosh⁴v · same for every α", "|K|(v) = 1/cosh⁴v · her α için aynı", "|K|(v) = 1/cosh⁴v · für jedes α gleich"), ax: ["v", "|K|"],
    f: () => curve(x => 1 / Math.cosh((x * 2 - 1) * 1.45) ** 4),
    read: t => [`α = ${(surfAlpha(t) * 180 / Math.PI).toFixed(1)}° · H = 0`, L3("isometric bending: lengths and K are kept", "izometrik bükülme: uzunluklar ve K korunur", "isometrische Biegung: Längen und K bleiben")] },
  mobius: { title: L3("edge height z = w·sin(u/2) over one circuit", "kenar yüksekliği z = w·sin(u/2), bir tur", "Randhöhe z = w·sin(u/2) über einen Umlauf"), ax: ["u", "z"],
    f: () => curve(x => .5 + .45 * Math.sin(x * Math.PI)),
    g: () => curve(x => .5 - .45 * Math.sin(x * Math.PI)),
    read: () => ["X(2π, v) = X(0, −v)", L3("the two edges are one boundary · b = 1", "iki kenar tek bir sınırdır · b = 1", "die beiden Ränder sind ein Rand · b = 1")] },
  torus: { title: L3("K(v) around the tube", "tüp boyunca K(v)", "K(v) um die Röhre"), ax: ["v", "K"],
    f: () => curve(x => { const v = (x * 2 - 1) * Math.PI, K = Math.cos(v) / (.42 * (1 + .42 * Math.cos(v))); return (K + 4.105) / (1.677 + 4.105); }),
    g: () => curve(() => 4.105 / (1.677 + 4.105)),
    read: () => [`A = 4π²Rr = ${(4 * Math.PI ** 2 * .42).toFixed(2)} · V = 2π²Rr² = ${(2 * Math.PI ** 2 * .42 ** 2).toFixed(2)}`, L3("R = 1, r = 0.42 · ∮K dA = 0", "R = 1, r = 0.42 · ∮K dA = 0", "R = 1, r = 0.42 · ∮K dA = 0")] },
  jac: { sbars: t => { const P = jacProbe(t), sv = svd2(P.J); return [["σ₁", sv.s1, 1, .5], ["σ₂", sv.s2, 1, .5]]; },
    title: L3("stretch factors of J at the probe", "sondada J'nin gerilme çarpanları", "Streckfaktoren von J an der Sonde"),
    read: t => { const P = jacProbe(t), sv = svd2(P.J); return [`σ₁ = ${sv.s1.toFixed(2)} · σ₂ = ${sv.s2.toFixed(2)} · det J = σ₁σ₂ = ${(sv.s1 * sv.s2).toFixed(2)}`, `A′/A = ${P.ratio.toFixed(2)} (${L3("exact image of the cell", "hücrenin tam görüntüsü", "exaktes Bild der Zelle")})`]; } },
  phase: { td: true, title: L3("trace–determinant plane of A", "A'nın iz–determinant düzlemi", "Spur-Determinanten-Ebene von A"),
    read: t => { const A = phaseA(t), [tr, det, nm] = phaseClass(A), f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2); return [`tr A = ${f(tr)} · det A = ${f(det)} · ${nm}`, `A = [${f(A[0])} ${f(A[1])}; ${f(A[2])} ${f(A[3])}]`]; } },
  hes: { sbars: t => { const [l1, l2] = hesProbe(t).e, sc = Math.max(4, Math.abs(l1), Math.abs(l2)) * 1.1; return [["λ₁", l1, 0, sc], ["λ₂", l2, 0, sc]]; },
    title: L3("eigenvalues of H_f at the probe", "sondada H_f özdeğerleri", "Eigenwerte von H_f an der Sonde"),
    read: t => { const P = hesProbe(t), [l1, l2] = P.e, f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2);
      const cls = l1 * l2 < 0 ? L3("saddle · corridor", "semer · koridor", "Sattel · Korridor") : l1 > 0 ? L3("bowl · void", "çanak · boşluk", "Schale · Leere") : L3("cap · centre", "tepe · merkez", "Kuppe · Zentrum");
      return [`λ₁ = ${f(l1)} · λ₂ = ${f(l2)} · ${cls}`, `H_f = J∇f = [${f(P.H[0])} ${f(P.H[1])}; ${f(P.H[1])} ${f(P.H[2])}]`]; } },
  kde: { title: L3("integrated squared error vs bandwidth", "bant genişliğine göre karesel hata", "integrierter quadrat. Fehler vs. Bandbreite"), ax: ["log h", "ISE"],
    f: () => { const E = KD ? KD.ise : []; if (E.length < 2) return curve(() => .5); const l = E.map(e => Math.log(e[1])), lo = Math.min(...l), hi = Math.max(...l);
      return curve(x => { const q = Math.min(x * 27, E.length - 1), i = Math.min(Math.floor(q), E.length - 2), f = q - i; return .08 + .84 * (lerp(l[i], l[i + 1], f) - lo) / (hi - lo || 1); }); },
    mark: t => { const E = KD ? KD.ise : [], x = clamp(Math.log(kdeH(t) / .02) / Math.log(20)); if (E.length < 28) return [x, .5]; const l = E.map(e => Math.log(e[1])), lo = Math.min(...l), hi = Math.max(...l), q = x * 27, i = Math.min(Math.floor(q), 26); return [x, .08 + .84 * (lerp(l[i], l[i + 1], q - i) - lo) / (hi - lo || 1)]; },
    read: t => KD ? [`h = ${kdeH(t).toFixed(3)}${RC ? ` ≈ ${Math.round(kmOf(kdeH(t)) * 1000)} m` : ""} · h_ISE = ${KD.hopt.toFixed(3)}`, `n = ${KD.n} · Silverman h* = ${KD.hs.toFixed(3)} ${L3("(too wide)", "(geniş)", "(zu breit)")}`] : ["", ""] },
  huff: { rows: () => { const pal = [PAL.a, PAL.cool, PAL.hot, PAL.cool, PAL.a], mx = Math.max(...SHARES, 1e-6); return SHARES.map((v, j) => [`S${"₁₂₃₄₅"[j]} · ${(v * 100).toFixed(1)}%`, v / mx, pal[j]]); },
    title: L3("share of demand E_j / ΣD", "talep payı E_j / ΣD", "Nachfrageanteil E_j / ΣD"),
    read: t => [`β = ${huffB(t).toFixed(2)} · α = 1`, RC ? L3("D = Ankara built area · S = peak height", "D = Ankara yapılı alanı · S = tepe yüksekliği", "D = bebaute Fläche Ankara · S = Gipfelhöhe") : L3("D = density of scene 13 · S = peak height", "D = 13. sahnenin yoğunluğu · S = tepe yüksekliği", "D = Dichte aus Szene 13 · S = Gipfelhöhe")] },
  rip: { title: L3("L(r) − r · envelope of 99 CSR", "L(r) − r · 99 CSR zarfı", "L(r) − r · Hülle aus 99 CSR"), ax: [RC ? `r · 0–${(.6 * RC.kmPer).toFixed(1)} km` : "r", "L − r"],
    draw: (t, B) => { if (!RP) return; const { NB, RMAX, L, lo, hi } = RP, rr = b => (b + 1) / NB * RMAX;
      let y0 = 0, y1 = 0; for (let b = 0; b < NB; b++) { y0 = Math.min(y0, lo[b] - rr(b)); y1 = Math.max(y1, L[b] - rr(b), hi[b] - rr(b)); }
      const X = r => B.X(r / RMAX), Y = v => B.Y(.06 + .88 * (v - y0) / (y1 - y0 || 1)), cut = RP.r;
      g.fillStyle = rgba(PAL.cool, .22); g.beginPath(); for (let b = 0; b < NB; b++) g.lineTo(X(rr(b)), Y(hi[b] - rr(b))); for (let b = NB - 1; b >= 0; b--) g.lineTo(X(rr(b)), Y(lo[b] - rr(b))); g.closePath(); g.fill();
      g.strokeStyle = PAL.css.rule; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(RMAX), Y(0)); g.stroke();
      g.strokeStyle = PAL.css.sig; g.lineWidth = 1.5; g.beginPath(); for (let b = 0; b < NB && rr(b) <= cut + RMAX / NB; b++) g.lineTo(X(rr(b)), Y(L[b] - rr(b))); g.stroke();
      const v = ripAt(L, cut) - cut; g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(cut), Y(v), 3.2, 0, 6.283); g.fill();
    },
    read: t => { if (!RP) return ["", ""]; const r = RP.r, v = ripAt(RP.L, r) - r, hi = ripAt(RP.hi, r) - r, km = w => RC ? `${(w * RC.kmPer).toFixed(2)} km` : w.toFixed(3);
      return [`r = ${km(r)} · L − r = ${km(v)}`, `${v > hi ? L3("clustered", "kümelenmiş", "geclustert") : L3("within CSR", "CSR içinde", "innerhalb CSR")} · r* = ${km(RP.rStar)}`]; } },
  zipf: { title: L3("rank–size · log S_r against log r", "sıra–büyüklük · log S_r ve log r", "Rang–Größe · log S_r gegen log r"), ax: ["log r", "log S"],
    draw: (t, B) => { if (!ZP) return; const { N, Y: Ys, lmin, lmax } = ZP, X = r => B.X(Math.log(r) / Math.log(N)), Y = v => B.Y(.06 + .88 * (v - lmin) / (lmax - lmin || 1)), R = zipfRev(t);
      g.fillStyle = PAL.css.sig; for (let r = 1; r <= N && r <= R; r++) { const p = X(r), q = Y(Ys[r - 1]); g.fillRect(p - 1.2, q - 1.2, 2.4, 2.4); }
      const kl = span(t, T.zipf + 2.2, T.zipf + 2.8); if (kl > 0) { g.strokeStyle = rgba(PAL.cool, .95); g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(1), Y(ZP.b0)); const re = Math.exp(Math.log(N) * kl); g.lineTo(X(re), Y(ZP.b0 - ZP.zeta * Math.log(re))); g.stroke(); } },
    read: t => { if (!ZP) return ["", ""]; const S1 = RC ? `${(ZP.S[0] / 1e6).toFixed(2)} km²` : ZP.S[0].toFixed(1);
      return [`ζ = ${ZP.zeta.toFixed(2)} ± ${ZP.zci.toFixed(2)} · S₁ = ${S1}`, `${L3("OLS", "EKK", "KQ")} · r² = ${ZP.r2.toFixed(3)} · n = ${ZP.N}${RC ? ` ${L3("of", "/", "von")} ${CITY.clusters.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])}` : ""}`]; } },
  cities: { title: L3("box counting · log N against log 1/ε", "kutu sayma · log N ve log 1/ε", "Box-Counting · log N gegen log 1/ε"), ax: ["log 1/ε", "log N"],
    draw: (t, B) => { if (!CP) return; const all = [...CP.A.box, ...CP.B.box], xs = all.map(e => Math.log(1 / e[0])), ys = all.map(e => Math.log(e[1]));
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), X = v => B.X(.04 + .92 * (v - x0) / (x1 - x0 || 1)), Y = v => B.Y(.06 + .88 * (v - y0) / (y1 - y0 || 1));
      const s = t - T.cities, nShow = Math.floor(clamp((s - 1.2) / 2.0) * CP.A.box.length + .001), kl = span(t, T.cities + 3.0, T.cities + 3.5);
      for (const C of [CP.A, CP.B]) { const col = C.side ? PAL.cool : PAL.a, bx = C.box.slice().reverse();   /* coarse first, as on the tiles */
        g.fillStyle = rgba(col, .95); bx.slice(0, Math.max(nShow, 0)).forEach(([e, N]) => { g.beginPath(); g.arc(X(Math.log(1 / e)), Y(Math.log(N)), 2.6, 0, 6.283); g.fill(); });
        if (kl > 0) { const [b, a0] = olsSlope(C.box.map(e => Math.log(1 / e[0])), C.box.map(e => Math.log(e[1]))); g.strokeStyle = rgba(col, .9 * kl); g.lineWidth = 1.3; g.beginPath(); g.moveTo(X(x0), Y(a0 + b * x0)); g.lineTo(X(x1), Y(a0 + b * x1)); g.stroke(); } }
      g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); [CP.A, CP.B].forEach((C, i) => { g.fillStyle = rgba(C.side ? PAL.cool : PAL.a, 1); g.fillText(C.name, B.px0 + 8, B.py1 + 2 + i * 13); }); },
    read: () => CP ? [`D₀ ${CP.A.name} ${CP.A.D0.toFixed(2)} ± ${CP.A.D0ci.toFixed(2)} · ${CP.B.name} ${CP.B.D0.toFixed(2)} ± ${CP.B.D0ci.toFixed(2)}`, `ζ ${CP.A.zeta.toFixed(2)} ± ${CP.A.zci.toFixed(2)} · ${CP.B.zeta.toFixed(2)} ± ${CP.B.zci.toFixed(2)} · 95 % · ε ${CP.real ? "25 m → 3.2 km" : L3("1 → 16 tiles", "1 → 16 karo", "1 → 16 Kacheln")}`] : ["", ""] },
  krig: { title: L3("semivariogram γ(h) · spherical fit", "semivariogram γ(h) · küresel model", "Semivariogramm γ(h) · sphärisches Modell"), ax: [RC ? "h (km)" : "h", "γ"],
    draw: (t, B) => { if (!KR) return; const HM = 1.3, X = h => B.X(h / HM), Y = g => B.Y(.06 + .86 * g / (KR.gmax * 1.1)), wmax = Math.max(...KR.gam.map(g => g[2]));
      g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath(); for (let i = 0; i <= 60; i++) { const h = HM * i / 60; i ? g.lineTo(X(h), Y(sph(h, KR.fit))) : g.moveTo(X(h), Y(sph(h, KR.fit))); } g.stroke();
      g.fillStyle = rgba(PAL.cool, .9); for (const [h, gg, w] of KR.gam) { g.beginPath(); g.arc(X(h), Y(gg), 1.5 + 2.5 * Math.sqrt(w / wmax), 0, 6.283); g.fill(); }
      g.strokeStyle = PAL.css.rule; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(KR.fit.a), B.py0); g.lineTo(X(KR.fit.a), B.py1); g.stroke(); g.setLineDash([]); },
    read: () => KR ? [`a = ${RC ? kmW(KR.fit.a).toFixed(2) + " km" : KR.fit.a.toFixed(2)} · ${L3("sill", "eşik", "Schwelle")} ${(KR.fit.c0 + KR.fit.c).toFixed(3)} · ${L3("nugget", "külçe", "Nugget")} ${KR.fit.c0.toFixed(3)}`, `n = ${KR.pts.length} · ${L3("ordinary kriging · max s.d.", "sıradan kriging · en büyük s.s.", "gewöhnliches Kriging · max. Std.abw.")} ${Math.sqrt(KR.vmax).toFixed(3)}`] : ["", ""] },
  perc: { title: L3("share in the largest cluster P∞(θ)", "en büyük kümedeki pay P∞(θ)", "Anteil im größten Cluster P∞(θ)"), ax: [L3("θ ↓", "θ ↓", "θ ↓"), "P∞"],
    draw: (t, B) => { if (!PC) return; const N = PC.th.length, X = i => B.X(i / (N - 1)), Y = v => B.Y(.06 + .86 * v), th = percTh(t);
      g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath(); PC.Pi.forEach((v, i) => i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v))); g.stroke();
      g.strokeStyle = rgba(PAL.cool, .9); g.beginPath(); PC.p.forEach((v, i) => i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v))); g.stroke();
      g.strokeStyle = PAL.css.rule; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(PC.ic - .5), B.py0); g.lineTo(X(PC.ic - .5), B.py1); g.stroke(); g.setLineDash([]);
      const xi = (1.16 - th) / 1.15 * (N - 1); g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(clamp(xi, 0, N - 1)), Y(PC.Pi[clamp(Math.round(xi), 0, N - 1)]), 3.2, 0, 6.283); g.fill(); },
    read: t => { if (!PC) return ["", ""]; const th = percTh(t), c = PC.cur || { best: 0, occ: 1 };
      return [`θ = ${th.toFixed(2)} · P∞ = ${(100 * c.best / Math.max(1, c.occ)).toFixed(0)} % · ${L3("occupied", "dolu", "besetzt")} ${(100 * c.occ / PC.inside).toFixed(0)} %`, `θ_c ≈ ${PC.thc.toFixed(2)} (p ≈ ${PC.pc.toFixed(2)}) · ${L3("random lattice", "rastgele kafes", "Zufallsgitter")} p_c = 0.593`]; } },
  dla: { title: L3("mass–radius · log N against log r", "kütle–yarıçap · log N ve log r", "Masse–Radius · log N gegen log r"), ax: ["log r", "log N"],
    draw: (t, B) => { if (!DL) return; const x0 = Math.min(...DL.X), x1 = Math.max(...DL.X), y0 = Math.min(...DL.Y), y1 = Math.max(...DL.Y), X = v => B.X(.05 + .9 * (v - x0) / (x1 - x0 || 1)), Y = v => B.Y(.06 + .86 * (v - y0) / (y1 - y0 || 1));
      const k = span(t, T.dla + .6, T.dla + 2.6), nS = Math.ceil(DL.X.length * k); g.fillStyle = PAL.css.sig; for (let i = 0; i < nS; i++) { g.beginPath(); g.arc(X(DL.X[i]), Y(DL.Y[i]), 2.2, 0, 6.283); g.fill(); }
      const kl = span(t, T.dla + 2.6, T.dla + 3.1); if (kl > 0) { const f = DL.fit; g.strokeStyle = rgba(PAL.cool, .9 * kl); g.lineWidth = 1.3; g.beginPath(); g.moveTo(X(x0), Y(f.a + f.b * x0)); g.lineTo(X(x1), Y(f.a + f.b * x1)); g.stroke(); } },
    read: () => DL ? [`D = ${DL.fit.b.toFixed(2)} ± ${DL.fit.ci.toFixed(2)} · DLA (2D) ≈ 1.71`, CP && CP.real ? `D₀ ${CP.A.name} ${CP.A.D0.toFixed(2)} · ${CP.B.name} ${CP.B.D0.toFixed(2)} · n = ${DL.n}` : `n = ${DL.n} · ${L3("model, synthetic", "model, sentetik", "Modell, synthetisch")}`] : ["", ""] },
  cpt: { title: L3("places per order · K = 3", "kademe başına yer · K = 3", "Orte je Ordnung · K = 3"),
    draw: (t, B) => { if (!CPL) return; const s_ = t - T.cpt, mx = Math.max(...CPL.cnt);
      CPL.cnt.forEach((c, lv) => { const on = s_ > .4 + lv; const y = B.py1 + 10 + lv * 40; g.globalAlpha *= 1; g.fillStyle = PAL.css.ink3; g.fillText(`${L3("order", "kademe", "Ordnung")} ${lv + 1} · ${c}`, B.px0, y);
        g.fillStyle = rgba(lv ? (lv === 1 ? PAL.cool : PAL.a) : PAL.hot, on ? .9 : .2); g.fillRect(B.px0, y + 14, (B.px1 - B.px0) * Math.log(1 + c) / Math.log(1 + mx), 6); }); },
    read: () => CPL ? [`n₁ : n₂ : n₃ = ${CPL.cnt.join(" : ")}`, `d₁ = ${RC ? kmW(CPL.d1).toFixed(1) + " km" : CPL.d1.toFixed(2)} · d₂ = d₁/√3 · d₃ = d₁/3`] : ["", ""] },
  acc: { title: L3("accessibility along the middle row", "orta satırda erişilebilirlik", "Erreichbarkeit entlang der Mittelzeile"), ax: ["x", "A"],
    f: t => { if (!AC) return curve(() => .06); const j = HYN >> 1; return curve(x => .06 + .86 * accField(t, j * HXN + Math.round(x * (HXN - 1)))); },
    read: t => { const b = accB(t); return [`β = ${b.toFixed(2)} · ln2/β = ${RC ? kmW(.693 / b).toFixed(2) + " km" : (.693 / b).toFixed(2)}`, AC ? `T_ij = P_i P_j / d² · ${AC.fl.length} ${L3("flows", "akış", "Ströme")}` : ""]; } },
  iso: { title: L3("area within reach A(τ)", "erişim alanı A(τ)", "erreichbare Fläche A(τ)"), ax: [L3("τ (min)", "τ (dk)", "τ (min)"), RC ? "km²" : "A"],
    draw: (t, B) => { if (!IS) return; const amax = IS.curve[IS.curve.length - 1][1] || 1, X = v => B.X(v / IS.tmax), Y = v => B.Y(.06 + .86 * v / amax), tau = isoTau(t);
      g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath(); IS.curve.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.stroke();
      g.strokeStyle = PAL.css.rule; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(15), B.py0); g.lineTo(X(15), B.py1); g.stroke(); g.setLineDash([]);
      const q = IS.curve[Math.min(60, Math.round(tau / IS.tmax * 60))]; g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(tau), Y(q[1]), 3.2, 0, 6.283); g.fill(); },
    read: t => { if (!IS) return ["", ""]; const tau = isoTau(t), q = IS.curve[Math.min(60, Math.round(tau / IS.tmax * 60))];
      return [`τ = ${tau.toFixed(0)} min · ${q[1].toFixed(RC ? 0 : 2)} ${RC ? "km²" : ""}`, `15 min: ${IS.r15.toFixed(RC ? 0 : 2)} ${RC ? "km²" : ""} · ${L3("speeds schematic", "hızlar şematik", "Geschwindigkeiten schematisch")}`]; } },
  lap: { title: L3("u along the middle row: now · t = 0", "orta satırda u: şimdi · t = 0", "u entlang der Mittelzeile: jetzt · t = 0"), ax: ["x", "u"],
    f: () => { const u = LAP.v, j = HYN >> 1; return curve(x => u ? .06 + Math.min(u[j * HXN + Math.round(x * (HXN - 1))], 1.4) / 1.6 : .06); },
    g: () => { const u = LAP.u0, j = HYN >> 1; return curve(x => u ? .06 + Math.min(u[j * HXN + Math.round(x * (HXN - 1))], 1.4) / 1.6 : .06); },
    read: () => { const dA = (2 * EXT * SA / HXN) * (2 * EXT / HYN), m = LAP.u ? LAP.u.reduce((a, v) => a + v, 0) * dA : 0;
      return [`∫u dA = ${m.toFixed(3)} · ${L3("kept by diffusion", "difüzyonla korunur", "durch Diffusion erhalten")}`, `${LAP.steps} ${L3("steps", "adım", "Schritte")} · D Δt/Δx² = 0.2${LAP.added > .5 ? " · " + (RC ? L3("+ synthetic new blocks", "+ sentetik yeni bloklar", "+ synthetische neue Blöcke") : L3("+ new blocks", "+ yeni bloklar", "+ neue Blöcke")) : ""}`]; } },
  div: { sbars: t => { const q = divProbe(t); return [["∇·v", divJ(t, ...q), 0, 30], ["∇×v", curlJ(...q), 0, 10]]; },
    title: L3("divergence and curl at the probe", "sondada diverjans ve rotasyonel", "Divergenz und Rotation an der Sonde"),
    read: t => { const q = divProbe(t), f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(1), k = commK(t);
      return [`∇·v = ${f(divJ(t, ...q))} · ∇×v = ${f(curlJ(...q))}`, k > .2 ? L3("morning: homes → jobs", "sabah: konut → iş", "Morgen: Wohnen → Arbeit") : k < -.2 ? L3("evening: jobs → homes", "akşam: iş → konut", "Abend: Arbeit → Wohnen") : L3("the flow turns", "akış dönüyor", "der Fluss kehrt um")]; } },
  chl: { title: L3("w along one row of the plate", "plakanın bir satırında w", "w entlang einer Zeile der Platte"), ax: ["x", "w"],
    f: t => { const c = chlPair(t), tt = t - T.chl, om = M => 1.6 + .55 * Math.hypot(M[0], M[1]); return curve(x => .5 + .26 * (c.wA * chlJ(x, .3, c.A) * Math.cos(om(c.A) * tt) + c.wB * chlJ(x, .3, c.B) * Math.cos(om(c.B) * tt + 1))); },
    read: t => { const c = chlPair(t), M = c.wA >= c.wB ? c.A : c.B, i = c.wA >= c.wB ? c.i : c.i + 1; return [`(m, n) = (${M[0]}, ${M[1]}) · ${M[2] > 0 ? "+" : "−"} · ${L3("nodal lines: w = 0", "düğüm çizgileri: w = 0", "Knotenlinien: w = 0")}`, `${L3("mode", "mod", "Mode")} ${i + 1} / ${CHM.length} · ${L3("sand gathers on w = 0", "kum w = 0'da toplanır", "Sand sammelt sich auf w = 0")}`]; } },
  lisa: { scatter: true, title: L3("Moran scatterplot: Wz against z", "Moran saçılım grafiği: Wz ve z", "Moran-Streudiagramm: Wz gegen z"), ax: ["z", "Wz"],
    read: () => LISA ? [`I = ${LISA.Ig.toFixed(3)} · HH ${LISA.cnts[1]} · LL ${LISA.cnts[3]} · HL ${LISA.cnts[4]} · LH ${LISA.cnts[2]}`, `n = ${LISA.n} · 99 ${L3("perm.", "perm.", "Perm.")} · p ≤ 0.05 · Gi* ${L3("hot", "sıcak", "heiß")} ${LISA.ghot} / ${L3("cold", "soğuk", "kalt")} ${LISA.gcold}`] : ["", ""] },
  cls: { bars: true, title: L3("classes of Δu · settled cells", "Δu sınıfları · yerleşik hücreler", "Klassen von Δu · besiedelte Zellen"),
    read: () => CL ? [`Moran’s I = ${CL.I.toFixed(3)}`, `δ = ${CL.delta.toFixed(2)} · ${L3("rook contiguity", "kenar komşuluğu", "Rook-Nachbarschaft")} · n = ${CL.n}`] : ["", ""] },
  fractal: { title: L3("settlement front r(t)", "yerleşim cephesi r(t)", "Siedlungsfront r(t)"), ax: ["t", "r"],
    f: t => { const k = span(t, WAVE.t0, WAVE.t1); return curve(x => x <= k ? meas(x) : meas(k)); },
    read: () => [`${SW}×${SH} · ${steps.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("steps", "adım", "Schritte")}`, "Gray–Scott · F 0.0545 → 0.0367 · k 0.0620 → 0.0649"] }
};
const PLATE_ORDER = ["horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "rip", "krig", "zipf", "perc", "cities", "dla", "huff", "cpt", "acc", "iso", "lap", "div", "lisa", "cls", "fractal"];
function drawPlate(t) {
  if (VW < 1000 || POSTER) return;
  const a = up(t, T.horizon + .3, .6) * (1 - span(t, T.formb, T.formb + .5));
  if (a <= 0) return;
  let si = 0; PLATE_ORDER.forEach((id, i) => { if (t >= T[id]) si = i; });
  const id = PLATE_ORDER[si], P = PLATES[id], prevP = si ? PLATES[PLATE_ORDER[si - 1]] : null;
  const k = si ? inout(span(t, T[id], T[id] + .8)) : 1;
  const Wd = 276, H = 180, HX = 64, x0 = VW - Wd - 40, y0 = VH / 2 - (H + HX) / 2;
  g.save(); g.globalAlpha = a;
  /* the plate: a rounded card like the site's own, a soft shadow off the relief, a hairline between chart and readout */
  const rr = (x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
  g.save(); if (!PAL.paper) { g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 24; g.shadowOffsetY = 6; }
  g.fillStyle = rgba(PAL.bg, PAL.paper ? .88 : .78); rr(x0, y0, Wd, H + HX, 12); g.fill(); g.restore();
  g.strokeStyle = PAL.css.rule; g.lineWidth = 1; rr(x0 + .5, y0 + .5, Wd - 1, H + HX - 1, 12); g.stroke();
  g.globalAlpha = a * .6; g.beginPath(); g.moveTo(x0 + 12, y0 + H + .5); g.lineTo(x0 + Wd - 12, y0 + H + .5); g.stroke(); g.globalAlpha = a;
  g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(x0 + Wd - 14, y0 + 15, 2.2, 0, 6.283); g.fill();
  const px0 = x0 + 30, px1 = x0 + Wd - 16, py0 = y0 + H - 30, py1 = y0 + 44, X = v => px0 + v * (px1 - px0), Y = v => py0 + v * (py1 - py0);
  g.beginPath(); g.moveTo(px0, py1 - 6); g.lineTo(px0, py0); g.lineTo(px1, py0); g.stroke();
  for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(X(i / 4), py0); g.lineTo(X(i / 4), py0 + 4); g.stroke(); }
  g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.textBaseline = "top";
  const measuring = id === "fractal" && M && t >= T.m0;
  const head = (p, al) => { g.globalAlpha = a * al; g.fillStyle = PAL.css.ink3; g.fillText(measuring ? L3("box counting · this frame", "kutu sayma · bu kare", "Box-Counting · dieses Bild") : p.title, x0 + 12, y0 + 11); if (p.ax || measuring) { g.fillText(measuring ? "log₂ N" : p.ax[1], x0 + 12, y0 + 27); g.textAlign = "right"; g.fillText(measuring ? "log₂ 1/ε" : p.ax[0], x0 + Wd - 12, y0 + H - 22); g.textAlign = "left"; } };
  /* the titles hand over in turn (the old one leaves before the new one arrives), never on top of each other */
  if (k < .5 && prevP) head(prevP, 1 - 2 * k);
  head(P, prevP ? Math.max(0, 2 * k - 1) : 1);
  g.globalAlpha = a;
  if (P.sbars) {
    /* signed bars about a centre value: λ about 0, σ about 1, ∇·v and ∇×v about 0 */
    const cx = (px0 + px1) / 2;
    g.globalAlpha = a * (prevP ? k : 1);
    g.strokeStyle = PAL.css.rule; g.beginPath(); g.moveTo(cx + .5, py1 - 4); g.lineTo(cx + .5, py0); g.stroke();
    P.sbars(t).forEach(([lab, v, c0, sc], i) => {
      const d = v - c0, y = py1 + 22 + i * 46, w = (px1 - px0) / 2 * clamp(d / sc, -1, 1), col = d < 0 ? PAL.cool : PAL.a;
      g.fillStyle = rgba(col, .9); g.fillRect(Math.min(cx, cx + w), y, Math.max(1.5, Math.abs(w)), 14);
      g.fillStyle = PAL.css.ink3; g.fillText(lab, px0, y + 2);
      g.textAlign = d < 0 ? "left" : "right"; g.fillStyle = PAL.css.ink; g.fillText((v < 0 ? "−" : "") + Math.abs(v).toFixed(2), d < 0 ? cx + 8 : cx - 8, y + 2); g.textAlign = "left";
    });
  } else if (P.td) {
    /* trace–determinant plane: the parabola det = tr²/4 separates nodes from spirals; det < 0 is a saddle */
    const A = phaseA(t), [tr, det] = phaseClass(A), X = v => px0 + (v + 2.6) / 5.2 * (px1 - px0), Y_ = v => py0 + (v + 1.8) / 4.8 * (py1 - py0);
    g.globalAlpha = a * (prevP ? k : 1); g.strokeStyle = PAL.css.rule; g.lineWidth = 1;
    g.beginPath(); g.moveTo(X(-2.6), Y_(0)); g.lineTo(X(2.6), Y_(0)); g.moveTo(X(0), Y_(-1.8)); g.lineTo(X(0), Y_(3)); g.stroke();
    g.strokeStyle = rgba(PAL.cool, .8); g.beginPath(); for (let i = 0; i <= 60; i++) { const x = -2.6 + 5.2 * i / 60, y = Math.min(3, x * x / 4); i ? g.lineTo(X(x), Y_(y)) : g.moveTo(X(x), Y_(y)); } g.stroke();
    g.fillStyle = PAL.css.ink3; g.fillText("tr", X(2.6) - 12, Y_(0) + 4); g.fillText("det", X(0) + 4, Y_(3) + 2);
    g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(clamp(tr, -2.5, 2.5)), Y_(clamp(det, -1.7, 2.9)), 4, 0, 6.283); g.fill();
  } else if (P.scatter) {
    /* Moran scatterplot: points appear, the slope is the global I, colour arrives with significance */
    if (LISA) {
      const cx = (px0 + px1) / 2, cy = (py0 + py1) / 2, sx = (px1 - px0) / 7, sy = (py0 - py1) / 5, L = LISA, k1 = sci(span(t, T.lisa + .2, T.lisa + 1.6)), kc = span(t, T.lisa + 2.2, T.lisa + 2.8);
      g.globalAlpha = a * (prevP ? k : 1); g.strokeStyle = PAL.css.rule; g.lineWidth = 1;
      g.beginPath(); g.moveTo(px0, cy + .5); g.lineTo(px1, cy + .5); g.moveTo(cx + .5, py1); g.lineTo(cx + .5, py0); g.stroke();
      const nShow = Math.floor(L.pts.length * k1), cols = [PAL.ink3, PAL.a, lerp3(PAL.cool, PAL.hot, .5), PAL.cool, lerp3(PAL.a, PAL.hot, .6)];
      for (let i = 0; i < nShow; i++) { const [z, l, q] = L.pts[i], X_ = cx + clamp(z, -3.4, 3.4) * sx, Y_ = cy - clamp(l, -2.4, 2.4) * sy; g.fillStyle = rgba(q && kc > 0 ? lerp3(PAL.ink3, cols[q], kc) : PAL.ink3, q ? .9 : .5); g.fillRect(X_ - 1, Y_ - 1, 2, 2); }
      const kl = span(t, T.lisa + 1.0, T.lisa + 1.6); if (kl > 0) { g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath(); g.moveTo(cx - 3.4 * sx * kl, cy + 3.4 * sx * L.Ig * kl * sy / sx); g.lineTo(cx + 3.4 * sx * kl, cy - 3.4 * L.Ig * kl * sy); g.stroke(); }
      g.fillStyle = PAL.css.ink3; g.fillText("HH", px1 - 18, py1 + 2); g.fillText("LL", px0 + 4, py0 - 14);
    }
  } else if (P.rows) {
    P.rows(t).forEach(([lab, v, col], i) => {
      const y = py1 - 8 + i * 22; g.globalAlpha = a * (prevP ? k : 1); g.fillStyle = PAL.css.ink3; g.fillText(lab, px0, y);
      g.fillStyle = rgba(col, .9); g.fillRect(px0, y + 12, (px1 - px0) * v * .95, 5);
    });
  } else if (P.bars) {
    if (CL) {
      const rows = [[L3("decline", "azalma", "Rückgang"), CL.d, PAL.cool], [L3("stable", "durağan", "stabil"), CL.s, PAL.ink3], [L3("growth", "büyüme", "Wachstum"), CL.g, PAL.a]];
      rows.forEach(([lab, v, col], i) => {
        const y = py1 + 6 + i * 36; g.globalAlpha = a * k; g.fillStyle = PAL.css.ink3; g.fillText(`${lab} · ${(v * 100).toFixed(1)}%`, px0, y);
        g.fillStyle = rgba(col, .9); g.fillRect(px0, y + 14, (px1 - px0) * v * sci(k), 6);
      });
    }
  } else if (P.draw) {
    g.globalAlpha = a * (prevP ? k : 1); g.lineWidth = 1;
    P.draw(t, { X, Y, px0, px1, py0, py1 });
  } else if (!measuring) {
    const cur = P.f(t), prev = prevP && prevP.f && k < 1 ? prevP.f(t) : null;
    g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath();
    for (let i = 0; i < NP; i++) { const xx = prev ? lerp(prev[i*2], cur[i*2], k) : cur[i*2], yy = prev ? lerp(prev[i*2+1], cur[i*2+1], k) : cur[i*2+1]; i ? g.lineTo(X(xx), Y(yy)) : g.moveTo(X(xx), Y(yy)); }
    g.stroke();
    if (P.g) { const c2 = P.g(t); g.strokeStyle = rgba(PAL.cool, .9 * k); g.beginPath(); for (let i = 0; i < NP; i++) i ? g.lineTo(X(c2[i*2]), Y(c2[i*2+1])) : g.moveTo(X(c2[i*2]), Y(c2[i*2+1])); g.stroke(); }
    if (P.mark) { const [mx, my] = P.mark(t); g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(mx), Y(my), 3.2, 0, 6.283); g.fill(); g.strokeStyle = PAL.css.rule; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(mx), py0); g.lineTo(X(mx), Y(my)); g.stroke(); g.setLineDash([]); }
  } else {
    const per = (T.m1 - T.m0 - .1) / M.levels.length, li = Math.min(M.levels.length - 1, Math.floor((t - T.m0) / per)), local = clamp((t - T.m0 - li * per) / per);
    const xmin = M.xs[0] - .3, xmax = M.xs[M.xs.length - 1] + .3, ymin = Math.min(...M.ys) - .4, ymax = Math.max(...M.ys) + .4;
    const fk = sci(span(t, T.m0, T.m1 + .1)), prev = PLATES.fractal.f(t);
    g.strokeStyle = PAL.css.sig; g.lineWidth = 1.2; g.beginPath();
    for (let i = 0; i < NP; i++) { const xv = lerp(xmin + .15, xmax - .15, i / (NP - 1)), lx = (xv - xmin) / (xmax - xmin), ly = (M.b0 + M.D * xv - ymin) / (ymax - ymin); const xx = lerp(prev[i*2], lx, fk), yy = lerp(prev[i*2+1], ly, fk); i ? g.lineTo(X(xx), Y(yy)) : g.moveTo(X(xx), Y(yy)); }
    g.stroke(); g.fillStyle = PAL.css.sig;
    const shown = li + (local > .15 ? 1 : 0);
    for (let i = 0; i < shown; i++) { g.beginPath(); g.arc(X((M.xs[i] - xmin) / (xmax - xmin)), Y((M.ys[i] - ymin) / (ymax - ymin)), 2.6, 0, 6.283); g.fill(); }
  }
  /* readout band */
  let r1, r2;
  if (measuring) { const L = M.levels[Math.min(M.levels.length - 1, Math.floor((t - T.m0) / ((T.m1 - T.m0 - .1) / M.levels.length)))]; const fk = span(t, T.m1 - .1, T.m1); r1 = fk > .5 ? `D₀ = ${M.D.toFixed(2)}` : `ε = ${L.s} · N = ${L.N}`; r2 = `r² = ${M.r2.toFixed(3)} · n = ${M.levels.length}`; }
  else [r1, r2] = P.read(t);
  g.globalAlpha = a * (prevP ? Math.max(k, 0) : 1);
  g.fillStyle = PAL.css.ink; g.font = "400 19px " + getComputedStyle(html).getPropertyValue("--font-display"); g.fillText(r1, x0 + 12, y0 + H + 12);
  g.fillStyle = PAL.css.ink3; g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.fillText(r2, x0 + 12, y0 + H + 42);
  g.restore();
}

/* ---------------- equations (prerendered KaTeX, verbatim) ---------------- */
const SCENES = [
  { id: "planck", tex: ["planckLength"], eq: "eq-planck-length", note: L3("= " + sciFmt(LP, 3) + " m · computed from ħ, G, c", "= " + sciFmt(LP, 3) + " m · ħ, G, c’den hesaplandı", "= " + sciFmt(LP, 3) + " m · aus ħ, G, c berechnet") },
  { id: "horizon", tex: ["bhEntropy", "hawking"], eq: "eq-bh-entropy", note: L3("the horizon is tiled in Planck areas · each cell carries information", "ufuk Planck alanlarıyla döşenir · her hücre bilgi taşır", "der Horizont ist in Planck-Flächen gekachelt · jede Zelle trägt Information") },
  { id: "einstein", tex: ["einstein", "geodesic"], eq: "eq-einstein", note: L3("matter curves the sheet · paths follow it", "madde yüzeyi büker · yollar onu izler", "Materie krümmt die Fläche · Wege folgen ihr") },
  { id: "rt", tex: ["ryuTakayanagi"], eq: "eq-ryu-takayanagi", note: L3("entropy of a boundary region = area of its minimal surface", "sınır bölgesinin entropisi = minimal yüzeyinin alanı", "Entropie eines Randgebiets = Fläche seiner Minimalfläche") },
  { id: "base", tex: ["formBase"], eq: "eq-form-base", note: L3("39.89° N · 32.78° E · diffusion and logistic growth from five synthetic seeds", "39.89° K · 32.78° D · beş sentetik tohumdan difüzyon ve lojistik büyüme", "39.89° N · 32.78° O · Diffusion und logistisches Wachstum aus fünf synthetischen Keimen") },
  { id: "drum", tex: ["drumA", "drumB", "drumC"], title: L3("Circular membrane", "Dairesel zar", "Kreismembran"), src: L3("homepage chapter 14 / 16 · Bessel J₀", "ana sayfa bölüm 14 / 16 · Bessel J₀", "Startseite Kapitel 14 / 16 · Bessel J₀"),
    note: L3("Where do silent rings form? · four radial modes superposed on a fixed rim", "Düğüm halkaları nerede oluşur? · sabit çeperde üst üste binen dört radyal mod", "Wo entstehen Knotenringe? · vier Radialmoden überlagert, fester Rand") },
  { id: "chl", tex: ["chlA", "chlB"], title: L3("Chladni figures", "Chladni desenleri", "Chladnische Klangfiguren"), src: L3("standing waves on a square plate · approximation", "kare plakada duran dalgalar · yaklaşım", "stehende Wellen auf einer quadratischen Platte · Näherung"),
    note: L3("The square cousin of the drum: modes take turns, sand gathers on the lines that never move", "Zarın kare kardeşi: modlar sırayla gelir, kum hiç kıpırdamayan çizgilerde toplanır", "Das quadratische Gegenstück zur Trommel: Moden wechseln sich ab, Sand sammelt sich auf den ruhenden Linien") },
  { id: "minimal", tex: ["minA", "minB", "minC"], title: L3("Minimal surfaces", "Minimal yüzeyler", "Minimalflächen"), src: L3("homepage chapter 07 / 16 · catenoid → helicoid", "ana sayfa bölüm 07 / 16 · katenoit → helikoit", "Startseite Kapitel 07 / 16 · Katenoid → Helikoid"),
    note: L3("Can a neck unwind? · colour is Gaussian curvature K, unchanged while the surface bends", "Bir boyun nasıl açılır? · renk Gauss eğriliği K’dir, yüzey bükülürken değişmez", "Wie öffnet sich ein Hals? · Farbe ist die Gaußkrümmung K, unverändert beim Biegen") },
  { id: "mobius", tex: ["mobA", "mobB", "mobC"], title: L3("Möbius strip", "Möbius şeridi", "Möbiusband"), src: L3("homepage chapter 08 / 16 · one half-turn · one boundary", "ana sayfa bölüm 08 / 16 · yarım burgu · tek sınır", "Startseite Kapitel 08 / 16 · halbe Drehung · ein Rand"),
    note: L3("Where is the other side? · colour is the sign of v·sin(u/2): it flips after one circuit", "Öteki yüz nerede? · renk v·sin(u/2) işaretidir: bir turda tersine döner", "Wo ist die andere Seite? · Farbe ist das Vorzeichen von v·sin(u/2): es kippt nach einem Umlauf") },
  { id: "torus", tex: ["torA", "torB", "torC"], title: L3("Torus", "Torus", "Torus"), src: L3("homepage chapter 09 / 16 · Gaussian curvature", "ana sayfa bölüm 09 / 16 · Gauss eğriliği", "Startseite Kapitel 09 / 16 · Gaußkrümmung"),
    note: L3("Where does curvature change sign? · K > 0 outside, K < 0 inside, K = 0 on the top and bottom circles", "Eğrilik nerede işaret değiştirir? · dışta K > 0, içte K < 0, üst ve alt çemberde K = 0", "Wo wechselt die Krümmung ihr Vorzeichen? · außen K > 0, innen K < 0, oben und unten K = 0") },
  { id: "jac", tex: ["jacA", "jacB", "jacC"], title: L3("Jacobian", "Jacobi matrisi", "Jacobi-Matrix"), src: L3("standard definition · first derivatives", "standart tanım · birinci türevler", "Standarddefinition · erste Ableitungen"),
    note: L3("One measures stretching: a small cell lands as a parallelogram, and det J is how much its area scales", "Biri gerilmeyi ölçer: küçük bir hücre paralelkenara dönüşür, det J alanının ne kadar ölçeklendiğidir", "Eine misst Dehnung: eine kleine Zelle wird zum Parallelogramm, det J ist ihr Flächenmaßstab") },
  { id: "phase", tex: ["phA", "phB"], title: L3("Phase portrait", "Faz portresi", "Phasenporträt"), src: L3("standard definition · linear systems", "standart tanım · doğrusal sistemler", "Standarddefinition · lineare Systeme"),
    note: L3("The eigenvalues of A decide the flow: node, saddle, spiral, centre; height is speed |A x|", "A'nın özdeğerleri akışı belirler: düğüm, semer, sarmal, merkez; yükseklik hız |A x|", "Die Eigenwerte von A bestimmen den Fluss: Knoten, Sattel, Spirale, Zentrum; Höhe ist |A x|") },
  { id: "hes", tex: ["hesA", "hesB"], title: RC ? L3("Hessian of Ankara", "Ankara'nın Hessian'ı", "Hesse-Matrix von Ankara") : L3("Hessian of a city", "Bir kentin Hessian'ı", "Hesse-Matrix einer Stadt"), src: RC ? L3("standard definition · Ankara building footprints (Microsoft, ODbL)", "standart tanım · Ankara bina tabanları (Microsoft, ODbL)", "Standarddefinition · Gebäudegrundrisse Ankara (Microsoft, ODbL)") : L3("standard definition · synthetic polycentric density", "standart tanım · sentetik çok merkezli yoğunluk", "Standarddefinition · synthetische polyzentrische Dichte"),
    note: RC ? L3("Curvature reads urban form: caps are centres, saddles the corridors between them, bowls the voids. The built area is smoothed from coarse to fine and the broad caps split into Ankara's centres", "Eğrilik kent formunu okur: tepeler merkezler, semerler aralarındaki koridorlar, çanaklar boşluklar. Yapılı alan kabadan inceye yumuşatılır, geniş tepeler Ankara'nın merkezlerine bölünür", "Krümmung liest Stadtform: Kuppen sind Zentren, Sättel die Korridore dazwischen, Schalen die Leerräume. Die bebaute Fläche wird von grob nach fein geglättet, die breiten Kuppen zerfallen in Ankaras Zentren") : L3("Curvature reads urban form: caps are centres, saddles the corridors between them, bowls the voids; the centres breathe and a new one emerges", "Eğrilik kent formunu okur: tepeler merkezler, semerler aralarındaki koridorlar, çanaklar boşluklar; merkezler nefes alır, yenisi doğar", "Krümmung liest Stadtform: Kuppen sind Zentren, Sättel die Korridore dazwischen, Schalen die Leerräume; die Zentren atmen, ein neues entsteht") },
  { id: "kde", tex: ["kdA", "kdB"], title: L3("Kernel density", "Çekirdek yoğunluk kestirimi", "Kerndichteschätzung"), src: L3("spatial statistics · kernel density estimation", "mekânsal istatistik · çekirdek yoğunluk kestirimi", "Raumstatistik · Kerndichteschätzung") + (RC ? " · Ankara" : ""),
    note: RC ? L3("140 real buildings drawn at random, smoothed back: a narrow kernel gives needles, a wide one erases the centres; the error is measured against all buildings", "Rastgele seçilen 140 gerçek bina geri yumuşatılır: dar çekirdek iğneler verir, geniş çekirdek merkezleri siler; hata tüm binalara göre ölçülür", "140 zufällig gezogene reale Gebäude, zurückgeglättet: ein schmaler Kern gibt Nadeln, ein breiter löscht die Zentren; der Fehler wird an allen Gebäuden gemessen") : L3("Points drawn from that city, smoothed back: a narrow kernel gives needles, a wide one erases the centres; a Gaussian kernel is the heat kernel at Dt = h²/2", "O kentten çekilen noktalar geri yumuşatılır: dar çekirdek iğneler verir, geniş çekirdek merkezleri siler; Gauss çekirdeği Dt = h²/2 anındaki ısı çekirdeğidir", "Punkte aus dieser Stadt, zurückgeglättet: ein schmaler Kern gibt Nadeln, ein breiter löscht die Zentren; ein Gaußkern ist der Wärmekern bei Dt = h²/2") },
  { id: "rip", tex: ["rpA", "rpB"], title: L3("Ripley's K and L", "Ripley K ve L fonksiyonları", "Ripleys K- und L-Funktion"), src: L3("spatial statistics · point patterns · Ripley (1977)", "mekânsal istatistik · nokta desenleri · Ripley (1977)", "Raumstatistik · Punktmuster · Ripley (1977)") + (RC ? " · Ankara" : ""),
    note: L3("Count the neighbours within r of every point and compare with complete spatial randomness: where L(r) − r leaves the envelope of 99 random patterns, the buildings cluster at that scale", "Her noktanın r içindeki komşularını say ve tam mekânsal rastlantısallıkla karşılaştır: L(r) − r, 99 rastgele desenin zarfının dışına çıktığı yerde binalar o ölçekte kümelenir", "Zähle die Nachbarn jedes Punkts im Abstand r und vergleiche mit vollständiger räumlicher Zufälligkeit: wo L(r) − r die Hülle von 99 Zufallsmustern verlässt, bündeln sich die Gebäude auf dieser Skala") },
  { id: "huff", tex: ["hfA", "hfB"], title: L3("Catchments", "Etki alanları", "Einzugsgebiete"), src: L3("spatial interaction · Huff model (1963)", "mekânsal etkileşim · Huff modeli (1963)", "räumliche Interaktion · Huff-Modell (1963)") + (RC ? L3(" · centres = Ankara's density peaks", " · merkezler = Ankara'nın yoğunluk tepeleri", " · Zentren = Ankaras Dichtegipfel") : ""),
    note: L3("Every tile splits its demand over the centres, more to the larger and nearer; as distance decay β grows the catchments harden into terraces", "Her karo talebini merkezlere böler, büyük ve yakın olana daha çok; uzaklık sönümü β büyüdükçe etki alanları teraslara dönüşür", "Jede Kachel verteilt ihre Nachfrage auf die Zentren, mehr auf größere und nähere; mit wachsendem Distanzabfall β verhärten sich die Einzugsgebiete zu Terrassen") },
  { id: "zipf", tex: ["zfA", "zfB"], title: L3("Rank–size (Zipf)", "Sıra–büyüklük (Zipf)", "Rang–Größe (Zipf)"), src: RC ? L3("rank–size rule · settlement clusters of Ankara's buildings", "sıra–büyüklük kuralı · Ankara binalarının yerleşim kümeleri", "Rang-Größe-Regel · Siedlungscluster der Gebäude Ankaras") : L3("rank–size rule · synthetic clusters", "sıra–büyüklük kuralı · sentetik kümeler", "Rang-Größe-Regel · synthetische Cluster"),
    note: RC ? L3("Buildings closer than 25 m join one settlement; ranked by built area, the settlements fall on a line in log–log, and a slope ζ near 1 is Zipf's law", "25 m'den yakın binalar tek yerleşime katılır; yapılı alana göre sıralanan yerleşimler log–log'da bir doğruya düşer ve ζ eğiminin 1'e yakın olması Zipf yasasıdır", "Gebäude näher als 25 m bilden eine Siedlung; nach bebauter Fläche geordnet liegen die Siedlungen im Log-Log-Plot auf einer Geraden, eine Steigung ζ nahe 1 ist das Zipfsche Gesetz")
      : L3("Connected tiles form settlements; ranked by size they fall on a line in log–log, and a slope ζ near 1 is Zipf's law", "Bitişik karolar yerleşim oluşturur; büyüklüğe göre sıralanınca log–log'da bir doğruya düşerler, ζ eğiminin 1'e yakın olması Zipf yasasıdır", "Verbundene Kacheln bilden Siedlungen; nach Größe geordnet liegen sie im Log-Log-Plot auf einer Geraden, eine Steigung ζ nahe 1 ist das Zipfsche Gesetz") },
  { id: "cities", tex: ["box", "zfA"], title: CITY2 ? L3("Ankara and İzmir", "Ankara ve İzmir", "Ankara und İzmir") : L3("Two cities", "İki kent", "Zwei Städte"),
    src: CITY2 ? L3("fractal analysis · Ankara & İzmir building footprints (Microsoft, ODbL)", "fraktal analiz · Ankara ve İzmir bina tabanları (Microsoft, ODbL)", "Fraktalanalyse · Gebäudegrundrisse Ankara & İzmir (Microsoft, ODbL)") : L3("fractal analysis · two synthetic cities", "fraktal analiz · iki sentetik kent", "Fraktalanalyse · zwei synthetische Städte"),
    note: CITY2 ? L3("The same box, two cities: the inland capital and the city round its gulf. Boxes of shrinking size count where the buildings are; the slope is the box-counting dimension, and the settlements' rank–size slope sits beside it", "Aynı kutu, iki kent: iç bölgedeki başkent ve körfezini saran kent. Küçülen kutular binaların nerede olduğunu sayar; eğim kutu sayma boyutudur, yanında yerleşimlerin sıra–büyüklük eğimi durur", "Derselbe Kasten, zwei Städte: die Hauptstadt im Binnenland und die Stadt um ihren Golf. Immer kleinere Kästen zählen, wo Gebäude stehen; die Steigung ist die Box-Counting-Dimension, daneben die Rang-Größe-Steigung der Siedlungen")
      : L3("Two synthetic cities at one scale: boxes of shrinking size count where they are built, and the slope is the box-counting dimension", "Aynı ölçekte iki sentetik kent: küçülen kutular yapılı yerleri sayar, eğim kutu sayma boyutudur", "Zwei synthetische Städte im selben Maßstab: immer kleinere Kästen zählen die bebauten Stellen, die Steigung ist die Box-Counting-Dimension") },
  { id: "krig", tex: ["krA", "krB"], title: "Kriging", src: L3("geostatistics · Matheron (1963)", "jeoistatistik · Matheron (1963)", "Geostatistik · Matheron (1963)") + (RC ? " · Ankara" : ""),
    note: L3("Ninety tiles are sampled; the semivariogram tells how fast likeness fades with distance, and ordinary kriging fills every tile from the samples — the blue that rises after is where it is least sure", "Doksan karo örneklenir; semivariogram benzerliğin uzaklıkla ne hızla söndüğünü söyler, sıradan kriging her karoyu örneklerden doldurur — sonra yükselen mavi, en az emin olduğu yerlerdir", "Neunzig Kacheln werden beprobt; das Semivariogramm zeigt, wie schnell Ähnlichkeit mit der Entfernung schwindet, und gewöhnliches Kriging füllt jede Kachel aus den Proben — das Blau danach zeigt, wo es am unsichersten ist") },
  { id: "perc", tex: ["pcA", "pcB"], title: L3("Percolation", "Perkolasyon", "Perkolation"), src: L3("statistical physics · site percolation", "istatistik fiziği · düğüm perkolasyonu", "statistische Physik · Knotenperkolation") + (RC ? L3(" · Ankara built area", " · Ankara yapılı alanı", " · bebaute Fläche Ankara") : ""),
    note: L3("Lower the threshold θ and built tiles join: scattered islands suddenly merge into one cluster that spans the city — a phase transition, read on the built area", "θ eşiği düştükçe yapılı karolar birleşir: dağınık adacıklar birden kenti boydan boya geçen tek bir kümeye kavuşur — yapılı alanda okunan bir faz geçişi", "Senkt man die Schwelle θ, verbinden sich bebaute Kacheln: verstreute Inseln wachsen plötzlich zu einem Cluster zusammen, der die Stadt durchspannt — ein Phasenübergang, gelesen an der bebauten Fläche") },
  { id: "dla", tex: ["dlA", "dlB"], title: L3("Diffusion-limited aggregation", "Difüzyon sınırlı kümelenme", "Diffusionsbegrenzte Aggregation"), src: L3("Witten & Sander (1981) · model, synthetic", "Witten & Sander (1981) · model, sentetik", "Witten & Sander (1981) · Modell, synthetisch"),
    note: L3("Random walkers stick where they first touch the cluster: the branches screen the inside and growth runs outward — the fractal model of urban form, whose dimension lands near the cities' D₀", "Rastgele yürüyüşçüler kümeye ilk değdikleri yere yapışır: dallar içeriyi gölgeler, büyüme dışa akar — kent formunun fraktal modeli; boyutu kentlerin D₀'ına yakın düşer", "Zufallswanderer haften dort, wo sie den Cluster zuerst berühren: Äste schirmen das Innere ab, das Wachstum läuft nach außen — das fraktale Modell der Stadtform, dessen Dimension nahe am D₀ der Städte liegt") },
  { id: "cpt", tex: ["cpA", "cpB"], title: L3("Central places", "Merkezi yerler", "Zentrale Orte"), src: L3("Christaller (1933) · K = 3", "Christaller (1933) · K = 3", "Christaller (1933) · K = 3") + (RC ? L3(" · anchored on Ankara's main centre", " · Ankara'nın ana merkezine sabit", " · an Ankaras Hauptzentrum verankert") : ""),
    note: L3("Places of three orders on nested hexagons: every market area of a higher order holds three of the order below. Theory's ideal mosaic, laid over the built area", "İç içe altıgenlerde üç kademeli yerler: üst kademenin her pazar alanı bir alt kademenin üç alanını içerir. Kuramın ideal mozaiği, yapılı alanın üstüne serilir", "Orte dreier Ordnungen auf verschachtelten Sechsecken: jedes Marktgebiet höherer Ordnung enthält drei der nächstniedrigen. Das ideale Mosaik der Theorie, über die bebaute Fläche gelegt") },
  { id: "acc", tex: ["acA", "acB"], title: L3("Accessibility", "Erişilebilirlik", "Erreichbarkeit"), src: L3("Hansen (1959) · gravity model", "Hansen (1959) · ağırlık modeli", "Hansen (1959) · Gravitationsmodell") + (RC ? L3(" · Ankara built area", " · Ankara yapılı alanı", " · bebaute Fläche Ankara") : ""),
    note: L3("How much city lies within reach of each tile: as the distance decay β eases, accessibility spreads from the core over the whole city; the arcs carry the gravity flows between the centres", "Her karonun erişiminde ne kadar kent var: uzaklık sönümü β gevşedikçe erişilebilirlik çekirdekten bütün kente yayılır; yaylar merkezler arasındaki ağırlık akışlarını taşır", "Wie viel Stadt jede Kachel erreicht: lässt der Distanzabfall β nach, breitet sich die Erreichbarkeit vom Kern über die ganze Stadt aus; die Bögen tragen die Gravitationsströme zwischen den Zentren") },
  { id: "iso", tex: ["isA", "isB"], title: L3("Isochrones", "İzokronlar", "Isochronen"), src: L3("eikonal equation · Dijkstra on the tiles · schematic speeds", "eikonal denklem · karolarda Dijkstra · şematik hızlar", "Eikonalgleichung · Dijkstra auf den Kacheln · schematische Geschwindigkeiten"),
    note: L3("Travel time from the main centre spreads as a front, faster where the city is built up; each terrace is five minutes — the fifteen-minute city, measured", "Ana merkezden yolculuk süresi bir cephe olarak yayılır, kentin yapılı olduğu yerde daha hızlı; her teras beş dakika — on beş dakikalık kent, ölçülmüş hâliyle", "Die Reisezeit vom Hauptzentrum breitet sich als Front aus, schneller, wo die Stadt bebaut ist; jede Terrasse sind fünf Minuten — die Fünfzehn-Minuten-Stadt, gemessen") },
  { id: "lap", tex: ["lpA", "lpB"], title: L3("Laplacian", "Laplasyen", "Laplace-Operator"), src: "LUP-D-26-02193 · D∇²u" + (RC ? L3(" · Ankara built area", " · Ankara yapılı alanı", " · bebaute Fläche Ankara") : ""),
    note: RC ? L3("The diffusion term of the governing form on Ankara's built area per tile: peaks give (∇²u < 0), gaps take, the total stays; then synthetic new blocks land in a void", "Ana formun difüzyon terimi Ankara'nın karo başına yapılı alanında: tepeler verir (∇²u < 0), boşluklar alır, toplam korunur; sonra bir boşluğa sentetik yeni bloklar iner", "Der Diffusionsterm der Grundform auf Ankaras bebauter Fläche je Kachel: Gipfel geben (∇²u < 0), Lücken nehmen, die Summe bleibt; dann landen synthetische neue Blöcke in einer Leere") : L3("The diffusion term of the governing form on a blocky city: peaks give (∇²u < 0), gaps take, the total stays; then new blocks land", "Ana formun difüzyon terimi bloklu bir kentte: tepeler verir (∇²u < 0), boşluklar alır, toplam korunur; sonra yeni bloklar iner", "Der Diffusionsterm der Grundform auf einer blockigen Stadt: Gipfel geben (∇²u < 0), Lücken nehmen, die Summe bleibt; dann landen neue Blöcke") },
  { id: "div", tex: ["dvA", "dvB"], title: L3("Commuting flows", "İşe gidiş akışları", "Pendlerströme"), src: RC ? L3("standard definition · synthetic flows on Ankara's density peaks", "standart tanım · Ankara'nın yoğunluk tepelerinde sentetik akışlar", "Standarddefinition · synthetische Ströme auf Ankaras Dichtegipfeln") : L3("standard definition · divergence and curl · synthetic", "standart tanım · diverjans ve rotasyonel · sentetik", "Standarddefinition · Divergenz und Rotation · synthetisch"),
    note: L3("Morning: homes are sources, jobs are sinks; in the evening the signs swap and the towers invert. Ring roads add curl", "Sabah konutlar kaynak, işyerleri kuyudur; akşam işaretler yer değiştirir ve kuleler ters döner. Çevre yolları rotasyonel ekler", "Morgens sind Wohnungen Quellen und Arbeitsplätze Senken; abends tauschen die Vorzeichen und die Türme kehren sich um. Ringstraßen bringen Rotation") },
  { id: "lisa", tex: ["lsA", "lsB"], title: L3("Local Moran (LISA)", "Yerel Moran (LISA)", "Lokales Moran (LISA)"), src: L3("Anselin (1995) · on Δu of this run", "Anselin (1995) · bu koşunun Δu'su üzerinde", "Anselin (1995) · auf Δu dieses Laufs"),
    note: L3("Where change clusters: every tile against its neighbours; the tiles shuffle through 99 permutations and only what chance cannot explain stays up — HH growth cores, LL decline pockets, HL and LH outliers", "Değişim nerede kümeleniyor: her karo komşularıyla karşılaştırılır; karolar 99 permütasyonda karışır ve yalnızca rastlantının açıklayamadığı ayakta kalır — HH büyüme çekirdekleri, LL azalma cepleri, HL ve LH aykırılar", "Wo sich Wandel bündelt: jede Kachel gegen ihre Nachbarn; die Kacheln mischen sich durch 99 Permutationen, nur was der Zufall nicht erklärt, bleibt stehen — HH-Wachstumskerne, LL-Rückgangsinseln, HL- und LH-Ausreißer") },
  { id: "cls", tex: ["class", "moran"], eq: "eq-class", note: L3("Δu between two snapshots of this run · towers rise with u(t₁) · classes and Moran’s I computed now · then the blocks change type in a wave from the centre: podium towers at the core, courtyards around, slabs outside", "bu koşunun iki anı arasında Δu · kuleler u(t₁) ile yükselir · sınıflar ve Moran I şimdi hesaplandı · sonra bloklar merkezden yayılan bir dalgayla tip değiştirir: çekirdekte podyumlu kuleler, çevresinde avlular, dışta lamel bloklar", "Δu zwischen zwei Momenten dieses Laufs · Türme wachsen mit u(t₁) · Klassen und Moran’s I jetzt berechnet · dann wechseln die Blöcke in einer Welle vom Zentrum ihren Typ: Sockeltürme im Kern, Höfe ringsum, Zeilen außen") },
  { id: "fractal", tex: ["box"], title: L3("Box-counting dimension", "Kutu sayma boyutu", "Box-Counting-Dimension"), src: L3("Fractal analysis · İzmir & Turkish cities · 2025–26", "Fraktal analiz · İzmir ve Türk kentleri · 2025–26", "Fraktalanalyse · İzmir & türkische Städte · 2025–26"), note: L3("the urbanised area resolves into a street fabric · measured on this frame", "kentleşmiş alan bir sokak dokusuna çözülür · bu karede ölçülür", "die urbane Fläche löst sich in ein Straßengefüge auf · an diesem Bild gemessen") },
  { id: "formb", tex: ["formB2"], eq: "eq-form-b", note: "" }
];
let shown = -1;
function fitEq() {
  const m = eqbox.querySelector(".gx-m"); if (!m) return;
  m.style.fontSize = ""; const W_ = eqbox.clientWidth, nat = Math.max(...[...m.querySelectorAll(".katex-display > .katex")].map(e => e.scrollWidth), 1);
  if (nat > W_) m.style.fontSize = (parseFloat(getComputedStyle(m).fontSize) * W_ / nat).toFixed(2) + "px";
}
function showScene(i) {
  if (i === shown) return; shown = i;
  const S = SCENES[i], meta = S.eq ? META[S.eq] : null;
  const title = S.title || (meta ? meta.title[LANG] : ""), src = S.src || (meta ? meta.src : "");
  const fill = () => {
    eqbox.innerHTML = `<p class="gx-src">${String(i + 1).padStart(2, "0")} · ${src}</p><h2 class="gx-title">${title}</h2><div class="gx-m">${S.tex.map((k, j) => `<div class="gx-line" style="animation-delay:${150 + j * 260}ms">${TEX[k]}</div>`).join("")}</div>${S.note ? `<p class="gx-note">${S.note}</p>` : ""}`;
    fitEq();
  };
  if (!eqbox.children.length) { fill(); return; }
  [...eqbox.children].forEach(c => c.classList.add("gx-swap", "gx-out"));
  setTimeout(fill, 330);
}
const ORDER = ["planck", "horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "rip", "krig", "zipf", "perc", "cities", "dla", "huff", "cpt", "acc", "iso", "lap", "div", "lisa", "cls", "fractal", "formb"];
SCENES.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));   /* the array follows the film's order */
const sceneAt = t => { const ts = ORDER.map(k => T[k]); let i = 0; ts.forEach((v, k) => { if (t >= v) i = k; }); return i; };

/* ---------------- the hand-off: read-only targets on the live page ---------------- */
/* queried when needed: the hero builds its score after this script runs */
const pageH1 = document.querySelector(".hero h1"), pageDot = document.querySelector(".brand-dot");
function textTargets() {
  const c = document.createElement("canvas"); c.width = VW; c.height = VH; const x = c.getContext("2d");
  if (!pageH1) return [];
  const walker = document.createTreeWalker(pageH1, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    const txt = n.textContent; if (!txt.trim()) continue;
    const cs = getComputedStyle(n.parentElement), r = document.createRange();
    x.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ("letterSpacing" in x) x.letterSpacing = cs.letterSpacing;
    /* draw word by word at the browser's own glyph positions */
    const re = /\S+/g; let m;
    while ((m = re.exec(txt))) {
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const b = r.getBoundingClientRect(), mm = x.measureText(m[0]);
      x.fillStyle = "#fff"; x.fillText(m[0], b.left, b.top + mm.fontBoundingBoxAscent + (b.height - mm.fontBoundingBoxAscent - mm.fontBoundingBoxDescent) / 2);
    }
  }
  const d = x.getImageData(0, 0, VW, VH).data, pts = [];
  for (let y = 0; y < VH; y += 2) for (let X = 0; X < VW; X += 2) if (d[(y * VW + X) * 4 + 3] > 150) pts.push(X + rand() * 1.4, y + rand() * 1.4);
  return pts;
}
/* ---------------- the signature: the mark is drawn, locks onto the page's own logo, the name appears ----------------
   Everything is laid on the top canvas at the browser's own positions: the "m" lands on .brand-mark, its dot on
   .brand-dot, and every word of the heading is drawn where the page will show it, in its own font and colour. */
let SIG = null;
function sigInit() {
  const fam = getComputedStyle(html).getPropertyValue("--font-display") || "serif", fs = Math.round(Math.min(VH * .46, VW * .3));
  gt.save(); gt.font = `400 ${fs}px ${fam}`; const w = gt.measureText("m").width; gt.restore();
  const r = fs * .07, x0 = VW / 2 - (w + r * 3.2) / 2, base = VH / 2 + fs * .2;
  const bm = document.querySelector(".brand-mark"), bmr = bm && bm.getBoundingClientRect(), dr = pageDot && pageDot.getBoundingClientRect();
  const words = [];
  if (pageH1) {
    const walker = document.createTreeWalker(pageH1, NodeFilter.SHOW_TEXT), rg = document.createRange();
    for (let n; (n = walker.nextNode());) {
      const txt = n.textContent; if (!txt.trim()) continue;
      const cs = getComputedStyle(n.parentElement), font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, re = /\S+/g; let mm;
      gt.save(); gt.font = font; if ("letterSpacing" in gt) gt.letterSpacing = cs.letterSpacing;
      while ((mm = re.exec(txt))) { rg.setStart(n, mm.index); rg.setEnd(n, mm.index + mm[0].length); const b = rg.getBoundingClientRect(), me = gt.measureText(mm[0]);
        words.push({ txt: mm[0], x: b.left, y: b.top + me.fontBoundingBoxAscent + (b.height - me.fontBoundingBoxAscent - me.fontBoundingBoxDescent) / 2, font, ls: cs.letterSpacing, col: cs.color, w: b.width }); }
      gt.restore();
    }
  }
  SIG = { fam, fs, w, r, x0, base, mTo: bmr && bmr.width ? { x: bmr.left + bmr.width / 2, y: bmr.top + bmr.height / 2, h: bmr.height } : null,
    dTo: dr && dr.width ? { x: dr.left + dr.width / 2, y: dr.top + dr.height * .74 } : null, words };
}
function drawSignature(t) {
  if (!SIG) sigInit();
  const S = SIG, tc = t - T.c0, ink = PAL.css.ink, F = getComputedStyle(html);
  /* the relief steps back under a veil while the mark is drawn */
  const veil = up(t, T.c0, .6) * down(t, T.flip0, .7) * (PAL.paper ? .6 : .62);
  if (veil > .002) { gt.fillStyle = rgba(PAL.bg, veil); gt.fillRect(0, 0, VW, VH); }
  /* the lock-up: from the centre of the frame to the logo in the header */
  const k = flight(span(t, T.spk0, T.spk1)), sc = S.mTo ? lerp(1, S.mTo.h * .82 / (S.fs * .52), k) : 1;
  const mx = lerp(S.x0 + S.w / 2, S.mTo ? S.mTo.x : S.x0 + S.w / 2, k), my = lerp(S.base - S.fs * .26, S.mTo ? S.mTo.y : S.base, k);
  /* once locked on, the mark stays on the logo until the page is there to take over */
  const fade = 1 - span(t, T.end - .35, T.end);
  if (fade > 0) {
    gt.save(); gt.translate(mx, my); gt.scale(sc, sc); gt.translate(-(S.x0 + S.w / 2), -(S.base - S.fs * .26));
    gt.font = `400 ${S.fs}px ${S.fam}`; gt.textBaseline = "alphabetic"; gt.lineJoin = "round"; gt.lineCap = "round";
    /* the pen: the outline is drawn (every contour at once), then the ink fills in */
    const pen = sci(span(tc, .12, 1.05)), fill = span(tc, .7, 1.25);
    if (pen > 0 && pen < 1 || fill < 1) { gt.setLineDash([4000 * pen, 4000]); gt.lineWidth = Math.max(1.2, S.fs / 260) / Math.max(sc, .3); gt.strokeStyle = rgba(PAL.ink, .9 * fade * (1 - .7 * fill)); gt.strokeText("m", S.x0, S.base); gt.setLineDash([]); }
    if (fill > 0) {
      const gr = gt.createLinearGradient(S.x0, S.base - S.fs * .6, S.x0 + S.w, S.base);
      gr.addColorStop(0, rgba(PAL.ink, fill * fade)); gr.addColorStop(1, rgba(PAL.paper ? PAL.ink : PAL.ink.map((v, i) => lerp(v, PAL.a[i], .18)), fill * fade));
      gt.fillStyle = gr; gt.fillText("m", S.x0, S.base);
    }
    gt.restore();
  }
  /* the dot: lit last in the signal, then it travels to the page's own brand dot */
  const dk = flight(span(t, T.spk0 + .08, T.spk1)), d0x = S.x0 + S.w + S.r * 1.7, d0y = S.base - S.r;
  const cx0 = mx + (d0x - (S.x0 + S.w / 2)) * sc, cy0 = my + (d0y - (S.base - S.fs * .26)) * sc;
  const dx = S.dTo ? lerp(cx0, S.dTo.x, dk) : cx0, dy = S.dTo ? lerp(cy0, S.dTo.y, dk) - Math.sin(Math.PI * dk) * 40 : cy0;
  const pop = popJ(span(tc, 1.0, 1.35)), dr = S.r * sc * lerp(1, .35, dk) * pop, da = 1 - span(t, T.end - .35, T.end);
  if (pop > 0 && da > 0) {
    gt.save(); if (!PAL.paper) { gt.shadowColor = rgba(PAL.a, .9 * da); gt.shadowBlur = 18 + 20 * (1 - dk); }
    gt.fillStyle = rgba(PAL.a, da); gt.beginPath(); gt.arc(dx, dy, Math.max(1.5, dr), 0, 6.283); gt.fill(); gt.restore();
    /* a thin anamorphic streak as the dot lights (dark themes only), fading as it travels */
    if (!PAL.paper) { const fl = span(tc, 1.0, 1.25) * (1 - span(tc, 1.4, 2.4)) * (1 - dk) * da;
      if (fl > .01) { const L = 90 + 220 * fl, gr = gt.createLinearGradient(dx - L, 0, dx + L, 0);
        gr.addColorStop(0, rgba(PAL.a, 0)); gr.addColorStop(.5, rgba(hot(), .55 * fl)); gr.addColorStop(1, rgba(PAL.a, 0));
        gt.save(); gt.globalCompositeOperation = "lighter"; gt.fillStyle = gr; gt.fillRect(dx - L, dy - 1, 2 * L, 2); gt.globalAlpha = .35; gt.fillRect(dx - L * .5, dy - 3, L, 6); gt.restore(); } }
  }
  /* the name: word by word at the page's own glyph positions, rising out of a blur */
  /* (after the m has cleared the heading on its way to the logo) */
  const w0 = T.spk1 - .3;
  if (t > w0) {
    S.words.forEach((W_, i) => {
      const q = span(t, w0 + i * .12, w0 + i * .12 + .75), e = sci(q); if (e <= 0) return;
      gt.save(); gt.font = W_.font; if ("letterSpacing" in gt) gt.letterSpacing = W_.ls; gt.textBaseline = "alphabetic";
      if ("filter" in gt && e < .98) gt.filter = `blur(${((1 - e) * 6).toFixed(2)}px)`;
      gt.globalAlpha = e; gt.fillStyle = W_.col; gt.fillText(W_.txt, W_.x, W_.y + (1 - e) * 14);
      gt.restore();
    });
    /* a band of light reads the name once */
    if (t > T.sweep0 && t < T.sweep1 && S.words.length) {
      const x0 = Math.min(...S.words.map(w => w.x)), x1 = Math.max(...S.words.map(w => w.x + w.w)), y0 = Math.min(...S.words.map(w => w.y)) - 120, y1 = Math.max(...S.words.map(w => w.y)) + 30;
      const X = lerp(x0 - 120, x1 + 120, inout(span(t, T.sweep0, T.sweep1)));
      gt.save(); gt.globalCompositeOperation = "source-atop";
      const gr = gt.createLinearGradient(X - 90, 0, X + 30, 0); gr.addColorStop(0, rgba(PAL.a, 0)); gr.addColorStop(.7, rgba(hot(), PAL.paper ? .5 : .75)); gr.addColorStop(1, rgba(PAL.a, 0));
      gt.fillStyle = gr; gt.fillRect(x0 - 140, y0, x1 - x0 + 280, y1 - y0); gt.restore();
    }
  }
  /* the landing: one thin ring round the brand dot */
  if (S.dTo && t >= T.spk1 - .05 && t < T.spk1 + .9) {
    const kk = sci(span(t, T.spk1 - .05, T.spk1 + .9));
    gt.save(); gt.strokeStyle = rgba(PAL.a, .8 * (1 - kk)); gt.lineWidth = 1.2; gt.beginPath(); gt.arc(S.dTo.x, S.dTo.y, 3 + 26 * kk, 0, 6.283); gt.stroke(); gt.restore();
  }
}
function flyEquation() {
  const m = eqbox.querySelector(".gx-m"); if (!m) return;
  eqbox.classList.add("gx-fly");
  const pageFormula = document.querySelector(".hero .score .formula");
  if (!pageFormula || !pageFormula.getBoundingClientRect().width) { m.style.opacity = "0"; return; }
  const tr = pageFormula.getBoundingClientRect(), mr = m.getBoundingClientRect();
  const ink = (m.querySelector(".katex-display > .katex .katex-html") || m).getBoundingClientRect();
  if (!tr.width || !ink.width) return;
  const s = Math.min(tr.width / ink.width, tr.height / ink.height);
  const dx = tr.left + tr.width / 2 - (mr.left + (ink.left - mr.left + ink.width / 2) * s);
  const dy = tr.top + tr.height / 2 - (mr.top + (ink.top - mr.top + ink.height / 2) * s);
  m.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${s.toFixed(4)})`;
}

/* ---------------- HUD ---------------- */
const NAMES = [L3("Planck length", "Planck uzunluğu", "Planck-Länge"), L3("Horizon", "Ufuk", "Horizont"), L3("Curvature", "Eğrilik", "Krümmung"), L3("Holography", "Holografi", "Holografie"),
  L3("Form base", "Ana form", "Grundform"), L3("Membrane", "Zar", "Membran"), L3("Minimal surface", "Minimal yüzey", "Minimalfläche"), L3("Möbius strip", "Möbius şeridi", "Möbiusband"), "Torus", "Jacobian", L3("Hessian", "Hessian", "Hesse"), L3("Classes", "Sınıflar", "Klassen"), L3("Fractal", "Fraktal", "Fraktal"), "Form B"];
const SCALE = ["10⁻³⁵ m", "10⁴ m", "10⁴ m", "AdS₃", "10⁴ m · Ankara", "a = 0.8", "a = 1", "R = 1 · w = 0.45", "R = 1 · r = 0.42", "F : R² → R²", "f : R² → R", "10⁴ m", `10³ m · ${L3("fabric", "doku", "Gefüge")}`, "10⁴ m"];
NAMES.splice(6, 0, "Chladni"); NAMES.splice(11, 0, L3("Phase portrait", "Faz portresi", "Phasenporträt"));
NAMES.splice(13, 0, L3("Kernel density", "Çekirdek yoğunluk", "Kerndichte"), L3("Catchments", "Etki alanları", "Einzugsgebiete"), L3("Laplacian", "Laplasyen", "Laplace"), L3("Commuting", "İşe gidiş", "Pendeln"));
NAMES.splice(17, 0, "LISA");
NAMES.splice(14, 0, "Ripley K / L"); NAMES.splice(16, 0, L3("Rank–size", "Sıra–büyüklük", "Rang–Größe"));
NAMES.splice(17, 0, CITY2 ? "Ankara · İzmir" : L3("Two cities", "İki kent", "Zwei Städte"));
SCALE.splice(6, 0, "(m, n, ±)"); SCALE.splice(11, 0, "x′ = A x"); SCALE.splice(13, 0, "f̂_h", "P_ij", "∇²u", "v : R² → R²"); SCALE.splice(17, 0, "I_i");
SCALE.splice(14, 0, RC ? `L(r) · r ${L3("in km", "km cinsinden", "in km")}` : "L(r)"); SCALE.splice(16, 0, "log S_r ∝ −ζ log r"); SCALE.splice(17, 0, "D₀ · ζ");
/* the HUD lists were built in the 24-scene order; from here on they follow ORDER, keyed by scene id */
const OLD24 = ["planck", "horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "rip", "huff", "zipf", "cities", "lap", "div", "lisa", "cls", "fractal", "formb"];
const byId = (arr, extra) => { const m = {}; OLD24.forEach((id, i) => { m[id] = arr[i]; }); Object.assign(m, extra); arr.splice(0, arr.length, ...ORDER.map(id => m[id] ?? "")); };
byId(NAMES, { krig: "Kriging", perc: L3("Percolation", "Perkolasyon", "Perkolation"), dla: "DLA", cpt: L3("Central places", "Merkezi yerler", "Zentrale Orte"), acc: L3("Accessibility", "Erişilebilirlik", "Erreichbarkeit"), iso: L3("Isochrones", "İzokronlar", "Isochronen") });
byId(SCALE, { krig: "γ(h) · ẑ(x)", perc: "P∞(θ)", dla: "N(r) ∝ r^D", cpt: "K = 3", acc: "A_i = Σ D_j e^−βd", iso: "|∇T| = 1/v" });
$(".gx-bl").innerHTML = NAMES.map(() => `<i class="gx-seg"><i></i></i>`).join("") + `<span class="gx-name"></span>`;
const segs = [...dlg.querySelectorAll(".gx-seg > i")];
const PARAMS = [`ħ = 1.0546 × 10⁻³⁴ · G = 6.6743 × 10⁻¹¹ · c = 2.9979 × 10⁸ (SI)`, "k = 1.3806 × 10⁻²³ J/K · M☉ = 1.9885 × 10³⁰ kg", L3("conceptual paths, not geodesics · embedding of the equatorial slice", "temsili yollar, jeodezik değil · ekvator kesitinin gömmesi", "schematische Wege, keine Geodäten · Einbettung des Äquatorschnitts"),
  L3("Poincaré disk · rings of equal hyperbolic distance", "Poincaré diski · eşit hiperbolik uzaklık halkaları", "Poincaré-Scheibe · Ringe gleicher hyperbolischer Distanz"), `D = 0.08 · r = 0.025 · ${UW}×${UH} · Euler · floor 0.002 · ${L3("synthetic seeds", "sentetik tohumlar", "synthetische Keime")}`, `c = 0.9 · n = 1…4 · ${DXN}×${DYN} ${L3("columns", "sütun", "Säulen")} · J₀ ${L3("by quadrature", "sayısal integralle", "per Quadratur")}`, `${L3("64 × 24 tiles", "64 × 24 karo", "64 × 24 Kacheln")} · v ∈ [−1.45, 1.45] · ${L3("colour = K", "renk = K", "Farbe = K")}`,
  `u ∈ [0, 2π] · v ∈ [−0.45, 0.45] · ${L3("one boundary, χ = 0", "tek sınır, χ = 0", "ein Rand, χ = 0")}`, `K ∈ [${(-1 / (.42 * .58)).toFixed(3)}, ${(1 / (.42 * 1.42)).toFixed(3)}] · ${L3("colour = sign of K", "renk = K’nin işareti", "Farbe = Vorzeichen von K")}`, `${JXN}×${JYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("height = log det J · white line: det J = 1 · arrows = F(P) − P", "yükseklik = log det J · beyaz çizgi: det J = 1 · oklar = F(P) − P", "Höhe = log det J · weiße Linie: det J = 1 · Pfeile = F(P) − P")}`,
  `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("cap = centre · saddle = corridor · bowl = void · arrows = ∇f", "tepe = merkez · semer = koridor · çanak = boşluk · oklar = ∇f", "Kuppe = Zentrum · Sattel = Korridor · Schale = Leere · Pfeile = ∇f")}${RC ? ` · f = ${L3("built area", "yapılı alan", "bebaute Fläche")} ⊛ G_σ, σ: ${RC.SIG[0]} → ${RC.SIG[RC.SIG.length - 1]} ${L3("tiles", "karo", "Kacheln")} · H ${L3("by finite differences", "sonlu farklarla", "per finiten Differenzen")}` : ""}`,
  `δ = 0.1 · W: ${L3("rook", "kenar komşuluğu", "Rook")} · ${L3("tower height = u(t₁) with seeded variation (schematic)", "kule yüksekliği = u(t₁), tohumlu çeşitleme (şematik)", "Turmhöhe = u(t₁) mit Saat-Variation (schematisch)")} · ${L3("then the types change: tower → slab → courtyard → podium (schematic)", "sonra tipler değişir: kule → lamel → avlu → podyum (şematik)", "dann wechseln die Typen: Turm → Zeile → Hof → Sockel (schematisch)")}`, `${SW}×${SH} · ${L3("box sizes 64 → 4", "kutu boyları 64 → 4", "Boxgrößen 64 → 4")}`, ""];
PARAMS.splice(6, 0, `(m, n, ±): (1,2,−) (2,3,−) (1,4,+) (3,5,−) (2,5,+) (4,5,−) · ${L3("free-plate approximation", "serbest plaka yaklaşımı", "Näherung freie Platte")}`);
PARAMS.splice(11, 0, L3("A: node → saddle → spiral → centre · height = |A x| · streaks follow x′", "A: düğüm → semer → sarmal → merkez · yükseklik = |A x| · izler x′'yi izler", "A: Knoten → Sattel → Spirale → Zentrum · Höhe = |A x| · Spuren folgen x′"));
PARAMS.splice(13, 0, RC ? L3(`n = 140 of ${RC.n.toLocaleString("en-US")} buildings · h: 0.10 → 0.03 → 0.40 → h_ISE · ISE against all buildings`, `${RC.n.toLocaleString("tr-TR")} binadan n = 140 · h: 0.10 → 0.03 → 0.40 → h_ISE · ISE tüm binalara göre`, `n = 140 von ${RC.n.toLocaleString("de-DE")} Gebäuden · h: 0.10 → 0.03 → 0.40 → h_ISE · ISE gegen alle Gebäude`) : L3("n = 140 points drawn from the density · h: 0.10 → 0.03 → 0.40 → h_ISE", "yoğunluktan çekilen n = 140 nokta · h: 0.10 → 0.03 → 0.40 → h_ISE", "n = 140 Punkte aus der Dichte · h: 0.10 → 0.03 → 0.40 → h_ISE"),
  L3("α = 1 · β: 1.1 → 3.2 → 2.6 · centres = density peaks · colour = winning centre", "α = 1 · β: 1.1 → 3.2 → 2.6 · merkezler = yoğunluk tepeleri · renk = kazanan merkez", "α = 1 · β: 1.1 → 3.2 → 2.6 · Zentren = Dichtegipfel · Farbe = gewinnendes Zentrum"),
  (RC ? L3("u₀ = built area per tile (real) · ", "u₀ = karo başına yapılı alan (gerçek) · ", "u₀ = bebaute Fläche je Kachel (real) · ") : "") + L3("blocky density · explicit Euler, D Δt/Δx² = 0.2 · Neumann edges · colour = sign of ∇²u", "bloklu yoğunluk · açık Euler, D Δt/Δx² = 0.2 · Neumann kenarlar · renk = ∇²u işareti", "blockige Dichte · explizites Euler, D Δt/Δx² = 0.2 · Neumann-Ränder · Farbe = Vorzeichen von ∇²u"),
  L3("v = k(t)∇φ + rot ψ · k: +1 morning → −1 evening · height = ∇·v · sources ember, sinks cyan, curl white", "v = k(t)∇φ + rot ψ · k: sabah +1 → akşam −1 · yükseklik = ∇·v · kaynak turuncu, kuyu camgöbeği, rotasyonel beyaz", "v = k(t)∇φ + rot ψ · k: morgens +1 → abends −1 · Höhe = ∇·v · Quellen orange, Senken cyan, Rotation weiß"));
PARAMS.splice(17, 0, `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("Δu = u(t) − u(t₀) of this run · rook W, row-standardised · 99 conditional permutations · p ≤ 0.05", "Δu = u(t) − u(t₀), bu koşu · kenar komşuluğu W, satır-standart · 99 koşullu permütasyon · p ≤ 0.05", "Δu = u(t) − u(t₀) dieses Laufs · Rook-W, zeilenstandardisiert · 99 bedingte Permutationen · p ≤ 0.05")}`);
{ const csr = L3("99 CSR patterns, no edge correction on either side", "99 CSR deseni, iki tarafta da kenar düzeltmesi yok", "99 CSR-Muster, beidseitig ohne Randkorrektur");
  PARAMS.splice(14, 0, `n = 140 · r: 0.04 → 0.55 → r* · ${L3("height = (points within r − λπr²) / √(λπr²)", "yükseklik = (r içindeki nokta − λπr²) / √(λπr²)", "Höhe = (Punkte in r − λπr²) / √(λπr²)")} · ${csr}`);
  PARAMS.splice(16, 0, RC ? `${CITY.clusters.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("settlements", "yerleşim", "Siedlungen")} · ${L3("buildings < 25 m apart join (CCA, raster 25 m)", "25 m'den yakın binalar birleşir (CCA, 25 m raster)", "Gebäude < 25 m Abstand verbinden sich (CCA, Raster 25 m)")} · ${L3("height = log S_r · OLS on the 400 largest", "yükseklik = log S_r · en büyük 400 üzerinde EKK", "Höhe = log S_r · KQ über die 400 größten")}`
    : L3("connected tiles with density > 0.2 (synthetic) · height = log S_r · OLS", "yoğunluğu > 0.2 olan bitişik karolar (sentetik) · yükseklik = log S_r · EKK", "verbundene Kacheln mit Dichte > 0,2 (synthetisch) · Höhe = log S_r · KQ"));
  PARAMS.splice(17, 0, CITY2 ? L3("two boxes of 19.2 × 11.9 km at one scale · height = built area · N(ε) on occupied 25 m cells, ε = 25 m → 3.2 km · tile boxes 8 → 1 for illustration · OLS",
      "aynı ölçekte iki 19.2 × 11.9 km kutu · yükseklik = yapılı alan · N(ε) dolu 25 m hücrelerde, ε = 25 m → 3.2 km · karo kutuları 8 → 1 gösterim için · EKK",
      "zwei Kästen von 19,2 × 11,9 km im selben Maßstab · Höhe = bebaute Fläche · N(ε) auf belegten 25-m-Zellen, ε = 25 m → 3,2 km · Kachelboxen 8 → 1 zur Veranschaulichung · KQ")
    : L3("two synthetic cities · N(ε) on tiles with density > 0.2, ε = 1 → 16 tiles · OLS", "iki sentetik kent · N(ε) yoğunluğu > 0.2 olan karolarda, ε = 1 → 16 karo · EKK", "zwei synthetische Städte · N(ε) auf Kacheln mit Dichte > 0,2, ε = 1 → 16 Kacheln · KQ")); }
byId(PARAMS, {
  krig: L3("n = 90 stratified samples · empirical γ in 12 bins · spherical model, weighted least squares · ordinary kriging · blue = kriging s.d.", "n = 90 tabakalı örnek · 12 aralıkta deneysel γ · küresel model, ağırlıklı en küçük kareler · sıradan kriging · mavi = kriging s.s.", "n = 90 geschichtete Proben · empirisches γ in 12 Klassen · sphärisches Modell, gewichtete KQ · gewöhnliches Kriging · Blau = Kriging-Std.abw."),
  perc: L3("θ: 1.1 → 0.03 → θ_c · 4-neighbour clusters · signal = the largest cluster · P∞ = share of occupied tiles in it", "θ: 1.1 → 0.03 → θ_c · 4 komşulu kümeler · sinyal = en büyük küme · P∞ = dolu karoların içindeki payı", "θ: 1,1 → 0,03 → θ_c · 4er-Nachbarschaft · Signal = größter Cluster · P∞ = Anteil der besetzten Kacheln darin"),
  dla: L3("walkers on the tile grid, launched outside the cluster, killed far away · mass–radius fit over 2 ≤ r ≤ 0.7 r_max · model, synthetic", "yürüyüşçüler karo ızgarasında, kümenin dışından salınır, uzakta silinir · kütle–yarıçap uydurması 2 ≤ r ≤ 0.7 r_max · model, sentetik", "Wanderer auf dem Kachelgitter, außerhalb gestartet, fern gelöscht · Masse-Radius-Fit über 2 ≤ r ≤ 0,7 r_max · Modell, synthetisch"),
  cpt: L3("K = 3 · three orders, √3 apart and turned 30° · pillars = places · edges = market areas · ground = built area", "K = 3 · üç kademe, √3 aralıkla ve 30° dönük · sütunlar = yerler · kenarlar = pazar alanları · zemin = yapılı alan", "K = 3 · drei Ordnungen, √3 auseinander und um 30° gedreht · Säulen = Orte · Kanten = Marktgebiete · Grund = bebaute Fläche"),
  acc: L3("β: 8 → 0.8 → 2 per unit · D = built area in 2×2 tiles · normalised · arcs = T_ij between the six strongest peaks", "β: 8 → 0.8 → 2 / birim · D = 2×2 karoda yapılı alan · normalize · yaylar = en güçlü altı tepe arasında T_ij", "β: 8 → 0,8 → 2 je Einheit · D = bebaute Fläche in 2×2 Kacheln · normiert · Bögen = T_ij zwischen den sechs stärksten Gipfeln"),
  iso: L3("speed 12–36 km/h, rising with the built area (schematic) · 8-neighbour Dijkstra · terraces = 5 min", "hız 12–36 km/sa, yapılı alanla artar (şematik) · 8 komşulu Dijkstra · teraslar = 5 dk", "Geschwindigkeit 12–36 km/h, steigt mit der bebauten Fläche (schematisch) · Dijkstra mit 8 Nachbarn · Terrassen = 5 min")
});
let lastI = -1, CARD_A = 0;
/* screen readers hear each scene once: its number, title and note (the canvas itself is decorative) */
const srEl = $(".gx-sr");
function announce(i) {
  const S = SCENES[i], m = S.eq ? META[S.eq] : null, title = S.title || (m ? m.title[LANG] : NAMES[i]);
  srEl.textContent = `${L3("Scene", "Sahne", "Szene")} ${i + 1} / ${ORDER.length}: ${title}. ${(S.note || "").replace(/·/g, ",")}`;
}
function hudFrame(t) {
  const i = sceneAt(t);
  if (i !== lastI) { lastI = i; announce(i); $(".gx-phase").textContent = NAMES[i]; $(".gx-name").textContent = `${String(i + 1).padStart(2, "0")} / ${NAMES.length} · ${NAMES[i]}`; $(".gx-params").textContent = PARAMS[i]; }
  const ts = [...ORDER.map(k => T[k]), T.flip0];
  segs.forEach((s, k) => s.style.transform = `scaleX(${span(t, ts[k], ts[k + 1]).toFixed(3)})`);
  $(".gx-clock").textContent = `t = ${t.toFixed(3)} s`;
  $(".gx-scale").textContent = `${L3("scale", "ölçek", "Maßstab")} ≈ ${SCALE[i]}`;
  const showC = t > T.base - .4 && t < T.base + 1.6, kk = sci(span(t, T.base - .4, T.base + .6));
  const scr = v => (kk < 1 ? v * kk + (1 - kk) * rand() * 90 : v).toFixed(2).padStart(5, "0");
  $(".gx-lat").textContent = `${scr(39.89)}° ${L3("N", "K", "N")}`; $(".gx-lon").textContent = `${scr(32.78)}° ${L3("E", "D", "O")}`; $(".gx-coord-note").textContent = "Ankara";
  $(".gx-coord").classList.toggle("gx-off", !showC);
  dlg.querySelectorAll(".gx-cross").forEach(c => c.classList.toggle("gx-off", t > 1.4 && !showC));
  hud.classList.toggle("gx-off", t > T.c0 + .1);
  $(".gx-credit").classList.toggle("gx-off", !CITY || t < T.hes - .2 || t >= T.lisa);
    $(".gx-ctl").classList.toggle("gx-off", t > T.c0 + .1);
  if (t < T.fly) showScene(i);
  /* the title card over letterbox bars, then the end card with the sources while Form B stands */
  const cA = up(t, .15, .5) * down(t, 1.6, .5), lb = up(t, 0, .45) * down(t, 1.9, .7);
  card.style.opacity = cA.toFixed(3); card.style.transform = `translate(-50%, calc(-50% + ${(8 * (1 - cA)).toFixed(1)}px))`; card.style.letterSpacing = "";
  card.querySelector("h2").style.letterSpacing = `${(.18 + .1 * span(t, .15, 2.1)).toFixed(3)}em`;
  lbs.forEach(b => b.style.transform = `scaleY(${lb.toFixed(3)})`);
  CARD_A = cA; hud.style.opacity = (1 - .9 * cA).toFixed(3);
  /* the act caption: at the start of acts II–V, for two seconds, above the relief */
  { let A = null; for (const a of ACTS.slice(1)) if (t >= T[a.from] - .05 && t < T[a.from] + 2.4) A = a;
    const el = $(".gx-act"), k = A ? up(t, T[A.from], .45) * down(t, T[A.from] + 1.8, .55) : 0;
    if (A && el.dataset.n !== A.n) { el.dataset.n = A.n; el.querySelector("b").textContent = `${A.n} · ${A.name[LANG]}`; el.querySelector("span").textContent = A.q[LANG]; }
    el.style.opacity = k.toFixed(3); el.style.transform = `translate(-50%, ${(10 * (1 - k)).toFixed(1)}px)`; }
  const eA = up(t, T.formb + .2, .5) * down(t, T.c0 - .3, .4);
  endCard.style.opacity = eA.toFixed(3); endCard.classList.toggle("gx-live", eA > .5);
}

/* ---------------- the spark: Planck cell → brand dot ---------------- */
let flyFrom = [VW / 2, VH / 2];
function sparkFrame(t) {
  let x = VW / 2, y = VH / 2, s = 1, o = 0;
  const ig = span(t, .2, .7);
  s = t < .2 ? .6 + .4 * sci(span(t, .05, .2)) : 1 + 1.8 * Math.sin(Math.PI * Math.min(1, ig * 1.4)) * (1 - ig);
  const p = project(MVP, 0, funnel(0) * W.S + HGT * .9, 0); x = p[0]; y = p[1];
  o = (t < .2 ? sci(span(t, .05, .2)) : 1) * (1 - .6 * W.Hz) * (1 - .4 * W.K) * (1 - span(t, T.c0 - .2, T.c0 + .3));   /* the mark's own dot takes over */
  flyFrom = [x, y];
  spark.style.opacity = o.toFixed(3);
  spark.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
}

/* ---------------- the hand-off ---------------- */
function startFlip(t, rate) {
  if (flipAt !== null) return;
  flipAt = t; flipRate = rate; const c = project(MVP, 0, 0, 0); flipOrigin = [c[0], c[1]];
  stage.style.background = "transparent";
}
function flipFrame(t) {
  const pr = flipProg(t), k = pr / FLIP_TOTAL;
  /* the flown equation leaves exactly when the tile over the hero's own Form B turns */
  /* the equation stays back while the mark is drawn, flies into the hero's Form B, and leaves as the iris passes */
  const mk = t >= T.c0 ? 1 - .85 * up(t, T.c0, .3) * down(t, T.fly - .1, .3) : 1;
  eqbox.style.opacity = (mk * (1 - CARD_A) * (1 - clamp((k - .45) / .25))).toFixed(3);
  return k;
}

/* ---------------- main loop ---------------- */
let t = 0, last = performance.now(), raf = 0, acc = 0, gacc = 0, waveR = 0, flags = {}, exiting = null, closed = false;
const once = (k, f) => { if (!flags[k]) { flags[k] = 1; f(); } };
function simulate(dt) {
  /* governing form: parameters follow the manuscript's three forms */
  FP.kap = t >= T.drum ? .0012 * up(t, T.drum, .5) : 0; FP.lam = t >= T.drum ? .06 * up(t, T.drum, .5) : 0;
  FP.beta = t >= T.formb ? 4 * up(t, T.formb, .5) : 0;
  const uspf = t < T.base ? 0 : t < T.drum ? 2 : t < T.cls ? .16 : .2;
  acc += uspf * dt * 60;
  for (const s of SEEDS) if (!s.done && t >= s.t) { s.done = 1; stepForm([s.x, s.y, s.r, 1]); }
  let n = Math.min(24, Math.floor(acc)); acc -= n; while (n-- > 0) stepForm();
  /* the Jacobi sweep, 48 sweeps across the inverse scene */
  if (t >= T.drum) once("u0", () => { A_CUR = A_RAW.slice(); while (jac.m < 48) jacobiSweep(); uploadA(); U0 = readU(); });
  if (t >= T.lisa) once("cls", classify);
  /* street fabric */
  const gspf = t < T.fractal ? 0 : t < T.m0 ? 44 : t < T.m1 ? 10 : t < T.end ? 3 : 1;
  gacc += gspf * dt * 60;
  let gn = Math.min(64, Math.floor(gacc)); gacc -= gn;
  if (t > WAVE.t0 && waveR < WAVE.r1) { const r = WAVE.r1 * meas(span(t, WAVE.t0, WAVE.t1)); stepGS([r, Math.max(.02, (r - waveR) * 1.6), 1]); gn--; waveR = r; }
  while (gn-- > 0) stepGS([waveR, 0, 0]);
  if (t >= T.m0) once("measure", measure);
}
/* the pointer's probe on the land: a ring where the reading is taken */
function drawProbe(t) {
  if (!probeOn() || W.L < .3 || !(t < T.kde || (t >= T.div && t < T.lisa))) return;
  const [x, y] = UP.w, gy = landY(t, x, y) + .02, ring = [];
  for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283; ring.push(project(MVP, x + .045 * Math.cos(an), gy, y + .045 * Math.sin(an))); }
  g.save(); g.globalCompositeOperation = ADD(); line(g, ring, hot(), .9, 1.4); g.restore();
}

/* ---------------- quality: steps down when frames run long; ?gxq= forces a level, ?gxdebug shows the meter ---------------- */
const QFORCE = parseFloat(qs.get("gxq")), DBG = qs.has("gxdebug"), NOGRADE = qs.has("gxnograde");
let QUAL = isNaN(QFORCE) ? 2 : clamp(QFORCE | 0, 0, 2), ftE = 16, slowFor = 0;
const dbg = DBG ? Object.assign(document.createElement("div"), { className: "gx-dbg" }) : null; if (dbg) dlg.appendChild(dbg);
/* one ladder for quality and resolution: [DPR, QUAL] from the best down; long slow frames step down,
   a long run of fast ones steps back up one rung (never while the hand-off runs) */
const DPRF = parseFloat(qs.get("gxdpr"));
const LADDER = [[DPR, 2], [DPR, 1], [Math.min(DPR, 1), 1], [Math.min(DPR, 1), 0], [Math.min(DPR, .75), 0]].filter((r, i, a) => !i || r[0] !== a[i - 1][0] || r[1] !== a[i - 1][1]);
let rung = isNaN(QFORCE) ? 0 : LADDER.findIndex(r => r[1] <= QFORCE), fastFor = 0;
if (rung < 0) rung = LADDER.length - 1;
if (!isNaN(DPRF)) buildTargets(clamp(DPRF, .5, 2));
function setRung(r) { rung = r; QUAL = LADDER[r][1]; if (isNaN(DPRF) && LADDER[r][0] !== curDPR) buildTargets(LADDER[r][0]); }
function perfFrame(real) {
  ftE = lerp(ftE, real * 1000, .08);
  if (isNaN(AT) && isNaN(QFORCE) && !exiting && flipAt === null && t > 1.5 && !paused) {
    if (ftE > 26) slowFor += real; else slowFor = Math.max(0, slowFor - real * .5);
    if (ftE < 15) fastFor += real; else fastFor = 0;
    if (slowFor > 1.5 && rung < LADDER.length - 1) { setRung(rung + 1); slowFor = 0; fastFor = 0; }
    else if (fastFor > 6 && rung > 0) { setRung(rung - 1); fastFor = 0; }
  }
  if (dbg) dbg.textContent = `${(1000 / ftE).toFixed(0)} fps · ${ftE.toFixed(1)} ms · q${QUAL} · dpr ${curDPR.toFixed(2)} · t ${t.toFixed(2)} · ${mode}${paused ? " · paused" : ""}${seekT !== null ? " → " + seekT.toFixed(2) : ""}`;
}

/* ---------------- sound: synthesised in the browser, off until asked for ----------------
   A small score in D (dorian / minor, resolving to D major at the end): every scene has its chord, a soft
   four-voice pad glides between them over a bass root, a scene change plucks the new chord as an arpeggio,
   the land's tile waves run a harp glissando, the KDE points sound pentatonic notes by where they land,
   the drum keeps its Bessel ratios over the chord's root and the Chladni modes are tuned to the scale. */
const AUD = { on: false, ctx: null };
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = { planck: [50, 57, 64, 69], horizon: [46, 53, 57, 62], einstein: [43, 50, 53, 58], rt: [45, 52, 57, 64],
  base: [50, 57, 62, 65], drum: [41, 48, 53, 57], chl: [48, 55, 60, 64], minimal: [46, 53, 58, 62], mobius: [43, 50, 55, 58], torus: [45, 52, 57, 61],
  jac: [50, 57, 62, 65], phase: [48, 55, 60, 64], hes: [41, 48, 53, 57], kde: [48, 55, 60, 64], rip: [50, 57, 62, 65], huff: [46, 53, 58, 62],
  zipf: [41, 48, 53, 60], cities: [48, 55, 60, 67], krig: [45, 52, 57, 60], perc: [48, 55, 60, 64], dla: [46, 53, 58, 62],
  cpt: [43, 50, 55, 59], acc: [48, 55, 60, 64], iso: [45, 52, 57, 61], lap: [43, 50, 55, 58], div: [46, 53, 58, 62], lisa: [45, 52, 57, 61], cls: [50, 57, 62, 65],
  fractal: [46, 53, 58, 65], formb: [50, 57, 62, 66] };
const chordAt = i => CHORDS[ORDER[i]] || CHORDS.base;
const SCALE_D = [2, 4, 5, 7, 9, 11, 12];   /* D dorian, as pitch classes above C: D E F G A B C */
const snapScale = f => { const m = 69 + 12 * Math.log2(f), o = Math.floor(m / 12) * 12; let best = m, bd = 1e9; for (const k of [-12, 0, 12]) for (const pc of SCALE_D) { const c = o + k + pc, d = Math.abs(c - m); if (d < bd) { bd = d; best = c; } } return mtof(best); };
const PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81, 84];   /* D minor pentatonic over two octaves */
function audBuild() {
  const C = new (window.AudioContext || window.webkitAudioContext)(), A = AUD; A.ctx = C;
  A.master = C.createGain(); A.master.gain.value = 0;
  const comp = C.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 2.5; A.master.connect(comp); comp.connect(C.destination);
  /* a smooth hall: decaying noise, low-passed along its tail */
  const len = Math.floor(C.sampleRate * 3.2), ir = C.createBuffer(2, len, C.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const k = i / len, a = .12 + .85 * (1 - k); lp += a * ((Math.random() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - k, 2.4); } }
  A.verb = C.createConvolver(); A.verb.buffer = ir; A.wet = C.createGain(); A.wet.gain.value = .42; A.verb.connect(A.wet); A.wet.connect(A.master);
  A.bus = C.createGain(); A.bus.gain.value = .9; A.bus.connect(A.master); A.bus.connect(A.verb);
  A.lp = C.createBiquadFilter(); A.lp.type = "lowpass"; A.lp.frequency.value = 700; A.lp.Q.value = .5;
  A.padG = C.createGain(); A.padG.gain.value = 0; A.lp.connect(A.padG); A.padG.connect(A.bus);
  /* a slow tremolo breathes the pad */
  const lfo = C.createOscillator(), lfoG = C.createGain(); lfo.frequency.value = .17; lfoG.gain.value = .012; lfo.connect(lfoG); lfoG.connect(A.padG.gain); lfo.start();
  const ch0 = chordAt(0);
  A.pad = ch0.map((m, v) => { const pan = C.createStereoPanner ? C.createStereoPanner() : null, g_ = C.createGain(); g_.gain.value = v === 0 ? .32 : .24;
    const os = [["sine", -4], ["triangle", 5]].map(([ty, dt]) => { const o = C.createOscillator(); o.type = ty; o.frequency.value = mtof(m); o.detune.value = dt; o.connect(g_); o.start(); return o; });
    if (pan) { pan.pan.value = [-.35, .3, -.15, .4][v]; g_.connect(pan); pan.connect(A.lp); } else g_.connect(A.lp); return os; });
  A.bass = C.createOscillator(); A.bass.type = "sine"; A.bass.frequency.value = mtof(ch0[0] - 12); A.bassG = C.createGain(); A.bassG.gain.value = 0; A.bass.connect(A.bassG); A.bassG.connect(A.bus); A.bass.start();
  A.part = [0, 1, 2, 3].map(() => { const o = C.createOscillator(), gg = C.createGain(); o.type = "sine"; gg.gain.value = 0; o.connect(gg); gg.connect(A.bus); o.start(); return { o, g: gg }; });
  A.lastScene = -1; A.lastT = t; A.lastClick = 0; A.lastLand = -1; A.flipDone = false;
}
/* a plucked note: triangle + a soft octave partial, fast attack, exponential decay; at a time offset */
function pluck(m, gain, at = 0, dur = 1.6, pan = 0) {
  const A = AUD, C = A.ctx, n = C.currentTime + at, env = C.createGain(), f = mtof(m), lpf = C.createBiquadFilter();
  lpf.type = "lowpass"; lpf.frequency.setValueAtTime(Math.min(9000, f * 8), n); lpf.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.5), n + dur);
  const o1 = C.createOscillator(), o2 = C.createOscillator(), g2 = C.createGain(); o1.type = "triangle"; o2.type = "sine"; o1.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = .25;
  o1.connect(lpf); o2.connect(g2); g2.connect(lpf); lpf.connect(env);
  if (C.createStereoPanner) { const p_ = C.createStereoPanner(); p_.pan.value = pan; env.connect(p_); p_.connect(A.bus); } else env.connect(A.bus);
  env.gain.setValueAtTime(0, n); env.gain.linearRampToValueAtTime(gain, n + .008); env.gain.exponentialRampToValueAtTime(.0001, n + dur);
  o1.start(n); o2.start(n); o1.stop(n + dur + .05); o2.stop(n + dur + .05);
}
/* the chord of a scene as an arpeggio, one or two octaves up */
function arpeggio(ch, gain, step = .09, octs = 1) {
  const notes = []; for (let o = 0; o < octs; o++) for (const m of ch.slice(1)) notes.push(m + 12 * (o + 1));
  notes.forEach((m, k) => pluck(m, gain * (1 - .35 * k / notes.length), k * step, 1.8, -.5 + k / Math.max(1, notes.length - 1)));
}
function audFrame(t, real) {
  const A = AUD; if (!A.on || !A.ctx || A.ctx.state !== "running") return;
  const C = A.ctx, now = C.currentTime, i = sceneAt(t), live = !exiting && (seekT !== null || (mode === "auto" && !paused)), ch = chordAt(i);
  /* the pad and the bass glide to the scene's chord */
  A.pad.forEach((os, v) => os.forEach(o => o.frequency.setTargetAtTime(mtof(ch[v]), now, .45)));
  A.bass.frequency.setTargetAtTime(mtof(ch[0] - 12), now, .35);
  const energy = W.L * .7 + W.K + W.C * .8 + W.D + W.Ch + W.J + W.F + W.Mn * .7 + W.S * .6 + W.R * .6 + .2;
  A.lp.frequency.setTargetAtTime(420 + 1400 * clamp(energy / 2), now, .6);
  const end = exiting || t > T.end;
  A.padG.gain.setTargetAtTime(end ? 0 : .055, now, exiting ? .25 : .9); A.bassG.gain.setTargetAtTime(end ? 0 : .05, now, exiting ? .25 : .9);
  /* the drum sounds its Bessel partials over the chord's root, the plate its two modes tuned to the scale */
  const tg = [[0, 0], [0, 0], [0, 0], [0, 0]];
  if (W.D > .01) { const tt = t - T.drum, a = [1, up(t, T.drum + .7, .7), up(t, T.drum + 1.4, .7), up(t, T.drum + 2.1, .7)], f0 = mtof(ch[0] + 12); for (let n = 0; n < 4; n++) tg[n] = [f0 * JZ[n] / JZ[0], .012 * W.D * a[n] * (.35 + .65 * Math.abs(Math.cos(JZ[n] * .9 * tt + 1.3 * n)))]; }
  else if (W.Ch > .01) { const c = chlPair(t), tt = t - T.chl, om = M => 1.6 + .55 * Math.hypot(M[0], M[1]), f0 = mtof(ch[0] + 12);
    tg[0] = [snapScale(f0 * Math.hypot(c.A[0], c.A[1]) / Math.hypot(1, 2)), .022 * W.Ch * c.wA * (.4 + .6 * Math.abs(Math.cos(om(c.A) * tt)))]; tg[1] = [snapScale(f0 * Math.hypot(c.B[0], c.B[1]) / Math.hypot(1, 2)), .022 * W.Ch * c.wB * (.4 + .6 * Math.abs(Math.cos(om(c.B) * tt + 1)))]; }
  A.part.forEach((v, n) => { if (tg[n][0]) v.o.frequency.setTargetAtTime(tg[n][0], now, .08); v.g.gain.setTargetAtTime(live ? tg[n][1] : 0, now, .12); });
  /* a scene change plucks its chord; a land morph runs a glissando over two octaves as the wave travels */
  let li = -1; LSC.forEach((id, k) => { if (t >= T[id]) li = k; });
  const landMorph = li !== A.lastLand && li > 0;
  if (i !== A.lastScene) { if (A.lastScene >= 0 && live && seekT === null) arpeggio(ch, .05, landMorph ? .07 : .11, landMorph ? 2 : 1); A.lastScene = i; }
  A.lastLand = li;
  /* the KDE points: one pentatonic note each, higher towards the north */
  if (KD && live && t > T.kde && t < T.kde + 1.3) for (let q = 0; q < KD.n; q++) { const at = T.kde + KD.arr[q]; if (at > A.lastT && at <= t && now - A.lastClick > .045) {
    const y = KD.pts[q][1], k = clamp(Math.round((1 - (y / 1.3 + 1) / 2) * (PENTA.length - 1)), 0, PENTA.length - 1); pluck(PENTA[k], .018, 0, .9, clamp(KD.pts[q][0] / 2, -.8, .8)); A.lastClick = now; } }
  /* sonification, rank–size: as the settlements rise in rank order, the first twelve each sound a note; rank 1 the
     highest, the pitch falling with log r along the D minor pentatonic (what the plate plots, heard) */
  if (ZP && live && t > T.zipf && t < T.zipf + 2.4) for (let r = 1; r <= Math.min(12, ZP.N); r++) {
    const at = T.zipf + .5 + 1.8 * Math.log(r) / Math.log(ZP.N);
    if (at > A.lastT && at <= t) { const k = Math.round((1 - Math.log(r) / Math.log(12)) * (PENTA.length - 1)); pluck(PENTA[clamp(k, 0, PENTA.length - 1)], .03, 0, 1.4, -.5 + r / 12); }
  }
  /* sonification, LISA: when the significant clusters stand, the HH cores sound the chord's upper tones and the
     LL pockets its lower ones, one note per ~40 clusters (at most six each) */
  if (LISA && live && A.lastT < T.lisa + 2.25 && t >= T.lisa + 2.25) {
    const hh = Math.min(6, Math.ceil(LISA.cnts[1] / 40)), ll = Math.min(6, Math.ceil(LISA.cnts[3] / 40));
    for (let q = 0; q < hh; q++) pluck(ch[1 + q % 3] + 24, .03, q * .09, 1.6, .5);
    for (let q = 0; q < ll; q++) pluck(ch[q % 3], .035, .05 + q * .11, 1.8, -.5);
  }
  /* the mark: the chord climbs; the hand-off resolves on D major */
  if (t >= T.c0 && !A.monoDone) { A.monoDone = true; arpeggio(CHORDS.formb, .045, .1, 2); }
  if (t >= T.flip0 && !A.flipDone) { A.flipDone = true; CHORDS.formb.forEach((m, k) => pluck(m + 12, .045, k * .02, 3.2, -.4 + k * .27)); pluck(86, .03, .25, 3.5, .2); }
  A.lastT = t;
}
function markSnd() { const b = $(".gx-snd"); b.classList.toggle("cur", AUD.on); b.setAttribute("aria-pressed", String(AUD.on)); }
function soundUp() { if (!AUD.ctx) audBuild(); AUD.ctx.resume(); AUD.master.gain.setTargetAtTime(.9, AUD.ctx.currentTime, .3); }
function toggleSound() {
  AUD.on = !AUD.on; try { localStorage.setItem("genesis-sound", AUD.on ? "1" : "0"); } catch (e) {}
  if (AUD.on) soundUp(); else if (AUD.ctx) AUD.master.gain.setTargetAtTime(0, AUD.ctx.currentTime, .15);
  markSnd();
}
$(".gx-snd").addEventListener("click", e => { e.stopPropagation(); toggleSound(); });
try { if (localStorage.getItem("genesis-sound") === "1") { AUD.on = true; const kick = () => { if (AUD.on) soundUp(); }; dlg.addEventListener("pointerdown", kick, { once: true }); dlg.addEventListener("keydown", kick, { once: true }); } } catch (e) {}
markSnd();

/* ---------------- transport: auto play, scroll scrubbing, seeking ---------------- */
const TEND = T.r1;                           /* the film can be scrubbed up to where the hand-off begins */
let mode = "auto", paused = false, seekT = null, fastSeek = false;
const SNAP_KEYS = ["base", "drum", "chl", "minimal", "jac", "hes", "kde", "huff", "lap", "div", "lisa", "cls", "fractal"], SNAPS = {};
const U_ZERO = new Float32Array(UW * UH * 4);
function readUFull() { const d = new Float32Array(UW * UH * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, us[0].fb); gl.readPixels(0, 0, UW, UH, gl.RGBA, gl.FLOAT, d); return d; }
function writeU(d) { for (const q of us) { gl.bindTexture(gl.TEXTURE_2D, q.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, UW, UH, gl.RGBA, gl.FLOAT, d); } }
/* the states of the models at each scene start, taken while the film plays forward */
function snapMaybe() {
  for (const k of SNAP_KEYS) if (!SNAPS[k] && t >= T[k] && t < T[k] + .5)
    SNAPS[k] = { t, u: readUFull(), acc, lap: LAP.u ? { u: LAP.u.slice(), p: LAP.p.slice(), v: LAP.v.slice(), u0: LAP.u0.slice(), steps: LAP.steps, acc: LAP.acc, added: LAP.added, sc: LAP.sc } : null };
}
/* going back: restore the latest state at or before the target, then play forward to it */
function rewind(target) {
  let sn = null; for (const k of SNAP_KEYS) { const q = SNAPS[k]; if (q && q.t <= target && (!sn || q.t > sn.t)) sn = q; }
  t = sn ? sn.t : 0; acc = sn ? sn.acc : 0; writeU(sn ? sn.u : U_ZERO);
  for (const sd of SEEDS) sd.done = t >= sd.t ? 1 : 0;
  if (t < T.drum) { flags.u0 = 0; jac = { m: 0, norms: [] }; U0 = null; }
  if (t < T.lisa) { flags.cls = 0; CL = null; LISA = null; WQ.lisa = null; }
  const L = sn && sn.lap;
  if (L) Object.assign(LAP, { u: L.u.slice(), p: L.p.slice(), v: L.v.slice(), u0: L.u0.slice(), steps: L.steps, acc: L.acc, added: L.added, sc: L.sc });
  else Object.assign(LAP, { u: null, p: null, v: null, u0: null, steps: 0, acc: 0, added: 0, sc: 0 });
  /* the street fabric only grows from the fractal scene on: back to its first state */
  for (const q of gs) { gl.bindTexture(gl.TEXTURE_2D, q.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, SW, SH, gl.RGBA, gl.FLOAT, gsInit); }
  steps = 0; gacc = 0; waveR = 0; flags.measure = 0; M = null;
  for (const q of PARTS) q.tr = [];
}
const SCENE_T = () => ORDER.map(k => T[k]);
function setMode(m) {
  mode = m; if (m === "scroll") paused = false;
  const b = $(".gx-mode"); b.classList.toggle("cur", m === "scroll"); b.setAttribute("aria-pressed", String(m === "scroll"));
  markPlay();
}
function markPlay() { const playing = mode === "auto" && !paused; const b = $(".gx-play"); b.classList.toggle("is-paused", !playing); b.setAttribute("aria-label", playing ? L3("Pause", "Duraklat", "Pause") : L3("Play", "Oynat", "Abspielen")); }
function togglePlay() { if (mode === "scroll") { setMode("auto"); paused = false; } else paused = !paused; seekT = null; markPlay(); }
function seekTo(x) { if (exiting || closed || t >= TEND) return; seekT = clamp(x, 0, TEND); }
function jump(dir) {
  const st = SCENE_T(), cur = seekT ?? t, i = sceneAt(cur);
  seekTo(dir > 0 ? (i + 1 < st.length ? st[i + 1] + .02 : TEND) : (cur - st[i] < .8 && i > 0 ? st[i - 1] + .02 : st[i] + .02));
}
/* scrolling scrubs the film; scrolling past its end plays the hand-off into the page */
const SPP = 1 / 360;
function scrub(dy) {
  if (exiting || closed || t >= TEND) return;
  if (mode !== "scroll") setMode("scroll");
  const nt = (seekT ?? t) + dy * SPP;
  if (nt >= TEND) { setMode("auto"); paused = false; markPlay(); seekT = TEND; return; }
  seekT = clamp(nt, 0, TEND);
}
dlg.addEventListener("wheel", e => { if (e.target.closest && e.target.closest(".gx-menu, .gx-help")) return; e.preventDefault(); scrub((e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? VH : 1) * e.deltaY); }, { passive: false });
let touchY = null;
/* touch: one finger scrubs the film; two fingers pinch to zoom and twist to turn the camera, which drifts back
   to the choreography when they let go */
let pinch = null;
const two = e => { const [a, b] = e.touches; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), an: Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX) }; };
dlg.addEventListener("touchstart", e => { if (onCtl(e)) return; if (e.touches.length === 2) { pinch = { ...two(e), z: camZoom, az: camAz }; touchY = null; } else if (!pinch) touchY = e.touches[0].clientY; }, { passive: true });
dlg.addEventListener("touchmove", e => {
  if (pinch && e.touches.length === 2) { const q = two(e); camZoom = clamp(pinch.z * pinch.d / Math.max(q.d, 1), .55, 1.8); camAz = pinch.az - (q.an - pinch.an); dragRel = performance.now(); return; }
  if (touchY === null) return; const y = e.touches[0].clientY; scrub((touchY - y) * 1.6); touchY = y; }, { passive: true });
dlg.addEventListener("touchend", e => { if (e.touches.length < 2 && pinch) { pinch = null; dragRel = performance.now(); } if (!e.touches.length) touchY = null; }, { passive: true });
dlg.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const onBtn = e.target && e.target.closest && e.target.closest("button");
  if (e.key === " " && !onBtn) { e.preventDefault(); togglePlay(); }
  else if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); jump(1); }
  else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); jump(-1); }
  else if (e.key === "m" || e.key === "M") { e.preventDefault(); toggleSound(); }
});
$(".gx-play").addEventListener("click", e => { e.stopPropagation(); togglePlay(); });
$(".gx-mode").addEventListener("click", e => { e.stopPropagation(); setMode(mode === "scroll" ? "auto" : "scroll"); if (mode === "auto") paused = false; markPlay(); });
dlg.querySelectorAll(".gx-seg").forEach((sg, k) => { sg.setAttribute("title", NAMES[k]); sg.addEventListener("click", e => { e.stopPropagation(); seekTo(SCENE_T()[k] + .02); }); });

/* ---------------- chapters, explore sliders, shortcuts, hidden tab ---------------- */
const menu = $(".gx-menu"), help = $(".gx-help"), chapBtn = $(".gx-chap"), exp = $(".gx-exp"), expIn = exp.querySelector("input");
let overlayPaused = null;
const sceneTitle = i => { const S = SCENES[i], m = S.eq ? META[S.eq] : null; return S.title || (m ? m.title[LANG] : NAMES[i]); };
menu.querySelector("ol").innerHTML = ORDER.map((id, i) => { const d = (i + 1 < ORDER.length ? T[ORDER[i + 1]] : T.flip0) - T[id], A = ACTS.find(a => a.from === id);
  return (A ? `<li class="gx-acth"><b>${A.n} · ${A.name[LANG]}</b> <span>${A.q[LANG]}</span></li>` : "") + `<li><button type="button" data-i="${i}"><span class="n">${String(i + 1).padStart(2, "0")}</span><b>${NAMES[i]}</b><small>${sceneTitle(i)}</small><i style="--w:${Math.min(1, d / 6.4).toFixed(2)}"></i><em>${d.toFixed(1)} s</em></button></li>`; }).join("");
function overlay(el, open) {
  if (open === !el.hidden) return;
  const any = () => !menu.hidden || !help.hidden;
  const wasAny = any();
  el.hidden = !open;
  if (el === menu) { chapBtn.setAttribute("aria-expanded", String(open)); chapBtn.classList.toggle("cur", open); }
  if (open && !wasAny) { overlayPaused = mode === "auto" && !paused; if (overlayPaused) { paused = true; markPlay(); } }
  if (!any() && overlayPaused) { paused = false; overlayPaused = null; markPlay(); }
  if (open) { if (el === menu) { const i = sceneAt(seekT ?? t); menu.querySelectorAll("[data-i]").forEach(b => b.classList.toggle("cur", +b.dataset.i === i)); (menu.querySelector(`[data-i="${i}"]`) || menu.querySelector("button")).focus(); } else help.querySelector(".gx-help-in").focus(); }
  else dlg.focus();
}
const closeOverlays = () => { if (menu.hidden && help.hidden) return false; overlay(menu, false); overlay(help, false); return true; };
chapBtn.addEventListener("click", e => { e.stopPropagation(); overlay(help, false); overlay(menu, menu.hidden); });
menu.querySelector(".gx-x").addEventListener("click", e => { e.stopPropagation(); overlay(menu, false); });
menu.addEventListener("click", e => { e.stopPropagation(); const b = e.target.closest("[data-i]"); if (b) { seekTo(T[ORDER[+b.dataset.i]] + .02); overlay(menu, false); } else if (e.target === menu) overlay(menu, false); });
menu.querySelector(".gx-copy").addEventListener("click", async e => {
  e.stopPropagation(); const b = e.currentTarget, u = new URL(location.href); u.search = ""; u.hash = "genesis=" + ORDER[sceneAt(seekT ?? t)];
  try { await navigator.clipboard.writeText(u.href); b.textContent = L3("Copied", "Kopyalandı", "Kopiert"); } catch (err) { b.textContent = u.href; }
  setTimeout(() => { b.textContent = L3("Copy link to this scene", "Bu sahnenin bağlantısını kopyala", "Link zu dieser Szene kopieren"); }, 1800);
});
help.querySelector(".gx-help-in").tabIndex = -1;
help.querySelector("dl").innerHTML = [["space", L3("pause / play", "duraklat / oynat", "Pause / Wiedergabe")], ["← →", L3("previous / next scene", "önceki / sonraki sahne", "vorige / nächste Szene")], ["c", L3("chapters", "bölümler", "Kapitel")],
  ["t", L3("theme: light · dark · Doomsday", "tema: açık · koyu · Doomsday", "Farbschema: hell · dunkel · Doomsday")], ["m", L3("sound", "ses", "Ton")], ["?", L3("this list", "bu liste", "diese Liste")], ["esc", L3("close a panel, or skip the film", "paneli kapat ya da filmi geç", "Panel schließen oder Film überspringen")]]
  .map(([k, v]) => `<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join("");
help.addEventListener("click", e => { e.stopPropagation(); if (e.target === help) overlay(help, false); });
dlg.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  /* Esc on a panel closes the panel here, so the dialog's cancel (which ends the film) never fires for it */
  if (e.key === "Escape" && closeOverlays()) { e.preventDefault(); e.stopPropagation(); }
  else if (e.key === "?") { e.preventDefault(); e.stopPropagation(); overlay(menu, false); overlay(help, help.hidden); }
  else if (e.key === "c" || e.key === "C") { e.preventDefault(); e.stopPropagation(); overlay(help, false); overlay(menu, menu.hidden); }
}, true);
/* explore: one parameter per scene, the plate and the tiles follow it; touching it pauses the film */
const EXPL = {
  kde: { name: L3("bandwidth h", "bant genişliği h", "Bandbreite h"), key: "h", lo: .02, hi: .4, log: true, fmt: v => v.toFixed(3) + (RC ? ` · ${Math.round(kmOf(v) * 1000)} m` : ""), hint: L3("narrow: needles · wide: the centres vanish", "dar: iğneler · geniş: merkezler kaybolur", "schmal: Nadeln · breit: die Zentren verschwinden"), cur: t => kdeH(t) },
  huff: { name: L3("distance decay β", "uzaklık sönümü β", "Distanzabfall β"), key: "beta", lo: .5, hi: 4, fmt: v => v.toFixed(2), hint: L3("low: shared catchments · high: hard terraces", "düşük: paylaşılan alanlar · yüksek: keskin teraslar", "niedrig: geteilte Gebiete · hoch: harte Terrassen"), cur: t => huffB(t) },
  cls: { name: L3("change threshold δ", "değişim eşiği δ", "Änderungsschwelle δ"), key: "delta", lo: .02, hi: .3, fmt: v => v.toFixed(2), hint: L3("|Δu| ≤ δ counts as stable", "|Δu| ≤ δ durağan sayılır", "|Δu| ≤ δ gilt als stabil"), cur: () => CL ? CL.delta : .1 }
};
let expId = null;
const toS = (E, v) => E.log ? Math.log(v / E.lo) / Math.log(E.hi / E.lo) : (v - E.lo) / (E.hi - E.lo), fromS = (E, q) => E.log ? E.lo * Math.pow(E.hi / E.lo, q) : E.lo + q * (E.hi - E.lo);
function expFrame(t) {
  const id = ORDER[sceneAt(t)], E = EXPL[id], on = !!E && !exiting && t < T.fly && (id !== "cls" || !!CL);
  if (id !== expId) { XP.h = XP.beta = null; if (expId === "cls" && XP.delta !== null) { XP.delta = null; classesFor(.1); } XP.delta = null; expId = id; if (E) { exp.querySelector(".gx-exp-n").textContent = E.name; exp.querySelector(".gx-exp-h").textContent = E.hint; } }
  exp.hidden = !on; if (!on) return;
  const v = E.cur(t); exp.querySelector(".gx-exp-v").textContent = E.fmt(v);
  if (document.activeElement !== expIn) expIn.value = String(Math.round(clamp(toS(E, v)) * 1000));
}
expIn.addEventListener("input", () => {
  const E = EXPL[expId]; if (!E) return; const v = fromS(E, +expIn.value / 1000);
  XP[E.key] = v; if (E.key === "delta") classesFor(v);
  if (mode === "auto" && !paused) { paused = true; markPlay(); }
  if (mode === "scroll") setMode("auto"), paused = true, markPlay();
});
["pointerdown", "wheel", "keydown", "click"].forEach(k => exp.addEventListener(k, e => e.stopPropagation(), { passive: true }));
/* a hidden tab pauses the film (and the sound); it resumes when the tab comes back */
let hidPaused = false;
document.addEventListener("visibilitychange", () => {
  if (closed) return;
  if (document.hidden) { if (mode === "auto" && !paused && !exiting) { paused = true; hidPaused = true; markPlay(); } if (AUD.ctx && AUD.on) AUD.ctx.suspend(); }
  else { if (hidPaused) { paused = false; hidPaused = false; markPlay(); } last = performance.now(); if (AUD.ctx && AUD.on) AUD.ctx.resume(); }
});
/* deep links: #genesis=<scene> */
setDeep(id => { if (id && ORDER.includes(id)) { fastSeek = true; seekTo(T[id] + .02); } });

/* ---------------- interaction: drag to turn the camera, hover to move the probe ---------------- */
let drag = null, dragRel = -1e9, UP = null;
function inv4(m) {
  const a = m, o = new Array(16);
  const b00 = a[0]*a[5]-a[1]*a[4], b01 = a[0]*a[6]-a[2]*a[4], b02 = a[0]*a[7]-a[3]*a[4], b03 = a[1]*a[6]-a[2]*a[5], b04 = a[1]*a[7]-a[3]*a[5], b05 = a[2]*a[7]-a[3]*a[6];
  const b06 = a[8]*a[13]-a[9]*a[12], b07 = a[8]*a[14]-a[10]*a[12], b08 = a[8]*a[15]-a[11]*a[12], b09 = a[9]*a[14]-a[10]*a[13], b10 = a[9]*a[15]-a[11]*a[13], b11 = a[10]*a[15]-a[11]*a[14];
  const d = 1 / (b00*b11 - b01*b10 + b02*b09 + b03*b08 - b04*b07 + b05*b06);
  o[0] = (a[5]*b11-a[6]*b10+a[7]*b09)*d; o[1] = (a[2]*b10-a[1]*b11-a[3]*b09)*d; o[2] = (a[13]*b05-a[14]*b04+a[15]*b03)*d; o[3] = (a[10]*b04-a[9]*b05-a[11]*b03)*d;
  o[4] = (a[6]*b08-a[4]*b11-a[7]*b07)*d; o[5] = (a[0]*b11-a[2]*b08+a[3]*b07)*d; o[6] = (a[14]*b02-a[12]*b05-a[15]*b01)*d; o[7] = (a[8]*b05-a[10]*b02+a[11]*b01)*d;
  o[8] = (a[4]*b10-a[5]*b08+a[7]*b06)*d; o[9] = (a[1]*b08-a[0]*b10-a[3]*b06)*d; o[10] = (a[12]*b04-a[13]*b02+a[15]*b00)*d; o[11] = (a[9]*b02-a[8]*b04-a[11]*b00)*d;
  o[12] = (a[5]*b07-a[4]*b09-a[6]*b06)*d; o[13] = (a[0]*b09-a[1]*b07+a[2]*b06)*d; o[14] = (a[13]*b01-a[12]*b03-a[14]*b00)*d; o[15] = (a[8]*b03-a[9]*b01+a[10]*b00)*d;
  return o;
}
/* the ground point under the pointer (plane y = 0.08) */
function groundAt(sx, sy) {
  if (!MVP) return null;
  const I = inv4(MVP), x = sx / VW * 2 - 1, y = 1 - sy / VH * 2;
  const un = z => { const v = [I[0]*x + I[4]*y + I[8]*z + I[12], I[1]*x + I[5]*y + I[9]*z + I[13], I[2]*x + I[6]*y + I[10]*z + I[14], I[3]*x + I[7]*y + I[11]*z + I[15]]; return [v[0] / v[3], v[1] / v[3], v[2] / v[3]]; };
  const a = un(-1), b = un(1), dy = b[1] - a[1]; if (Math.abs(dy) < 1e-6) return null;
  const k = (.08 - a[1]) / dy; if (k < 0) return null;
  const px = a[0] + (b[0] - a[0]) * k, pz = a[2] + (b[2] - a[2]) * k;
  return Math.abs(px) < 1.7 && Math.abs(pz) < 1.05 ? [px, pz] : null;
}
const probeOn = () => UP && UP.w && performance.now() - UP.at < 2600;
const onCtl = e => e.target && e.target.closest && e.target.closest(".gx-ctl, .gx-bl, .gx-exp, .gx-menu, .gx-help, .gx-end");
dlg.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button || onCtl(e)) return; drag = { x: e.clientX, y: e.clientY, az: camAz, el: camEl }; dlg.classList.add("gx-grab"); });
dlg.addEventListener("pointermove", e => {
  if (drag) { camAz = drag.az - (e.clientX - drag.x) * .006; camEl = clamp(drag.el + (e.clientY - drag.y) * .12, -28, 28); dragRel = performance.now(); return; }
  if (e.pointerType === "mouse" && !onCtl(e)) UP = { sx: e.clientX, sy: e.clientY, at: performance.now(), w: groundAt(e.clientX, e.clientY) };
});
addEventListener("pointerup", () => { if (drag) { drag = null; dragRel = performance.now(); dlg.classList.remove("gx-grab"); } });

function flows(dt) {
  if (W.F > .01) flowStep((x, y) => { const A = phaseA(t); return [(A[0] * x + A[1] * y) * .5, (A[2] * x + A[3] * y) * .5]; }, dt);
  else if (W.L > .01 && t >= T.huff && t < T.cpt) { const C = centres(t), b = huffB(t); flowStep((x, y) => { const j = huffAt(C, b, x, y)[1], dx = C[j][0] - x, dy = C[j][1] - y, d = Math.hypot(dx, dy); return d < .05 ? [0, 0] : [dx / d * .32, dy / d * .32]; }, dt); }
  else if (W.L > .01 && t >= T.div && t < T.lisa + .6) flowStep((x, y) => { const v = velDv(t, x, y); return [v[0] * .06, v[1] * .06]; }, dt);
}
function advance(h) {
  t += h;
  if (exiting) return;
  simulate(h); landStep(t, h); flows(h); snapMaybe();
}
function frame(now) {
  if (closed) return;
  if (window.__gxFreeze) return;   /* QA: stop the loop so a screenshot sees a still page */
  const wall = Math.min(.25, (now - last) / 1000); last = now;
  perfFrame(wall);
  /* one long frame must not make the film jump, but a machine that is slow all the time keeps the film's own pace */
  const real = Math.min(ftE > 60 ? .25 : .05, wall);
  let adv = 0;
  if (exiting) adv = real;
  else if (seekT !== null) {
    if (seekT < t - 1e-3) rewind(seekT);
    adv = Math.min(seekT - t, Math.max(real, 1 / 60) * (fastSeek ? 30 : 9));
    if (seekT - t - adv < 1e-3) { adv = Math.max(0, seekT - t); seekT = null; fastSeek = false; }
  } else if (mode === "auto" && !paused) adv = real;
  const n = Math.max(1, Math.ceil(adv / (1 / 50)));
  for (let i = 0; i < n; i++) advance(adv / n);
  /* a turned camera drifts back to the choreography once the hand lets go */
  if (!drag && !pinch && performance.now() - dragRel > 1800) { camAz *= .965; camEl *= .965; camZoom = 1 + (camZoom - 1) * .965; }
  /* review mode (?gxat=): advance the models without drawing until just before the requested second */
  if (!isNaN(AT) && t < AT - .6) { W = weights(t); camera(t); raf = requestAnimationFrame(frame); return; }
  render(t);
  g.clearRect(0, 0, VW, VH); gt.clearRect(0, 0, VW, VH);
  if (!exiting) {
    drawHorizon(t); drawPaths(t); drawRT(t); drawJac(t); drawFlow(t, phaseY, W.F); drawHes(t); drawKde(t); drawFlow(t, landY, W.L * Math.max(.55 * up(t, T.huff + .8, .6) * down(t, T.cpt, .5), up(t, T.div, .6) * down(t, T.lisa, .6))); drawHuff(t); drawCities(t); drawAcc(t); drawCpt(t); drawProbe(t); drawMeasure(t); drawPlate(t);
    if (t >= T.c0) drawSignature(t);
    if (t >= T.fly) once("fly", flyEquation);
    hudFrame(t); expFrame(t); sparkFrame(t); audFrame(t, real);
    if (t >= T.flip0) startFlip(t, 1);
    if (flipFrame(t) >= 1 && t >= T.end) return finish();
  } else {
    startFlip(t, 1.9); audFrame(t, real);
    spark.style.opacity = "0"; hud.classList.add("gx-off"); $(".gx-ctl").classList.add("gx-off"); exp.hidden = true; menu.hidden = true; help.hidden = true;
    if (flipFrame(t) >= 1) return finish();
  }
  raf = requestAnimationFrame(frame);
}
function skip() { if (exiting || closed) return; exiting = t; }
function finish() {
  if (closed) return; closed = true;
  cancelAnimationFrame(raf);
  if (AUD.ctx) { const C = AUD.ctx; AUD.master.gain.setTargetAtTime(0, C.currentTime, .25); setTimeout(() => C.close(), 1200); }
  try { sessionStorage.setItem("genesis-seen", "1"); } catch (e) {}
  dlg.close(); dlg.remove();
  html.classList.remove("genesis-on");
  const lose = gl.getExtension("WEBGL_lose_context"); if (lose) lose.loseContext();
  if (WK) { WK.terminate(); WK = null; }
  setDeep(null);   /* a later #genesis=<scene> replays the film from the page */
  if (PROTO) {
    const b = document.createElement("button"); b.className = "genesis-replay"; b.type = "button"; b.textContent = "↺ " + L3("Replay intro · prototype", "Girişi tekrar oynat · prototip", "Intro wiederholen · Prototyp");
    b.addEventListener("click", () => location.reload()); document.body.appendChild(b);
  }
}

const start = () => {
  if (!isNaN(AT)) {
    dlg.classList.add("gx-still");   /* review mode: no CSS fades, the frozen frame shows the final state */
    const dt = 1 / 60;
    /* once there, the film stays live but paused at that second: panels, sliders and the camera can be inspected */
    const run = () => { if (t < AT && !closed) { frame(last + dt * 1000); cancelAnimationFrame(raf); last += dt * 1000; setTimeout(run, 0); }
      else { paused = true; markPlay(); last = performance.now(); raf = requestAnimationFrame(frame); window.__gxReady = true; } };
    last = performance.now(); run(); return;
  }
  last = performance.now(); raf = requestAnimationFrame(frame);
  if (DEEP) onDeep(DEEP);
};
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
