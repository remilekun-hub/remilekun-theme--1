/* Header: mobile drawer, dropdowns, sticky hide/show on scroll. */
(function () {
  if (window.__remiHeaderInit) return;
  window.__remiHeaderInit = true;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function init() {
    var wrapper = document.querySelector("[data-header-wrapper]");
    if (!wrapper) return;

    /* ---------- Mobile drawer ---------- */
    var openBtn = wrapper.querySelector("[data-menu-open]");
    var drawer = wrapper.querySelector("[data-menu-drawer]");
    var overlay = wrapper.querySelector("[data-menu-overlay]");
    var closeBtn = wrapper.querySelector("[data-menu-close]");
    var lastFocused = null;

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("is-open", open);
      if (overlay) overlay.classList.toggle("is-visible", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      document.documentElement.classList.toggle("menu-open", open);
      if (open) {
        lastFocused = document.activeElement;
        if (closeBtn) closeBtn.focus();
      } else if (lastFocused) {
        lastFocused.focus();
      }
    }

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        setDrawer(true);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setDrawer(false);
      });
    }
    if (overlay) {
      overlay.addEventListener("click", function () {
        setDrawer(false);
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setDrawer(false);
        closeDropdowns();
      }
    });

    /* ---------- Desktop dropdowns (click/touch support; hover via CSS) ---------- */
    var dropdowns = wrapper.querySelectorAll("[data-dropdown]");

    function closeDropdowns(except) {
      dropdowns.forEach(function (item) {
        if (item === except) return;
        item.classList.remove("is-open");
        var toggle = item.querySelector("[data-dropdown-toggle]");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    }

    dropdowns.forEach(function (item) {
      var toggle = item.querySelector("[data-dropdown-toggle]");
      if (!toggle) return;

      toggle.addEventListener("click", function (event) {
        /* First tap on touch opens the submenu instead of navigating. */
        if (window.matchMedia("(hover: none)").matches && !item.classList.contains("is-open")) {
          event.preventDefault();
          closeDropdowns(item);
          item.classList.add("is-open");
          toggle.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseenter", function () {
        toggle.setAttribute("aria-expanded", "true");
      });
      item.addEventListener("mouseleave", function () {
        if (!item.classList.contains("is-open")) {
          toggle.setAttribute("aria-expanded", "false");
        }
      });
      item.addEventListener("focusin", function () {
        toggle.setAttribute("aria-expanded", "true");
      });
      item.addEventListener("focusout", function (event) {
        if (!item.contains(event.relatedTarget)) {
          toggle.setAttribute("aria-expanded", "false");
          item.classList.remove("is-open");
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!wrapper.contains(event.target)) closeDropdowns();
    });

    /* ---------- Sticky: hide scrolling down, show scrolling up ---------- */
    if (wrapper.dataset.sticky !== "true" || reduceMotion.matches) return;

    var lastY = window.scrollY;
    var ticking = false;

    function onScroll() {
      var y = window.scrollY;
      var headerHeight = wrapper.offsetHeight;

      if (y > headerHeight * 2 && y > lastY + 4) {
        wrapper.classList.add("is-hidden");
      } else if (y < lastY - 4 || y <= headerHeight) {
        wrapper.classList.remove("is-hidden");
      }

      lastY = y;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
