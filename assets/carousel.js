/* Generic scroll-snap carousel arrows.
   Markup: [data-carousel] > [data-carousel-track], [data-carousel-prev], [data-carousel-next] */
(function () {
  if (window.__remiCarouselInit) return;
  window.__remiCarouselInit = true;

  function init() {
    document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
      var track = carousel.querySelector("[data-carousel-track]");
      var prev = carousel.querySelector("[data-carousel-prev]");
      var next = carousel.querySelector("[data-carousel-next]");
      if (!track) return;

      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      function step(direction) {
        var firstItem = track.children[0];
        var amount = firstItem ? firstItem.getBoundingClientRect().width + 24 : track.clientWidth;
        track.scrollBy({
          left: direction * amount,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }

      if (prev) {
        prev.addEventListener("click", function () {
          step(-1);
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          step(1);
        });
      }

      function updateButtons() {
        var maxScroll = track.scrollWidth - track.clientWidth - 2;
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft >= maxScroll;
      }

      track.addEventListener("scroll", updateButtons, { passive: true });
      window.addEventListener("resize", updateButtons);
      updateButtons();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
