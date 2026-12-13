(function () {
  var root = document.documentElement;
  var themeBtn = document.querySelector("[data-theme-toggle]");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function paintTheme(theme) {
    root.setAttribute("data-theme", theme);
    var dark = theme === "dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", dark ? "#101311" : "#f3efe6");
    }
  }

  paintTheme(currentTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      paintTheme(next);
    });
  }

  var colorQuery = window.matchMedia("(prefers-color-scheme: dark)");
  if (colorQuery.addEventListener) {
    colorQuery.addEventListener("change", function (event) {
      var stored = null;
      try {
        stored = localStorage.getItem("theme");
      } catch (e) {}
      if (stored !== "light" && stored !== "dark") {
        paintTheme(event.matches ? "dark" : "light");
      }
    });
  }

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setNav(false);
  });

  var dialog = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  var index = 0;

  function show(next) {
    if (!shots.length || !lbImg) return;
    index = (next + shots.length) % shots.length;
    var button = shots[index];
    var image = button.querySelector("img");
    lbImg.src = image.currentSrc || image.getAttribute("src");
    lbImg.alt = image.alt;
    if (lbCap) lbCap.textContent = button.getAttribute("data-caption") || "";
  }

  shots.forEach(function (button, shotIndex) {
    button.addEventListener("click", function () {
      show(shotIndex);
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  if (!dialog) return;

  var closeBtn = dialog.querySelector("[data-lb-close]");
  var prevBtn = dialog.querySelector("[data-lb-prev]");
  var nextBtn = dialog.querySelector("[data-lb-next]");

  if (closeBtn) closeBtn.addEventListener("click", function () { dialog.close(); });
  if (prevBtn) prevBtn.addEventListener("click", function () { show(index - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { show(index + 1); });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });
})();
