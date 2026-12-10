(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var FOCUS = window.FOCUS || [];
  var RESEARCH = window.RESEARCH || [];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initials(title) {
    var stop = ["a", "an", "the", "of", "for", "and", "with", "to", "in", "on"];
    var words = title
      .replace(/[—–-]/g, " ")
      .split(/\s+/)
      .filter(function (w) { return w && stop.indexOf(w.toLowerCase()) === -1; });
    return (words[0] ? words[0][0] : "?") + (words[1] ? words[1][0] : "");
  }

  var FOCUS_ICONS = {
    city: "i-city",
    agent: "i-agent",
    atom: "i-atom",
    heart: "i-heart"
  };

  function svgUse(id, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : "") + ' aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  /* ---------- theme ---------- */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#fbfaf7" : "#08080a");
  }

  function initTheme() {
    var toggle = $(".theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  /* ---------- navigation ---------- */
  function initNav() {
    var toggle = $(".nav-toggle");
    var links = $("#nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        var opened = $(".when-open", toggle);
        var closed = $(".when-closed", toggle);
        if (opened) opened.style.display = open ? "block" : "none";
        if (closed) closed.style.display = open ? "none" : "block";
      });

      links.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    var header = $(".site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-stuck", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /* ---------- reveal ---------- */
  var observer = null;

  function observeReveals(root) {
    var targets = $$(".reveal:not(.is-visible)", root || document);
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- focus ---------- */
  function renderFocus() {
    var host = $("#focus-grid");
    if (!host) return;

    host.innerHTML = FOCUS.map(function (item) {
      var icon = FOCUS_ICONS[item.icon] || "i-atom";
      return (
        '<article class="focus-card reveal">' +
          '<span class="focus-icon">' + svgUse(icon) + "</span>" +
          "<h3>" + esc(item.title) + "</h3>" +
          "<p>" + esc(item.body) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- project card ---------- */
  function projectCard(project, index) {
    var tags = (project.tags || []).slice(0, 4).map(function (tag) {
      return '<li class="tag">' + esc(tag) + "</li>";
    }).join("");

    var live = project.demo
      ? '<a class="live" href="' + esc(project.demo) + '" target="_blank" rel="noopener">' +
          svgUse("i-arrow-ur") + "Live</a>"
      : "";

    return (
      '<article class="project-card reveal" data-accent="' + esc(project.accent || "") + '" data-category="' +
        esc(project.category) + '" data-search="' +
        esc([project.title, project.blurb, project.lang, project.category].concat(project.tags || []).join(" ").toLowerCase()) +
        '" style="--delay:' + Math.min(index * 55, 320) + 'ms">' +
        '<div class="card-visual">' +
          '<span class="glyph" aria-hidden="true">' + esc(initials(project.title)) + "</span>" +
          '<span class="lang">' + esc(project.lang || "code") + "</span>" +
        "</div>" +
        '<div class="card-body">' +
          '<p class="card-meta"><span class="cat">' + esc(project.category) + "</span><span>·</span><span>" + esc(project.year) + "</span></p>" +
          "<h3><a href=\"" + esc(project.repo) + '" target="_blank" rel="noopener">' + esc(project.title) + "</a></h3>" +
          "<p>" + esc(project.blurb) + "</p>" +
          '<ul class="tag-row">' + tags + "</ul>" +
          '<div class="card-links">' +
            '<a href="' + esc(project.repo) + '" target="_blank" rel="noopener">' + svgUse("i-github") + "Code</a>" +
            live +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderFeatured() {
    var host = $("#featured-grid");
    if (!host) return;
    host.innerHTML = PROJECTS.filter(function (p) { return p.featured; }).map(projectCard).join("");
  }

  function renderResearch() {
    var host = $("#research-list");
    if (!host) return;
    host.innerHTML = RESEARCH.map(function (item) {
      return (
        '<li class="research-item reveal">' +
          "<div>" +
            '<p class="meta">' + esc(item.meta) + "</p>" +
            "<h3>" + esc(item.title) + "</h3>" +
            "<p>" + esc(item.blurb) + "</p>" +
          "</div>" +
          '<a class="text-link" href="' + esc(item.link) + '" target="_blank" rel="noopener">' +
            esc(item.linkLabel || "Open") + svgUse("i-arrow-ur") +
          "</a>" +
        "</li>"
      );
    }).join("");
  }

  /* ---------- work page ---------- */
  function renderWork() {
    var host = $("#all-projects");
    if (!host) return;

    var categories = ["All"].concat(
      PROJECTS.map(function (p) { return p.category; }).filter(function (value, i, all) {
        return all.indexOf(value) === i;
      })
    );

    var chipHost = $("#filter-chips");
    if (chipHost) {
      chipHost.innerHTML = categories.map(function (name, i) {
        return '<button class="chip" type="button" data-filter="' + esc(name) + '" aria-pressed="' +
          (i === 0 ? "true" : "false") + '">' + esc(name) + "</button>";
      }).join("");
    }

    host.innerHTML = PROJECTS.map(projectCard).join("");

    var count = $("#result-count");
    var empty = $("#empty-state");
    var search = $("#project-search");
    var state = { category: "All", query: "" };

    function update() {
      var shown = 0;
      $$(".project-card", host).forEach(function (card) {
        var matchCategory = state.category === "All" || card.dataset.category === state.category;
        var matchQuery = !state.query || card.dataset.search.indexOf(state.query) !== -1;
        var visible = matchCategory && matchQuery;
        if (visible) shown += 1;
        card.hidden = !visible;
      });

      if (count) count.textContent = shown + (shown === 1 ? " project" : " projects");
      if (empty) empty.hidden = shown !== 0;
      observeReveals(host);
    }

    if (chipHost) {
      chipHost.addEventListener("click", function (event) {
        var chip = event.target.closest(".chip");
        if (!chip) return;
        state.category = chip.dataset.filter;
        $$(".chip", chipHost).forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === chip));
        });
        update();
      });
    }

    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value.trim().toLowerCase();
        update();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "/" && search && document.activeElement !== search) {
        event.preventDefault();
        search.focus();
      }
    });

    update();
  }

  /* ---------- interactions ---------- */
  function initSpotlight() {
    document.addEventListener("pointermove", function (event) {
      var card = event.target.closest(".project-card");
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
      card.style.setProperty("--my", (event.clientY - rect.top) + "px");
    }, { passive: true });
  }

  function initCopy() {
    var toast = $("#toast");
    var timer = null;

    function show(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("is-open");
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove("is-open"); }, 2200);
    }

    $$("[data-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        var value = button.dataset.copy;
        var done = function () { show("Copied — " + value); };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done, function () { show("Copy failed — select manually"); });
        } else {
          show(value);
        }
      });
    });
  }

  function initYear() {
    var year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- boot ---------- */
  function boot() {
    initTheme();
    initNav();
    renderFocus();
    renderFeatured();
    renderResearch();
    renderWork();
    initSpotlight();
    initCopy();
    initYear();
    observeReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
