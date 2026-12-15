/*
  Runtime for the portfolio page: language (EN/ES), theme, mobile nav,
  lazy project media, demo iframe auto-height, and the screenshot lightbox.

  index.html sets, before loading this file:
    window.VIEW = { index: 0, root: "", render: function (ctx) { ... } };
  `render` receives { t, s, lang, asset, esc, tags, lazy, newTab } and writes into the page.
*/
(function () {
  var SITE = window.SITE;
  var VIEW = window.VIEW;
  if (!SITE || !VIEW) return;

  var root = document.documentElement;

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function asset(path) {
    return (VIEW.root || "") + path;
  }

  /* Lazy media: HTML that is only inserted when its <details> is opened. */
  var lazyStore = {};
  var lazyN = 0;
  function lazy(html) {
    var key = "L" + (++lazyN);
    lazyStore[key] = html;
    return '<div class="lazy-media" data-lazy="' + key + '"></div>';
  }
  function fillLazy(details) {
    details.querySelectorAll(".lazy-media[data-lazy]").forEach(function (el) {
      if (el.closest("details") !== details) return;
      el.innerHTML = lazyStore[el.getAttribute("data-lazy")] || "";
      el.removeAttribute("data-lazy");
    });
  }
  document.addEventListener("toggle", function (event) {
    var d = event.target;
    if (d.tagName === "DETAILS" && d.open) fillLazy(d);
  }, true);

  /* Embedded demos report their content height so the iframe never needs its own scrollbar. */
  window.addEventListener("message", function (event) {
    if (event.origin !== location.origin || !event.data || event.data.type !== "sim-height") return;
    document.querySelectorAll("iframe").forEach(function (frame) {
      if (frame.contentWindow === event.source) frame.style.height = Math.ceil(event.data.height) + "px";
    });
  });

  function tags(list, cls) {
    return '<ul class="' + (cls || "tags") + '">' + list.map(function (item) {
      return "<li>" + esc(item) + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- language ---------- */

  function readLang() {
    var lang = new URLSearchParams(location.search).get("lang");
    if (lang !== "en" && lang !== "es") {
      try { lang = localStorage.getItem("lang"); } catch (e) {}
    }
    return lang === "es" ? "es" : "en";
  }

  var lang = readLang();

  function render() {
    var t = SITE[lang];
    root.setAttribute("lang", lang);
    document.title = t.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);

    var openProjects = Array.prototype.map.call(
      document.querySelectorAll("details[data-project][open]"),
      function (d) { return d.getAttribute("data-project"); }
    );
    lazyStore = {};

    VIEW.render({
      lazy: lazy,
      t: t,
      s: SITE.shared,
      lang: lang,
      asset: asset,
      esc: esc,
      tags: tags,
      newTab: '<span class="sr-only"> ' + esc(t.ui.newTab) + "</span>"
    });

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = t.ui.langShort;
      btn.setAttribute("aria-label", t.ui.langAria);
      btn.setAttribute("title", t.ui.lang);
    });

    openProjects.forEach(function (id) {
      var d = document.querySelector('details[data-project="' + id + '"]');
      if (d) { d.open = true; fillLazy(d); }
    });

    paintTheme(currentTheme());
    bindNav();
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("lang", next); } catch (e) {}
    var url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    }
    render();
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-lang-toggle]")) {
      setLang(lang === "en" ? "es" : "en");
    }
  });

  /* ---------- theme (views that support it) ---------- */

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function paintTheme(theme) {
    root.setAttribute("data-theme", theme);
    var t = SITE[lang];
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      var dark = theme === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? t.ui.themeToLight : t.ui.themeToDark);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && VIEW.themeColors) meta.setAttribute("content", VIEW.themeColors[theme]);
  }

  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-theme-toggle]")) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintTheme(next);
  });

  /* ---------- mobile nav ---------- */

  function bindNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav || toggle.dataset.bound) return;
    toggle.dataset.bound = "1";
    function setNav(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  /* ---------- lightbox ---------- */

  var dialog = null;
  var lbIndex = 0;

  function shots() {
    return Array.prototype.slice.call(document.querySelectorAll(".shot"));
  }

  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-labelledby", "lb-cap");
    dialog.innerHTML =
      '<div class="lb-controls">' +
      '<button class="btn btn-ghost" type="button" data-lb-prev></button>' +
      '<button class="btn btn-ghost" type="button" data-lb-next></button>' +
      '<button class="btn btn-primary" type="button" data-lb-close></button>' +
      "</div>" +
      '<figure class="lb-figure"><img id="lb-img" alt=""><figcaption id="lb-cap"></figcaption></figure>';
    document.body.appendChild(dialog);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog || event.target.closest("[data-lb-close]")) dialog.close();
      else if (event.target.closest("[data-lb-prev]")) show(lbIndex - 1);
      else if (event.target.closest("[data-lb-next]")) show(lbIndex + 1);
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { event.preventDefault(); show(lbIndex - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); show(lbIndex + 1); }
    });
    return dialog;
  }

  function show(next) {
    var list = shots();
    if (!list.length) return;
    lbIndex = (next + list.length) % list.length;
    var button = list[lbIndex];
    var img = button.querySelector("img");
    var t = SITE[lang].ui;
    dialog.querySelector("#lb-img").src = img.currentSrc || img.getAttribute("src");
    dialog.querySelector("#lb-img").alt = img.alt;
    dialog.querySelector("#lb-cap").textContent = button.getAttribute("data-caption") || "";
    dialog.querySelector("[data-lb-prev]").textContent = t.prev;
    dialog.querySelector("[data-lb-next]").textContent = t.next;
    dialog.querySelector("[data-lb-close]").textContent = t.close;
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".shot");
    if (!button) return;
    ensureDialog();
    show(shots().indexOf(button));
    if (typeof dialog.showModal === "function") dialog.showModal();
  });

  /* ---------- go ---------- */

  render();
})();
