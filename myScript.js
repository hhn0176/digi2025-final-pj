(() => {
  const mqMobile = window.matchMedia("(max-width: 480px)");

  function applyTailByX(item) {
    const desc = item.querySelector(".snack-desc");
    if (!desc) return;

    const mx = parseFloat(getComputedStyle(item).getPropertyValue("--mx"));
    const x = Number.isFinite(mx) ? mx : parseFloat(getComputedStyle(item).getPropertyValue("--x"));

    desc.classList.remove("left-tail", "right-tail", "top-tail", "bottom-tail");

    if (x > 50) desc.classList.add("left-tail");
    else desc.classList.add("right-tail");
  }

  function setupMobileScrollBubbles() {
    const items = Array.from(document.querySelectorAll(".snack-item"));
    if (!items.length) return;


    items.forEach(applyTailByX);

    const io = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .map(e => e.target);

      if (!visible.length) return;

      let best = visible[0];
      let bestDist = Math.abs(best.getBoundingClientRect().top);

      for (const el of visible) {
        const d = Math.abs(el.getBoundingClientRect().top);
        if (d < bestDist) {
          best = el;
          bestDist = d;
        }
      }

      items.forEach(i => i.classList.remove("is-active"));
      best.classList.add("is-active");

      applyTailByX(best);

    }, {
      root: null,

      rootMargin: "0px 0px -75% 0px",

      threshold: 0.01
    });

    items.forEach(item => io.observe(item));

    return () => io.disconnect();
  }

  let cleanup = null;

  function refresh() {
    if (cleanup) { cleanup(); cleanup = null; }

    if (mqMobile.matches) {
      cleanup = setupMobileScrollBubbles();

    } else {
      document.querySelectorAll(".snack-item.is-active")
        .forEach(el => el.classList.remove("is-active"));
    }
  }

  window.addEventListener("load", refresh);
  window.addEventListener("resize", refresh);
  mqMobile.addEventListener?.("change", refresh);
})();