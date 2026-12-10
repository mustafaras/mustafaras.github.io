/* ==========================================================================
   Site behaviour. Content lives in data.js — this file only renders it.
   ========================================================================== */

(function () {
  "use strict";

  const SITE = window.SITE || {};
  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const PUBLICATIONS = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS : [];
  const TOOLBOX = Array.isArray(window.TOOLBOX) ? window.TOOLBOX : [];
  const FOCUS = Array.isArray(window.FOCUS) ? window.FOCUS : [];
  const RESEARCH = Array.isArray(window.RESEARCH) ? window.RESEARCH : [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);

  const icon = (name, cls) =>
    `<svg class="${cls || ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

  const normalize = (value) =>
    String(value == null ? "" : value)
      .toLowerCase()
      .replace(/\u0307/g, "")
      .replace(/ı/g, "i")
      .replace(/ş/g, "s")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c");

  /* ---------- deterministic generative art ---------- */
  function seedFrom(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function random(seed) {
    let a = seed;
    return function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function artFor(project) {
    const rnd = random(seedFrom(project.id || project.title || "x"));
    const variant = Math.floor(rnd() * 3);
    const parts = [];
    const W = 400;
    const H = 132;

    if (variant === 0) {
      for (let i = 0; i < 9; i += 1) {
        const r = 14 + i * 13 + rnd() * 6;
        parts.push(
          `<circle cx="${28 + rnd() * 12}" cy="${H + 18}" r="${r.toFixed(1)}" fill="none" stroke="currentColor" stroke-width=".8" opacity="${(0.55 - i * 0.045).toFixed(2)}"/>`
        );
      }
      for (let i = 0; i < 26; i += 1) {
        const x = 210 + i * 7 + rnd() * 4;
        const h = 8 + rnd() * 62;
        parts.push(
          `<line x1="${x.toFixed(1)}" y1="${(H - h).toFixed(1)}" x2="${x.toFixed(1)}" y2="${H}" stroke="currentColor" stroke-width="1" opacity="${(0.14 + rnd() * 0.4).toFixed(2)}"/>`
        );
      }
    } else if (variant === 1) {
      const cols = 12;
      const rows = 5;
      for (let c = 0; c < cols; c += 1) {
        for (let r = 0; r < rows; r += 1) {
          if (rnd() > 0.55) continue;
          const s = 12 + rnd() * 14;
          const x = 22 + c * 30 + rnd() * 4;
          const y = 16 + r * 22 + rnd() * 3;
          parts.push(
            `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="3" rx="1.5" fill="currentColor" opacity="${(0.18 + rnd() * 0.5).toFixed(2)}"/>`
          );
        }
      }
      parts.push(
        `<path d="M0 ${H * 0.72} C 90 ${H * 0.4}, 190 ${H * 0.95}, 400 ${H * 0.55}" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".7"/>`
      );
    } else {
      let x = 12;
      let y = H * 0.55;
      const pts = [`M${x} ${y.toFixed(1)}`];
      for (let i = 0; i < 26; i += 1) {
        x += 12 + rnd() * 6;
        y += (rnd() - 0.5) * 46;
        pts.push(`L${x.toFixed(1)} ${Math.max(10, Math.min(H - 8, y)).toFixed(1)}`);
      }
      parts.push(`<path d="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".8"/>`);
      parts.push(
        `<path d="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="5" opacity=".07"/>`
      );
      for (let i = 0; i < 16; i += 1) {
        parts.push(
          `<circle cx="${(20 + rnd() * 360).toFixed(1)}" cy="${(14 + rnd() * 104).toFixed(1)}" r="${(1 + rnd() * 2).toFixed(1)}" fill="currentColor" opacity="${(0.2 + rnd() * 0.4).toFixed(2)}"/>`
        );
      }
    }

    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${parts.join("")}</svg>`;
  }

  /* ---------- project card ---------- */
  function projectCard(project, index) {
    const tags = (project.tags || []).slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    const cite = project.cite
      ? `<a href="${esc(project.cite)}" target="_blank" rel="noopener noreferrer">${icon("quote")}DOI</a>`
      : "";
    const demo = project.demo
      ? `<a class="live" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">${icon("external")}Live</a>`
      : "";

    return `
      <article class="card" data-accent="${esc(project.accent || "ember")}" data-id="${esc(project.id)}" style="--delay:${Math.min(index * 55, 330)}ms">
        <div class="card-art" aria-hidden="true">
          ${artFor(project)}
          <span class="card-lang">${esc(project.lang || project.category)}</span>
          <span class="card-glyph">${esc((project.title || "").slice(0, 1))}</span>
        </div>
        <div class="card-body">
          <p class="card-meta"><span class="cat">${esc(project.category)}</span><span>·</span><span>${esc(project.year)}</span></p>
          <h3 class="card-title"><button type="button" data-project-open="${esc(project.id)}">${esc(project.title)}</button></h3>
          <p class="card-blurb">${esc(project.blurb)}</p>
          <div class="tag-row">${tags}</div>
          <div class="card-links">
            <a href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon("github")}Source</a>
            ${cite}
            ${demo}
          </div>
        </div>
      </article>`;
  }

  /* ---------- renderers ---------- */
  function renderFocus() {
    const host = $("#focus-grid");
    if (!host || !FOCUS.length) return;
    host.innerHTML = FOCUS.map(
      (item, i) => `
      <article class="focus-card reveal" style="--delay:${i * 70}ms">
        <span class="focus-icon">${icon(item.icon || "grid")}</span>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.body)}</p>
      </article>`
    ).join("");
  }

  function renderFeatured() {
    const host = $("#featured-grid");
    if (!host) return;
    const items = PROJECTS.filter((p) => p.featured).slice(0, 6);
    host.innerHTML = items.map((p, i) => projectCard(p, i)).join("");
  }

  function renderAll() {
    const host = $("#all-projects");
    if (!host) return;
    host.innerHTML = PROJECTS.map((p, i) => projectCard(p, i)).join("");
  }

  function renderResearch() {
    const host = $("#research-list");
    if (!host || !RESEARCH.length) return;
    host.innerHTML = RESEARCH.map(
      (item, i) => `
      <article class="card reveal" style="--delay:${i * 80}ms">
        <div class="card-body">
          <p class="card-meta"><span class="cat">${esc(item.meta)}</span></p>
          <h3 class="card-title">${esc(item.title)}</h3>
          <p class="card-blurb" style="-webkit-line-clamp:4">${esc(item.blurb)}</p>
          <div class="card-links">
            <a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${icon("external")}${esc(item.linkLabel || "Read")}</a>
          </div>
        </div>
      </article>`
    ).join("");
  }

  function renderJournals() {
    const host = $("#pub-list");
    if (!host) return;
    host.innerHTML = PUBLICATIONS.map((pub) => {
      const doi = pub.doi
        ? `<a class="pub-doi" href="${esc(pub.doi)}" target="_blank" rel="noopener noreferrer">${icon("quote")}${esc(
            String(pub.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//, "doi:")
          )}</a>`
        : "";
      return `
        <div class="pub-row">
          <span class="pub-year">${esc(pub.year)}</span>
          <div>
            <p class="pub-title">${pub.doi ? `<a href="${esc(pub.doi)}" target="_blank" rel="noopener noreferrer">${esc(pub.title)}</a>` : esc(pub.title)}</p>
            <p class="pub-venue"><span class="type-chip" data-type="${esc(pub.type)}">${esc(pub.type)}</span><span>${esc(pub.venue)}</span></p>
          </div>
          <div>${doi}</div>
        </div>`;
    }).join("");
  }

  function renderToolbox() {
    const host = $("#toolbox");
    if (!host) return;
    const cols = TOOLBOX.length % 3 === 0 ? 3 : 2;
    host.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    host.innerHTML = TOOLBOX.map(
      (group) => `
      <div class="tool-card">
        <p class="tool-label">${esc(group.label)}</p>
        <ul class="tool-items">${group.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      </div>`
    ).join("");
  }

  /* ---------- theme ---------- */
  const THEME_KEY = "mrs-theme";

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    const btn = $(".theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("aria-pressed", String(next === "light"));
    }
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (err) {
      /* storage may be unavailable */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#07070a" : "#f6f4ef");
  }

  function initTheme() {
    $(".theme-toggle")?.addEventListener("click", () => {
      applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
    });
    applyTheme(document.documentElement.getAttribute("data-theme"));
  }

  /* ---------- nav ---------- */
  function initNav() {
    const toggle = $(".nav-toggle");
    const links = $("#nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const header = $(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const page = location.pathname.split("/").pop() || "index.html";
    $$("#nav-links a").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href && href === page) a.setAttribute("aria-current", "page");
    });
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    const items = $$(".reveal:not(.is-visible)");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach((el) => io.observe(el));
  }

  /* ---------- spotlight ---------- */
  function initSpotlight() {
    if (reduceMotion) return;
    document.addEventListener(
      "pointermove",
      (event) => {
        const card = event.target.closest?.(".card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
      },
      { passive: true }
    );
  }

  /* ---------- progress + clock ---------- */
  function initProgress() {
    const bar = $(".progress-bar");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.width = `${(ratio * 100).toFixed(2)}%`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function initClock() {
    const nodes = [$("#clock"), $("#clock-footer")].filter(Boolean);
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
    if (!nodes.length) return;

    const tick = () => {
      let time;
      try {
        time = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Istanbul"
        }).format(new Date());
      } catch (err) {
        time = new Date().toTimeString().slice(0, 5);
      }
      nodes.forEach((node) => {
        node.textContent = time;
      });
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- toast + copy ---------- */
  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-open"), 2200);
  }

  async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      toast(message || "Copied to clipboard");
    } catch (err) {
      toast(text);
    }
  }

  function initCopy() {
    document.addEventListener("click", (event) => {
      const btn = event.target.closest?.("[data-copy]");
      if (!btn) return;
      event.preventDefault();
      copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-copy-label") || "Copied to clipboard");
    });
  }

  /* ---------- project drawer ---------- */
  function initDrawer() {
    const dialog = $("#project-drawer");
    if (!dialog) return;

    const art = $("#drawer-art", dialog);
    const body = $("#drawer-body", dialog);

    function open(id) {
      const project = PROJECTS.find((p) => p.id === id);
      if (!project) return;
      dialog.setAttribute("data-accent", project.accent || "ember");
      if (art) {
        art.innerHTML = artFor(project);
        art.style.setProperty("--accent", `var(--${project.accent || "ember"})`);
      }
      if (body) {
        body.innerHTML = `
          <p class="card-meta"><span class="cat">${esc(project.category)}</span><span>·</span><span>${esc(project.lang)}</span><span>·</span><span>${esc(project.year)}</span></p>
          <h2>${esc(project.title)}</h2>
          <p>${esc(project.detail || project.blurb)}</p>
          <div class="tag-row">${(project.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="drawer-links">
            <a class="btn btn--ghost" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${icon("github")}Source code</a>
            ${project.demo ? `<a class="btn btn--accent" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">${icon("external")}Open live</a>` : ""}
            ${project.cite ? `<a class="btn btn--ghost" href="${esc(project.cite)}" target="_blank" rel="noopener noreferrer">${icon("quote")}Citation</a>` : ""}
          </div>
          <p class="drawer-note">${esc(project.id)}</p>`;
      }
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    }

    function close() {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest?.("[data-project-open]");
      if (trigger) {
        event.preventDefault();
        open(trigger.getAttribute("data-project-open"));
        return;
      }
      if (event.target === dialog) close();
      if (event.target.closest?.("[data-drawer-close]")) close();
    });

    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
    });

    // Deep link: index.html#project=<id> or ?project=<id>
    const params = new URLSearchParams(location.search);
    const hash = location.hash.startsWith("#project=") ? location.hash.slice(9) : "";
    const initial = params.get("project") || hash;
    if (initial) open(initial);
  }

  /* ---------- command palette ---------- */
  function initPalette() {
    const dialog = $("#palette");
    const input = $("#palette-input");
    const list = $("#palette-list");
    if (!dialog || !input || !list) return;

    const commands = [
      { group: "Sections", label: "Top", hint: "home", icon: "arrow-up", run: () => go("#top") },
      { group: "Sections", label: "Focus areas", hint: "#focus", icon: "grid", run: () => go("#focus") },
      { group: "Sections", label: "Selected work", hint: "#work", icon: "layout", run: () => go("#work") },
      { group: "Sections", label: "Publications", hint: "#papers", icon: "quote", run: () => go("#papers") },
      { group: "Sections", label: "Toolbox", hint: "#stack", icon: "grid", run: () => go("#stack") },
      { group: "Sections", label: "Contact", hint: "#contact", icon: "arrow-ur", run: () => go("#contact") },
      { group: "Pages", label: "Work archive", hint: "16 projects", icon: "layout", run: () => (location.href = "work.html") },
      { group: "Actions", label: "Toggle theme", hint: "light / dark", icon: "moon", run: () => $(".theme-toggle")?.click() },
      { group: "Actions", label: "Copy e-mail", hint: SITE.email, icon: "copy", run: () => copyText(SITE.email, "E-mail copied") },
      { group: "Actions", label: "Open GitHub", hint: "@" + (SITE.handle || ""), icon: "github", run: () => window.open(SITE.links?.github, "_blank", "noopener") },
      { group: "Actions", label: "Open ORCID", hint: SITE.orcid, icon: "orcid", run: () => window.open(SITE.links?.orcid, "_blank", "noopener") }
    ];

    const projectCommands = PROJECTS.map((p) => ({
      group: "Projects",
      label: p.title,
      hint: p.category,
      icon: "layout",
      run: () => {
        const trigger = document.querySelector(`[data-project-open="${p.id}"]`);
        if (trigger && $("#project-drawer")) trigger.click();
        else location.href = `work.html?project=${encodeURIComponent(p.id)}`;
      }
    }));

    const all = commands.concat(projectCommands);
    let filtered = all;
    let active = 0;

    function go(hash) {
      if (hash === "#top") {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      } else {
        location.href = `index.html${hash}`;
      }
    }

    function paint() {
      if (!filtered.length) {
        list.innerHTML = '<p class="palette-empty">Nothing matches that.</p>';
        return;
      }
      let group = "";
      const html = filtered
        .map((item, index) => {
          let head = "";
          if (item.group !== group) {
            group = item.group;
            head = `<p class="palette-group">${esc(group)}</p>`;
          }
          return `${head}<button type="button" class="palette-item" role="option" aria-selected="${index === active}" data-index="${index}">${icon(item.icon)}<span>${esc(item.label)}</span><small>${esc(item.hint || "")}</small></button>`;
        })
        .join("");
      list.innerHTML = html;
    }

    function filter(query) {
      const q = normalize(query.trim());
      filtered = !q
        ? all
        : all.filter((item) => normalize(`${item.label} ${item.hint} ${item.group}`).includes(q));
      active = 0;
      paint();
    }

    function run(index) {
      const item = filtered[index];
      if (!item) return;
      dialog.close();
      item.run();
    }

    function openPalette() {
      if (dialog.open) return;
      input.value = "";
      filtered = all;
      active = 0;
      paint();
      dialog.showModal();
      input.focus();
    }

    $(".cmdk-btn")?.addEventListener("click", openPalette);

    input.addEventListener("input", () => filter(input.value));

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        active = Math.min(active + 1, filtered.length - 1);
        paint();
        list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        active = Math.max(active - 1, 0);
        paint();
        list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
      } else if (event.key === "Enter") {
        event.preventDefault();
        run(active);
      }
    });

    list.addEventListener("click", (event) => {
      const item = event.target.closest("[data-index]");
      if (item) run(Number(item.getAttribute("data-index")));
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    document.addEventListener("keydown", (event) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") ||
        document.activeElement?.isContentEditable;

      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        openPalette();
        return;
      }
      if (event.key === "/" && !typing && !dialog.open) {
        event.preventDefault();
        openPalette();
      }
    });

    if (new URLSearchParams(location.search).get("palette") === "1") openPalette();
  }

  /* ---------- work page ---------- */
  function initWork() {
    const grid = $("#all-projects");
    if (!grid) return;

    const chips = $("#filter-chips");
    const search = $("#project-search");
    const count = $("#result-count");
    const empty = $("#empty-state");
    const params = new URLSearchParams(location.search);

    let category = params.get("cat") || "All";
    let query = params.get("q") || "";
    if (search) search.value = query;

    const categories = ["All"].concat(
      Array.from(new Set(PROJECTS.map((p) => p.category))).sort((a, b) => a.localeCompare(b))
    );

    if (chips) {
      chips.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="chip" data-cat="${esc(cat)}" aria-pressed="${cat === category}">${esc(cat)}${
              cat === "All" ? ` · ${PROJECTS.length}` : ` · ${PROJECTS.filter((p) => p.category === cat).length}`
            }</button>`
        )
        .join("");
    }

    function apply(push) {
      const q = normalize(query.trim());
      let shown = 0;

      $$(".card", grid).forEach((card) => {
        const project = PROJECTS.find((p) => p.id === card.getAttribute("data-id"));
        if (!project) return;
        const inCat = category === "All" || project.category === category;
        const haystack = normalize(
          [project.title, project.blurb, project.category, project.lang, project.year, (project.tags || []).join(" ")].join(" ")
        );
        const inQuery = !q || haystack.includes(q);
        const visible = inCat && inQuery;
        card.hidden = !visible;
        if (visible) shown += 1;
      });

      if (count) count.textContent = `${shown} / ${PROJECTS.length} projects`;
      if (empty) empty.hidden = shown !== 0;
      if (chips) {
        $$(".chip", chips).forEach((chip) =>
          chip.setAttribute("aria-pressed", String(chip.getAttribute("data-cat") === category))
        );
      }

      if (push !== false) {
        const next = new URLSearchParams();
        if (category !== "All") next.set("cat", category);
        if (query.trim()) next.set("q", query.trim());
        const qs = next.toString();
        history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}`);
      }
    }

    chips?.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-cat]");
      if (!chip) return;
      category = chip.getAttribute("data-cat");
      apply();
    });

    search?.addEventListener("input", () => {
      query = search.value;
      apply();
    });

    apply(false);
  }

  /* ---------- boot ---------- */
  function boot() {
    renderFocus();
    renderFeatured();
    renderResearch();
    renderJournals();
    renderToolbox();
    renderAll();
    initTheme();
    initNav();
    initProgress();
    initClock();
    initCopy();
    initDrawer();
    initPalette();
    initWork();
    initSpotlight();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
