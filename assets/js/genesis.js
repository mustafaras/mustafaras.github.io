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
const PROTO = false;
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
  try { const u = new URL(location.href); u.searchParams.delete("genesis"); u.searchParams.delete("trailer"); if (deepOf(u.hash) !== null) u.hash = ""; history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {}
}

/* the film itself is a second file, fetched only now that it will play */
window.__genesis = { DEEP, force: force && !PROTO, trailer: /[?&]trailer\b/.test(location.search), setDeep: f => { onDeep = f; }, replay: scene => replay(document.querySelector(".genesis-magic"), scene) };
{ const me = document.currentScript, sc = document.createElement("script");
  sc.src = me && me.src ? me.src.replace(/genesis\.js(\?|$)/, "genesis-film.js$1") : "assets/js/genesis-film.js";
  sc.onerror = done; document.head.appendChild(sc); }
})();
