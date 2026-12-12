import { chapters, expressions, terms, t, play, pause, close } from "./chapters.mjs";
import { engraving, ease } from "./engraving.mjs";

const hero = document.querySelector(".hero");
const $ = selector => hero.querySelector(selector);
const sheet = engraving($(".engraving"));
const transport = $(".field-controls");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const fromURL = () => Math.max(0, chapters.findIndex(c => c.id === new URL(location.href).searchParams.get("scene")));
const chooser = t("Chapters", "Bölümler", "Kapitel");
const explain = t("What changes?", "Ne değişir?", "Was ändert sich?");
const nextName = t("Next chapter", "Sonraki bölüm", "Nächstes Kapitel");
transport.innerHTML = `<button aria-haspopup="dialog"></button><button aria-label="${nextName}">→</button><button></button>`;
const [pick, next, toggle] = transport.children;
const details = document.createElement("button");
details.textContent = explain;
details.setAttribute("aria-haspopup", "dialog");
$(".folio-links a").replaceWith(details);
const formulas = chapters.map((c, i) => expressions(i));
const notation = $(".score");
notation.innerHTML = `<div class="formula"></div><div class="formula"></div><div class="support"></div><small></small>`;
const [lead, arriving, support, note] = notation.children;
const stillAge = i => chapters[i].field ? 14 : 10;
let current = fromURL(), target = current, pending = null, age = reduced.matches ? stillAge(current) : 0;
let clock = 0, transition = 0, duration = 6, paused = false, onscreen = true, disposed = false;
let previous = null, raf = 0, gpu, slow = 0, fast = 0, low = false, scroll = 0;
const still = () => paused || reduced.matches;
const running = () => !disposed && !still() && onscreen && !document.hidden && !document.querySelector("dialog[open]");
const term = () => age < 2 ? -1 : age < 5 ? 0 : age < 8 ? 3 : age < 13 ? 2 : 1;
const leadMath = (i, phase = 0) => i === 1 ? `<span class="psi">${chapters[i].math.slice(0, 4).join("")}</span>` :
  formulas[i][chapters[i].field ? phase * 3 : i === 5 ? 4 : 0];
const pairs = [
  [[2, 3], [4, 5], [6, 7]], [[8, 4], [6, 7], [2, 5]],
  [[2, 3], [4, 5], [6, 7]], [[2, 3], [4, 5], [6, 7]],
  [[1, 2], [3, 4], [5, 6]], [[3, 2], [5, 6], [1, 7]]
];

