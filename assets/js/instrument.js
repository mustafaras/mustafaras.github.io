/* ==========================================================================
   Instrument layer (packages A/B/C/D).
   Everything printed here is a value the page actually has: counts of
   rendered nodes, the document's own lastModified stamp, a computed ORCID
   check digit, a checksum of visible text, the real scroll ratio.
   Decorative shapes are generative and labelled as such.
   ========================================================================== */
(function () {
  "use strict";

  var M = window.MRS;
  if (!M) return;

  var LANG = M.lang || "en";
  var LOCALE = LANG === "de" ? "de-DE" : LANG === "tr" ? "tr-TR" : "en-GB";
  var IN = (window.INSTRUMENT && (window.INSTRUMENT[LANG] || window.INSTRUMENT.en)) || {};
  var UNITS = IN.units || {};
  var REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)");

  function t(key, fallback) {
    var v = IN[key];
    return typeof v === "string" ? v : (fallback || "");
  }
  function num(n) {
    try { return new Intl.NumberFormat(LOCALE).format(n); } catch (e) { return String(n); }
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function mk(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* FNV-1a, 32 bit — real hash of the string it is given. */
  function fnv(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ("0000000" + (h >>> 0).toString(16)).slice(-8);
  }

  var STAMP = (function () {
    var d = new Date(document.lastModified);
    if (isNaN(d.getTime())) d = new Date();
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  })();

  /* ---------- H-1 / H-2 / H-3: hero instrument + live readout ---------- */
  function heroInstrument() {
    var hero = qs(".hero");
    if (!hero) return;

    var inst = mk("div", "hero-instrument");
    inst.setAttribute("aria-hidden", "true");
    inst.innerHTML =
      '<span class="hi-corner tl"></span><span class="hi-corner tr"></span>' +
      '<span class="hi-corner bl"></span><span class="hi-corner br"></span>' +
      '<span class="hi-ticks"></span><span class="hi-aperture"></span>' +
      '<span class="hi-cross"></span>';
    hero.appendChild(inst);

    var orcid = (window.SITE && window.SITE.orcid) || "";
    var digits = orcid.replace(/[^0-9X]/g, "");
    var check = M.orcidCheck ? M.orcidCheck(digits) : "";

    var readout = mk("div", "hero-readout");
    readout.setAttribute("data-live", "");
    readout.innerHTML =
      '<p class="ro-row ro-head"><span class="ro-dot"></span><span>' + M.esc(t("readout", "Live readout")) + "</span></p>" +
      '<p class="ro-row"><span class="ro-key">' + M.esc(t("clock", "Ankara time")) + '</span><span class="ro-val" data-ro="clock">--:--:--</span></p>' +
      '<p class="ro-row"><span class="ro-key">' + M.esc(t("coords", "Coordinates")) + '</span><span class="ro-val">39.89° N · 32.78° E</span></p>' +
      '<p class="ro-row"><span class="ro-key">' + M.esc(t("orcidCheck", "ORCID check")) + '</span><span class="ro-val">' +
      M.esc(digits.slice(0, 4) + "…" + digits.slice(12)) + " · c=" + M.esc(check) + "</span></p>" +
      '<p class="ro-row"><span class="ro-key">' + M.esc(t("pointer", "Cursor")) + '</span><span class="ro-val" data-ro="ptr">—</span></p>';
    hero.appendChild(readout);

    var clockEl = qs('[data-ro="clock"]', readout);
    var ptrEl = qs('[data-ro="ptr"]', readout);
    var timeFmt;
    try {
      timeFmt = new Intl.DateTimeFormat(LOCALE, {
        timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      });
    } catch (e) { timeFmt = null; }
    function tick() {
      if (clockEl && timeFmt) clockEl.textContent = timeFmt.format(new Date());
    }
    tick();
    window.setInterval(tick, 1000);

    /* H-3: crosshair + cursor readout, fine pointers only */
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) {
      var row = ptrEl && ptrEl.closest(".ro-row");
      if (row) row.style.display = "none";
      return;
    }
    var frame = 0, lastX = 0, lastY = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      lastX = clamp((e.clientX - r.left) / r.width, 0, 1);
      lastY = clamp((e.clientY - r.top) / r.height, 0, 1);
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = 0;
        hero.classList.add("is-tracking");
        hero.style.setProperty("--cx", (lastX * 100).toFixed(2) + "%");
        hero.style.setProperty("--cy", (lastY * 100).toFixed(2) + "%");
        if (ptrEl && !REDUCE.matches) ptrEl.textContent = lastX.toFixed(2) + " / " + lastY.toFixed(2);
        else if (ptrEl) ptrEl.textContent = lastX.toFixed(2) + " / " + lastY.toFixed(2);
      });
    });
    hero.addEventListener("pointerleave", function () {
      hero.classList.remove("is-tracking");
      if (ptrEl) ptrEl.textContent = "—";
    });
  }

  /* ---------- B-2: static topographic contours (generative, aria-hidden) ---------- */
  function topo() {
    var hero = qs(".hero");
    if (!hero) return;
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "topo");
    svg.setAttribute("viewBox", "0 0 320 200");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    for (var r = 0; r < 7; r++) {
      var rad = 18 + r * 13;
      var pts = [];
      for (var a = 0; a <= 360; a += 12) {
        var th = (a * Math.PI) / 180;
        var wob = Math.sin(th * (2 + (r % 3)) + r * 0.7) * 6 + Math.cos(th * (3 + (r % 2)) - r) * 4;
        var rr = rad + wob;
        pts.push((160 + Math.cos(th) * rr * 1.45).toFixed(1) + "," + (100 + Math.sin(th) * rr * 0.92).toFixed(1));
      }
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", "M" + pts.join("L") + "Z");
      svg.appendChild(p);
    }
    hero.appendChild(svg);
  }

  /* ---------- B-4: WebGL curl-noise field (no library, guards + fallback) ---------- */
  function heroField() {
    var hero = qs(".hero");
    if (!hero) return;
    var canvas = mk("canvas", "hero-field");
    canvas.setAttribute("aria-hidden", "true");
    hero.appendChild(canvas);
    function fallback() { canvas.classList.add("is-fallback"); }

    if (REDUCE.matches) return fallback();
    if (navigator.deviceMemory && navigator.deviceMemory < 4) return fallback();

    var gl = null;
    try { gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" }); } catch (e) { gl = null; }
    if (!gl) return fallback();

    var VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var FS =
      "precision mediump float;uniform vec2 u_res;uniform float u_t;" +
      "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}" +
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);" +
      "return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}" +
      "void main(){vec2 uv=(gl_FragCoord.xy-0.5*u_res)/u_res.y;float t=u_t*0.05;vec2 p=uv*2.3;" +
      "float a=n(p+vec2(t,-t)),b=n(p*2.1+vec2(-t*1.6,t*1.2));" +
      "float w=n(p*1.4+vec2(a-t,b+t))*2.0-1.0;float d=abs(fract(w*1.8)-0.5);" +
      "float line=smoothstep(0.022,0.0,d);" +
      "vec3 c=mix(vec3(0.80,0.48,0.29),vec3(0.34,0.63,0.73),n(p*0.6+vec2(t*0.5)));" +
      "float v=line*0.55+0.05*n(p*3.0);gl_FragColor=vec4(c*v,v*0.6);}";

    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return fallback();
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fallback();
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(prog, "u_res");
    var uT = gl.getUniformLocation(prog, "u_t");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    function size() {
      var w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      var h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    }

    var raf = 0, start = performance.now(), visible = true, onScreen = true;
    function frame(now) {
      raf = 0;
      if (!visible || !onScreen) return;
      size();
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uT, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = window.requestAnimationFrame(frame);
    }
    function play() { if (!raf && visible && onScreen) raf = window.requestAnimationFrame(frame); }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (rows) {
        onScreen = rows[0].isIntersecting;
        play();
      }, { threshold: 0 }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      visible = document.visibilityState === "visible";
      play();
    });
    window.addEventListener("resize", size, { passive: true });
    REDUCE.addEventListener("change", function () {
      if (REDUCE.matches) { if (raf) window.cancelAnimationFrame(raf); raf = 0; canvas.style.display = "none"; }
    });
    size();
    play();
  }

  /* ---------- H-5 / M-3: scroll-linked grid fade and parameter rail ---------- */
  function scrollFurniture() {
    document.body.classList.add("grid-fading");
    var rail = mk("div", "param-rail");
    rail.setAttribute("aria-hidden", "true");
    rail.style.setProperty("opacity", "1");
    rail.innerHTML =
      "<span><i>t</i> <b>0.00</b></span><span class=\"pr-track\"><span class=\"pr-thumb\"></span></span><span>Δ <b>0.00</b></span>";
    document.body.appendChild(rail);
    var b = qs("b", rail), b2 = qsa("b", rail)[1], thumb = qs(".pr-thumb", rail);

    var frame = 0;
    function update() {
      frame = 0;
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var ratio = clamp((window.scrollY || doc.scrollTop || 0) / max, 0, 1);
      document.body.style.setProperty("--grid-fade", ratio.toFixed(3));
      if (b) b.textContent = ratio.toFixed(2);
      if (b2) b2.textContent = (1 - ratio).toFixed(2);
      if (thumb) {
        thumb.style.height = (12 + ratio * 24).toFixed(1) + "%";
        thumb.style.top = (ratio * 76).toFixed(1) + "%";
      }
    }
    function onScroll() { if (!frame) frame = window.requestAnimationFrame(update); }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    update();
  }

  /* ---------- T-4 / S-3: register lines and parameter stamps ---------- */
  function sectionMeta() {
    var map = {
      focus: { id: "01", unit: UNITS.threads, sel: ".focus-grid > *" },
      work: { id: "02", unit: UNITS.featured, sel: ".project-grid .card" },
      papers: { id: "03", unit: UNITS.papers, sel: ".pub-row" },
      stack: { id: "04", unit: UNITS.groups, sel: ".tool-card" },
      restricted: { id: "05", unit: UNITS.closed, sel: ".restricted-row" },
      contact: { id: "06", unit: UNITS.inboxes, sel: ".contact-actions a, .contact-emails a" }
    };

    // archive page: no ids, count everything rendered in the grid
    var archive = qs("#all-projects");
    if (archive) {
      var head = qs(".page-head .container") || qs(".page-head");
      if (head) {
        var n = qsa(".card", archive).length;
        head.appendChild(registerLine("00", n, UNITS.records));
      }
    }

    qsa("section[id]").forEach(function (sec) {
      var meta = map[sec.id];
      if (!meta) return;
      var host = qs(".section-head", sec) || qs(".container", sec) || sec;
      var n = qsa(meta.sel, sec).length;
      if (!n) return;
      var line = registerLine(meta.id, n, meta.unit);
      if (host.classList.contains("section-head")) host.insertBefore(line, host.firstChild);
      else host.insertBefore(line, host.firstChild);
    });

    // S-3: real dispersion of the year fields, no invented parameters
    function years(list) { return list.map(function (p) { return Number(p.year); }).filter(function (y) { return y > 0; }); }
    function stats(ys) {
      if (!ys.length) return null;
      var mean = ys.reduce(function (a, b) { return a + b; }, 0) / ys.length;
      var sd = Math.sqrt(ys.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0) / ys.length);
      return { n: ys.length, mean: mean, sd: sd, span: Math.max.apply(null, ys) - Math.min.apply(null, ys) };
    }
    var P = window.PROJECTS || [], PUB = window.PUBLICATIONS || [];

    function param(head, s, extra) {
      if (!s || !head) return;
      var p = mk("p", "section-param");
      p.innerHTML =
        '<span class="sp-sigma">σ = ' + s.sd.toFixed(2) + "</span>" +
        '<span class="sp-sep">·</span><span>n = ' + s.n + "</span>" +
        '<span class="sp-sep">·</span><span>Δt = ' + s.span + " " +
        M.esc(t("yearUnit", "yr")) + "</span>" +
        (extra ? '<span class="sp-sep">·</span><span>' + M.esc(extra) + "</span>" : "");
      head.parentNode.insertBefore(p, head.nextSibling);
    }
    var workHead = qs("#work .section-head"), papersHead = qs("#papers .section-head");
    if (workHead) param(workHead, stats(years(P)));
    if (papersHead) param(papersHead, stats(years(PUB)));
  }

  function registerLine(id, n, unit) {
    var p = mk("p", "register");
    p.setAttribute("data-live", "");
    p.innerHTML =
      '<span class="rg-id">#' + M.esc(id) + "</span>" +
      '<span class="rg-sep">·</span><span>' + STAMP + "</span>" +
      '<span class="rg-sep">·</span><span class="rg-sym">n = ' + num(n) + "</span>" +
      (unit ? '<span class="rg-sep">·</span><span>' + M.esc(unit) + "</span>" : "");
    return p;
  }

  /* ---------- S-1 / S-2: plate scale bar with numeric ticks ---------- */
  function plateScales() {
    qsa(".card-figure").forEach(function (fig) {
      if (qs(".plate-scale", fig)) return;
      var bar = mk("div", "plate-scale");
      bar.setAttribute("aria-hidden", "true");
      bar.innerHTML =
        '<span class="ps-bar"></span><span>0</span><span class="ps-sep">·</span>' +
        "<span>0.5</span><span class=\"ps-sep\">·</span><span>1</span>";
      fig.appendChild(bar);
    });
  }

  /* ---------- C-3: cursor readout on plates (normalised position, no data claim) ---------- */
  function plateCursor() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    qsa(".card-art").forEach(function (art) {
      if (qs(".px-read", art)) return;
      var node = mk("span", "px-read");
      node.setAttribute("aria-hidden", "true");
      node.innerHTML = '<span class="px-dot"></span><span class="px-num">0.00 · 0.00</span>';
      art.appendChild(node);
      var label = qs(".px-num", node);
      art.addEventListener("pointermove", function (e) {
        var r = art.getBoundingClientRect();
        var x = clamp((e.clientX - r.left) / r.width, 0, 1);
        var y = clamp((e.clientY - r.top) / r.height, 0, 1);
        art.style.setProperty("--px", (x * 100).toFixed(1) + "%");
        art.style.setProperty("--py", (y * 100).toFixed(1) + "%");
        art.classList.add("is-probing");
        if (label) label.textContent = x.toFixed(2) + " · " + y.toFixed(2);
      });
      art.addEventListener("pointerleave", function () {
        art.classList.remove("is-probing");
      });
    });
  }

  /* ---------- C-4: static film grain over the plates ---------- */
  function grain() {
    qsa(".card-art").forEach(function (art) {
      if (!qs(".pgrain", art)) art.appendChild(mk("span", "pgrain"));
    });
  }

  /* ---------- M-1: draw the schematic once, when it first becomes visible ---------- */
  function drawOnce() {
    var arts = qsa(".card-art");
    if (!arts.length) return;
    if (REDUCE.matches || !("IntersectionObserver" in window)) {
      arts.forEach(function (a) { a.classList.add("is-drawn"); });
      return;
    }
    var io = new IntersectionObserver(function (rows) {
      rows.forEach(function (row) {
        if (!row.isIntersecting) return;
        row.target.classList.add("is-drawn");
        io.unobserve(row.target);
      });
    }, { threshold: 0.25 });
    arts.forEach(function (a) { io.observe(a); });
  }

  /* ---------- M-2: count the real metrics up ---------- */
  /* The n-counters run once, when the record band first comes into view, from
     the counts the page already computed from its own arrays. */
  function counters() {
    var band = qs("#metrics");
    var nodes = qsa("#metrics .metric-value");
    if (!band || !nodes.length || REDUCE.matches) return;

    var items = [];
    nodes.forEach(function (node) {
      var raw = (node.textContent || "").trim();
      if (!/^\d+$/.test(raw)) return;                 // ranges like 2023–2026 stay as they are
      items.push({ node: node, raw: raw, target: parseInt(raw, 10) });
    });
    if (!items.length) return;

    var fired = false;
    function run() {
      if (fired) return;
      fired = true;
      items.forEach(function (item) {
        var t0 = 0;
        function step(now) {
          if (!t0) t0 = now;
          var k = clamp((now - t0) / 500, 0, 1);
          var eased = 1 - Math.pow(1 - k, 3);
          item.node.textContent = String(Math.round(item.target * eased));
          if (k < 1) window.requestAnimationFrame(step);
          else item.node.textContent = item.raw;
        }
        window.requestAnimationFrame(step);
      });
    }

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      run();
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(band);
  }

  /* ---------- M-4: ticker built from the site's own keywords ---------- */
  function ticker() {
    var track = qs(".marquee-track");
    if (!track) return;
    var words = (window.SITE && window.SITE.keywords && M.pick(window.SITE.keywords)) || [];
    if (!words.length) return;
    var nProjects = qsa("#all-projects .card").length || qsa("#work .card").length || (window.PROJECTS || []).length;
    var label = M.esc(t("ticker", "keywords"));
    var unit = M.esc(t("marks", "marks"));
    var html = words.map(function (w, i) {
      var value = i === 0 ? "n = " + num(nProjects) : (i === 1 ? STAMP : "n = " + num(words.length));
      return '<span class="ticker-item"><span>' + M.esc(w) + "</span>" +
        '<span class="ticker-unit">' + unit + ' <span class="tk-sym">' + value + "</span></span></span>";
    }).join("");
    track.innerHTML = html + html;
    track.setAttribute("data-ticker", label);
  }

  /* ---------- I-1: method / notation ledger ----------
     One full-width row per expression. The id, the tag, the equation and the
     file the string comes from all read on a shared baseline; the whole row is
     the link to that expression on the formula sheet. */
  function notation() {
    var methods = window.METHODS || [];
    var stack = qs("#stack");
    if (!methods.length || !stack) return;
    var host = qs(".container", stack) || stack;
    var box = mk("div", "notation");

    var rows = methods
      .map(function (m, i) {
        /* m.html is prerendered KaTeX, produced at build time by
           tools/build_math.js from the manuscript's own LaTeX. */
        return (
          '<li class="ledger-row" style="--i:' + i + '">' +
          '<a class="ledger-link" href="' + M.esc(M.site("math.html") + "#" + m.id) + '">' +
          '<span class="lr-meta"><span class="lr-id">' + M.esc(m.num || m.id) + "</span>" +
          '<span class="lr-tag">' + M.esc(M.pick(m.tag)) + "</span></span>" +
          '<span class="lr-math"><span class="eq">' + m.html + "</span></span>" +
          '<span class="lr-read"><span class="lr-name">' + M.esc(M.pick(m.name)) + "</span>" +
          '<span class="lr-note">' + M.esc(M.pick(m.note)) + "</span>" +
          '<span class="lr-prov">' + M.esc(m.prov || "") + "</span></span>" +
          "</a></li>"
        );
      })
      .join("");

    box.innerHTML =
      '<canvas class="gs-field" width="96" height="96" aria-hidden="true"></canvas>' +
      '<div class="notation-inner">' +
      '<p class="notation-head"><span>' + M.esc(t("notation", "Method / notation")) +
      "</span><span>·</span><span>n = " + num(methods.length) + "</span>" +
      '<span class="gs-caption">Gray–Scott · <span class="gs-param">F = 0.0367</span> · ' +
      '<span class="gs-param">k = 0.0649</span> · <span class="gs-param">96²</span> · ' +
      '<span class="gs-param">2 steps/frame</span></span>' +
      '<a class="notation-more" href="' + M.esc(M.site("math.html")) + '">' +
      M.esc(t("stripLink", "Full formula sheet →")) + "</a></p>" +
      '<p class="notation-lead">' + M.esc(t("notationLead", "")) + "</p>" +
      '<p class="gs-note">' + M.esc(t("fieldNote", "")) + "</p>" +
      '<ol class="ledger">' + rows + "</ol>" +
      "</div>";
    host.appendChild(box);

    var rowNodes = qsa(".ledger-row", box);
    ledgerReveal(box, rowNodes);
    fitLedger(box);
    field(box);

    /* The first fit runs before the KaTeX faces arrive, so the fallback
       metrics under-estimate the width; fit again once they are loaded. */
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { fitLedger(box); });
    }

    var pending = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(pending);
      pending = window.setTimeout(function () { fitLedger(box); }, 140);
    });
  }

  /* One-shot scan reveal: nothing here re-runs and the observer is dropped as
     soon as the last row has been seen. */
  function ledgerReveal(box, rows) {
    if (!rows.length) return;
    function show() { rows.forEach(function (row) { row.classList.add("is-in"); }); }
    if (REDUCE.matches || !("IntersectionObserver" in window)) {
      show();
      return;
    }
    /* Observe the block, not the rows: a single fast scroll or an anchor jump
       can cross a row between two frames, and a one-shot observer would leave
       it invisible for good. The per-row stagger lives in CSS (--i). */
    var io = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      show();
      io.disconnect();
    }, { threshold: 0.02, rootMargin: "0px 0px -6% 0px" });
    io.observe(qs(".ledger", box) || box);
  }

  /* Steps a row's equation down through --eq-scale until it fits the column,
     so nothing scrolls sideways at phone width. The floor keeps the maths
     legible; a row that still does not fit keeps its own scroll. */
  var EQ_FLOOR = 0.55;

  function fitLedger(box) {
    qsa(".lr-math", box).forEach(function (cell) {
      var eq = qs(".eq", cell);
      if (!eq) return;
      cell.style.setProperty("--eq-scale", "1");
      var available = cell.clientWidth;
      var natural = eq.scrollWidth;
      if (!available || !natural) return;
      var scale = available / natural;
      cell.style.setProperty("--eq-scale", String(Math.max(EQ_FLOOR, Math.min(1, scale))));
      cell.classList.toggle("is-scroll", natural * Math.max(EQ_FLOOR, Math.min(1, scale)) > available + 1);
    });
  }

  /* ---------- Gray–Scott demonstration field ----------
     A live 96×96 reaction–diffusion field behind the ledger. It is decorative
     and labelled as a demonstration: it is not the manuscript's model. */
  function field(box) {
    var canvas = qs(".gs-field", box);
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var N = 96;
    var F = 0.0367;
    var K = 0.0649;
    var DA = 1.0;
    var DB = 0.5;
    var DT = 1.0;
    var A = new Float32Array(N * N);
    var B = new Float32Array(N * N);
    var A2 = new Float32Array(N * N);
    var B2 = new Float32Array(N * N);
    var i;
    for (i = 0; i < N * N; i++) A[i] = 1;

    /* Seed squares of B; the pattern grows from these, wraps toroidally. */
    for (var seed = 0; seed < 14; seed++) {
      var cx = (Math.random() * N) | 0;
      var cy = (Math.random() * N) | 0;
      for (var dy = -2; dy <= 2; dy++) {
        for (var dx = -2; dx <= 2; dx++) {
          B[((cy + dy + N) % N) * N + ((cx + dx + N) % N)] = 1;
        }
      }
    }

    function step() {
      for (var y = 0; y < N; y++) {
        var up = (y === 0 ? N - 1 : y - 1) * N;
        var dn = (y === N - 1 ? 0 : y + 1) * N;
        var row = y * N;
        for (var x = 0; x < N; x++) {
          var l = x === 0 ? N - 1 : x - 1;
          var r = x === N - 1 ? 0 : x + 1;
          var k = row + x;
          var a = A[k];
          var b = B[k];
          var lapA =
            (A[row + l] + A[row + r] + A[up + x] + A[dn + x]) * 0.2 +
            (A[up + l] + A[up + r] + A[dn + l] + A[dn + r]) * 0.05 - a;
          var lapB =
            (B[row + l] + B[row + r] + B[up + x] + B[dn + x]) * 0.2 +
            (B[up + l] + B[up + r] + B[dn + l] + B[dn + r]) * 0.05 - b;
          var reaction = a * b * b;
          A2[k] = a + (DA * lapA - reaction + F * (1 - a)) * DT;
          B2[k] = b + (DB * lapB + reaction - (F + K) * b) * DT;
        }
      }
      var swap = A; A = A2; A2 = swap;
      swap = B; B = B2; B2 = swap;
    }

    var img = ctx.createImageData(N, N);
    var rgb = [255, 107, 53];

    function readAccent() {
      var value = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      var hex = /^#([0-9a-f]{6})$/i.exec(value);
      if (!hex) return;
      var n = parseInt(hex[1], 16);
      rgb[0] = (n >> 16) & 255;
      rgb[1] = (n >> 8) & 255;
      rgb[2] = n & 255;
    }

    function draw() {
      var d = img.data;
      for (var p = 0; p < N * N; p++) {
        var v = B[p];
        var alpha = v < 0.02 ? 0 : v > 0.34 ? 255 : ((v - 0.02) / 0.32) * 255;
        d[p * 4] = rgb[0];
        d[p * 4 + 1] = rgb[1];
        d[p * 4 + 2] = rgb[2];
        d[p * 4 + 3] = alpha | 0;
      }
      ctx.putImageData(img, 0, 0);
    }

    readAccent();
    new MutationObserver(readAccent).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    if (REDUCE.matches) {
      window.setTimeout(function () {
        for (var w = 0; w < 400; w++) step();
        draw();
      }, 0);
      return;
    }

    var MIN = 1000 / 30;
    var raf = 0;
    var last = 0;
    var onScreen = false;

    function frame(ts) {
      raf = window.requestAnimationFrame(frame);
      if (ts - last < MIN) return;
      last = ts;
      step();
      step();
      draw();
    }

    function sync() {
      if (onScreen && !document.hidden) {
        if (!raf) raf = window.requestAnimationFrame(frame);
      } else if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        sync();
      }, { rootMargin: "100px 0px" }).observe(box);
    } else {
      onScreen = true;
    }
    document.addEventListener("visibilitychange", sync);
    sync();
  }

  /* ---------- R-1: redaction bars and stamps on restricted rows ---------- */
  /* ---------- R-1: the closed-record rail ----------
     The stamp and the redaction are injected, but nothing here may depend on
     markup order: every child carries a named grid area, so a future injected
     node cannot shift the others into the wrong cell. */
  function restricted() {
    qsa(".restricted-row").forEach(function (row) {
      if (qs(".restricted-stamp", row)) return;
      var id = qs(".restricted-id", row);
      var meta = qs(".restricted-meta", row) || (id && id.parentNode) || row;
      var stamp = mk("span", "restricted-stamp");
      stamp.textContent = t("stamp", "Restricted");
      meta.insertBefore(stamp, meta.firstChild);
      var body = qs(".restricted-body", row);
      if (body && !qs(".redact-hold", body)) {
        var hold = mk("span", "redact-hold");
        var band = mk("span", "redact-band");
        band.setAttribute("aria-hidden", "true");
        var cap = mk("span", "redact-cap");
        cap.textContent = t("redacted", "redacted");
        hold.appendChild(band);
        hold.appendChild(cap);
        body.appendChild(hold);
      }
    });
  }

  /* ---------- I-3 / D-3: footer signature with a computed checksum ---------- */
  function signature() {
    var main = qs("main");
    var footer = qs(".site-footer .container");
    if (!main || !footer || qs(".footer-signature")) return;
    var clone = main.cloneNode(true);
    qsa("[data-live]", clone).forEach(function (n) { n.remove(); });
    var text = (clone.textContent || "").replace(/\s+/g, " ").trim();
    var sum = fnv(text);
    var p = mk("p", "footer-signature");
    p.setAttribute("data-live", "");
    p.innerHTML =
      "<span>" + M.esc(t("checksum", "Content checksum")) + ' <span class="sig-hex">0x' + sum + "</span></span>" +
      "<span>" + M.esc(t("lastComputed", "Last computed")) + " " + STAMP + "</span>";
    footer.appendChild(p);
  }

  /* ---------- D-1: 404 measurement-error panel ---------- */
  function errorPanel() {
    var page = qs(".error-page");
    if (!page) return;
    var host = page;
    var box = mk("div", "error-instrument");
    box.innerHTML =
      '<p class="error-ref"><span>' + M.esc(t("errCode", "Error code")) + '</span><span class="er-val">ERR 404 · PATH_NOT_MEASURED</span></p>' +
      '<p class="error-ref"><span>' + M.esc(t("errPath", "Requested path")) + '</span><span class="er-val" data-live data-err-path></span></p>' +
      '<p class="error-ref"><span>' + M.esc(t("errRef", "Reference")) + '</span><span class="er-val">0x' + fnv(location.pathname) + "</span></p>";
    host.appendChild(box);
    var path = qs("[data-err-path]", box);
    if (path) path.textContent = location.pathname;
  }

  /* ---------- P5: chapter index scrollspy ----------
     Keeps aria-current on the chapter actually in view: the last section whose
     top has passed under the sticky index. Pure state, no motion, so it runs
     under prefers-reduced-motion too. Only the active link's colour changes,
     and the horizontal scroll stays inside the nav's own list. */
  function chapterIndex() {
    var nav = qs(".chapter-index");
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
    var ul = nav.querySelector("ul");
    var items = links.map(function (a) {
      return { link: a, el: document.getElementById(a.getAttribute("href").slice(1)) };
    }).filter(function (it) { return it.el; });
    if (!items.length) return;
    var head = qs(".site-header");
    var active = null;
    var queued = false;

    function setActive(id) {
      if (id === active) return;
      active = id;
      items.forEach(function (it) {
        var on = it.el.id === id;
        if (on) it.link.setAttribute("aria-current", "true");
        else it.link.removeAttribute("aria-current");
        if (!on || !ul) return;
        var ar = it.link.getBoundingClientRect();
        var ur = ul.getBoundingClientRect();
        if (ar.left < ur.left) ul.scrollLeft += ar.left - ur.left - 16;
        else if (ar.right > ur.right) ul.scrollLeft += ar.right - ur.right + 16;
      });
    }

    function update() {
      queued = false;
      var offset = (head ? head.getBoundingClientRect().height : 0) +
        (nav.getBoundingClientRect().height || 0);
      // an anchor lands at scroll-padding-top + the section's scroll-margin-top,
      // so the line sits below both: whichever chapter is on screen is current
      var pad = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      var line = offset + 12 + pad;
      var id = items[0].el.id;
      for (var i = 0; i < items.length; i++) {
        if (items[i].el.getBoundingClientRect().top <= line) id = items[i].el.id;
      }
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) id = items[items.length - 1].el.id;
      setActive(id);
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
  }

  /* ---------- boot ---------- */
  function start() {
    try { heroInstrument(); } catch (e) {}
    try { topo(); } catch (e) {}
    try { heroField(); } catch (e) {}
    try { scrollFurniture(); } catch (e) {}
    try { sectionMeta(); } catch (e) {}
    try { plateScales(); } catch (e) {}
    try { grain(); } catch (e) {}
    try { plateCursor(); } catch (e) {}
    try { drawOnce(); } catch (e) {}
    try { counters(); } catch (e) {}
    try { chapterIndex(); } catch (e) {}
    try { ticker(); } catch (e) {}
    try { notation(); } catch (e) {}
    try { restricted(); } catch (e) {}
    try { signature(); } catch (e) {}
    try { errorPanel(); } catch (e) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