function typeset(node, key, content) {
  if (node.dataset.key === key) return;
  node.dataset.key = key;
  node.innerHTML = content;
}
function score(blend, path) {
  const i = blend < 0.5 ? current : target;
  const c = chapters[i];
  if (pick.dataset.id !== c.id) {
    pick.dataset.id = c.id;
    pick.textContent = `${String(i + 1).padStart(2,"0")} / ${chapters.length}  ${c.name} ⌄`;
    pick.setAttribute("aria-label", `${chooser}: ${pick.textContent}`);
    $(".folio h2").textContent = c.title;
    note.textContent = c.note;
  }
  const phase = Math.min(2, Math.floor(age / 6));
  const passage = age - phase * 6;
  const study = chapters[current].field;
  typeset(lead, `${current}-${study ? phase : 0}`, leadMath(current,phase));
  if (!current) [...lead.children].forEach((el, k) => el.classList.toggle("active-term", k === term() + 1 && term() >= 0));
  if (current === 1) {
    const [, sum, left, right] = lead.firstChild.children;
    const shift = ease(5, 7, age);
    sum.style.opacity = 1 - ease(0, 0.5, shift);
    left.style.opacity = right.style.opacity = ease(0.5, 1, shift);
  }
  const u = transition / duration;
  const out = ease(0.27, 0.65, u), incoming = ease(0.35, 0.73, u);
  const fadeIn = study && phase ? ease(0,.5,passage) : 1;
  const fadeOut = study && phase < 2 ? 1 - ease(5.5,6,passage) : 1;
  lead.style.opacity = (1 - out) * fadeIn * fadeOut;
  // Follow the broad fold rather than every rapid turn of a trajectory.
  const drift = (offset, lift, scale) => {
    const phase = clock * 0.52 + offset;
    const position = 0.5 + 0.24 * Math.sin(phase);
    let y = 0, z = 0;
    for (let j = -8; j <= 8; j++) {
      const p = path(position + j / 40, 0);
      y += p[1] / 17;
      z += p[2] / 17;
    }
    const dx = current === 1 && !blend && !offset ? 0 : (position - 0.5) * (offset ? 7 : 5);
    const dy = (y - 16) * 0.28 + 5 * Math.sin(phase) + lift;
    if (reduced.matches) return "none";
    return `perspective(580px) translate3d(${dx}%,${dy}px,${z * 0.84}px) rotateX(${z * 0.42}deg) rotateZ(${Math.sin(phase) * 1.2}deg) scale(${scale})`;
  };
  lead.style.transform = drift(0, -32 * ease(0.02, 0.35, u), 1 - 0.2 * ease(0.02, 0.35, u));
  if (target !== current) typeset(arriving, chapters[target].id, leadMath(target));
  arriving.style.opacity = incoming;
  const settle = ease(0.65, 0.98, u);
  arriving.style.transform = drift(0, 32 * (1 - settle), 0.8 + settle * 0.2);
  arriving.setAttribute("aria-hidden", "true");
  const indices = study ? [3*phase + 1,3*phase + 2] : pairs[current][phase];
  typeset(support, `${current}-${phase}`, indices.map(index => formulas[current][index]).join(""));
  [...support.children].forEach((el, k) => {
    const a = age - phase * 6;
    const opacity = ease(0.1 + k * 0.3, 1 + k * 0.3, a) * (1 - ease(5 - k * 0.3, 6 - k * 0.3, a));
    el.style.opacity = opacity * (1 - ease(0, 0.12, u));
    el.style.transform = drift(1.4 + k * 2, (1 - opacity) * 9, 1);
  });
}
function fallback(error) {
  console.warn("Local engraving retained", error);
  gpu?.dispose();
  gpu = null;
}
function paint() {
  const blend = ease(0, duration, transition);
  const path = sheet.paint(current, target, age, blend, scroll, low, clock, !gpu);
  score(blend, path);
  $(".portrait-frame").style.setProperty("--thread", `${Math.sin(clock * 0.6) * 5}px`);
  try { gpu?.render(clock, path, still()); }
  catch (error) {
    fallback(error);
    sheet.paint(current, target, age, blend, scroll, low, clock);
  }
}
function choose(index, push = true) {
  if (push) {
    const url = new URL(location.href);
    url.searchParams.set("scene", chapters[index].id);
    if (url.href !== location.href) history.pushState(null, "", url);
  }
  if (still()) {
    current = target = index;
    transition = 0;
    pending = null;
    age = stillAge(index);
    paint();
  } else if (target !== current) {
    pending = index === target ? null : index;
    transition *= 0.65 / duration;
    duration = 0.65;
  } else if (index !== current) {
    target = index;
    duration = 2.4;
  }
}
function tick(now) {
  raf = 0;
  if (!running()) return;
  const frame = previous === null ? 0 : now - previous;
  previous = now;
  const dt = Math.min(frame / 1000, 0.5);
  slow = frame > 30 ? slow + 1 : Math.max(0, slow - 1);
  fast = frame < 19 ? fast + 1 : 0;
  if ((!low && slow >= 12) || (low && fast >= 300)) {
    low = !low;
    slow = fast = 0;
    layout();
  }
  clock += dt;
  if (target === current) {
    age += dt;
    if (age >= 18) {
      transition = age - 18;
      age = 18;
      target = (current + 1) % chapters.length;
      duration = 6;
    }
  } else {
    transition += dt;
    if (transition >= duration) {
      current = target;
      age = transition - duration;
      transition = 0;
      if (pending !== null) choose(pending, false);
      pending = null;
    }
  }
  paint();
  raf = requestAnimationFrame(tick);
}
function sync() {
  const run = running();
  hero.classList.toggle("field-paused", !run);
  toggle.hidden = reduced.matches;
  toggle.textContent = paused ? "▶" : "Ⅱ";
  toggle.setAttribute("aria-label", paused ? play : pause);
  if (!run) {
    cancelAnimationFrame(raf);
    raf = 0;
    previous = null;
  } else if (!raf) raf = requestAnimationFrame(tick);
}
function layout() {
  sheet.resize();
  try { gpu?.applyTheme(); gpu?.layout(low); } catch (error) { fallback(error); }
  paint();
}
function dialog(title, html) {
  const box = document.createElement("dialog");
  box.className = "notebook";
  box.setAttribute("aria-label", title);
  box.innerHTML = `<form method="dialog"><button>${close} ×</button></form><h2>${title}</h2>${html}`;
  document.body.append(box);
  box.onclose = () => box.remove();
  box.showModal();
  return box;
}
pick.onclick = () => {
  const box = dialog(chooser, `<div class="chapter-list">${chapters.map(c => `<a href="?scene=${c.id}" class="chapter"><canvas width="108" height="72" aria-hidden="true"></canvas>${c.name}</a>`).join("")}</div>`);
  box.querySelectorAll(".chapter").forEach((button, i) => {
    const preview = engraving(button.firstChild);
    preview.resize();
    preview.paint(i, i, stillAge(i), 0, 0, true);
    button.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      box.close();
      choose(i);
    };
    if (chapters[i].id === pick.dataset.id) button.setAttribute("aria-current", "true");
  });
};
next.onclick = () => choose(((pending ?? target) + 1) % chapters.length);
toggle.onclick = () => { paused = !paused; sync(); };
details.onclick = () => {
  const i = chapters.findIndex(c => c.id === pick.dataset.id);
  const c = chapters[i];
  const intro = [
    terms.map((s, k) => `<p><strong>${["D","r","β","λ"][k]}</strong> · ${s}</p>`).join("") +
      `<p>${t("The blocks sample the reference model. The route is illustrative. Graph and scaling examples below use separate notation.",
        "Adalar referans modelinden örneklenir. Rota temsilidir. Aşağıdaki ağ ve ölçek örneklerinde simgeler farklı anlam taşır.",
        "Die Blöcke zeigen Stichproben des Referenzmodells. Der Weg ist schematisch. Graph- und Skalenbeispiele verwenden eigene Notation.")}</p>`,
    t("Relative phase shifts the dark fringes.", "Bağıl faz karanlık saçakları kaydırır.", "Die relative Phase verschiebt die dunklen Streifen."),
    t("β weights energies in Z; the arrows illustrate domains only.", "β, Z’de enerjilerin ağırlığını belirler. Oklar bölgeleri temsil eder.", "β gewichtet Energien in Z; die Pfeile zeigen nur Domänen."),
    t("Exterior static observers; redshift to infinity.", "Dış bölgede sabit gözlemciler; sonsuza kırmızıya kayma.", "Statische Beobachter außen; Rotverschiebung ins Unendliche."),
    t("Only initial x differs. Both traces use midpoint steps of 0.01.", "Yalnız ilk x farklı. İki izde de orta nokta adımı 0,01.", "Nur der Anfangswert x variiert. Beide nutzen Mittelpunktschritte von 0,01."),
    t("Vorticity measures local rotation. The knot is prescribed.", "Vortisite yerel dönüşü ölçer. Düğüm önceden tanımlıdır.", "Wirbelstärke misst lokale Rotation. Der Knoten ist vorgegeben.")
  ];
  dialog(c.name, `<p>${c.note}</p>${c.explanation ? `<p>${c.explanation}</p>` : intro[i]}${formulas[i].map(m => `<div class="formula">${m}</div>`).join("")}
    <a href="${c.href}">${c.field ? t("Source", "Kaynak", "Quelle") : t("Methods", "Yöntemler", "Methoden")} ↗</a>`);
};
const resize = new ResizeObserver(layout);
resize.observe(hero);
resize.observe($(".engraving"));
const intersection = new IntersectionObserver(([entry]) => { onscreen = entry.isIntersecting; sync(); });
intersection.observe(hero);
const theme = new MutationObserver(layout);
theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
const dialogs = new MutationObserver(sync);
dialogs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["open"] });
const events = new AbortController();
function listen(node, type, fn) { node.addEventListener(type, fn, { signal: events.signal, passive: true }); }
listen(window, "scroll", () => {
  if (running()) scroll = ease(0, hero.clientHeight * 0.65, -hero.getBoundingClientRect().top);
});
listen(window, "popstate", () => choose(fromURL(), false));
listen(document, "visibilitychange", sync);
listen(reduced, "change", () => { if (reduced.matches) choose(target, false); sync(); });
listen(window, "pageshow", sync);
listen(window, "pagehide", e => {
  cancelAnimationFrame(raf);
  raf = 0;
  previous = null;
  if (e.persisted) return;
  disposed = true;
  events.abort();
  [resize, intersection, theme, dialogs].forEach(o => o.disconnect());
  gpu?.dispose();
});
layout();
sync();
if (!$(".hero-field.is-fallback") && !(navigator.deviceMemory < 4) && window.WebGL2RenderingContext) {
  import("./hero-three.js").then(module => {
    if (disposed) return;
    gpu = module.mountHeroThree(hero);
    paint();
    if (gpu) listen($(".hero-three"), "webglcontextlost", event => {
      fallback(event);
      paint();
    });
  }).catch(fallback);
}
