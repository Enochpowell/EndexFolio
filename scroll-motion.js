/*
 * EndexFolio — scroll motion enhancement
 * Progressive enhancement: add <script src="/scroll-motion.js" defer></script>
 * near the end of the site's HTML (adjust path for the deployed site).
 * No dependencies, no shadow styling, and reduced-motion friendly.
 */
(() => {
  "use strict";
  const style = document.createElement("style");
  style.textContent = `
    html { scroll-behavior: smooth; }
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
    }
    [data-endex-reveal] {
      opacity: 0;
      transform: translate3d(0, 24px, 0);
      transition: opacity 700ms cubic-bezier(.2,.7,.2,1),
                  transform 700ms cubic-bezier(.2,.7,.2,1);
      transition-delay: var(--endex-delay, 0ms);
    }
    [data-endex-reveal].endex-visible {
      opacity: 1;
      transform: none;
    }
    #endex-scroll-progress {
      position: fixed;
      z-index: 2147483000;
      inset: 0 auto auto 0;
      height: 3px;
      width: 100%;
      background: var(--endex-progress-color, #7c6bff);
      transform: scaleX(0);
      transform-origin: left;
      pointer-events: none;
    }
    @media (prefers-reduced-motion: reduce) {
      [data-endex-reveal] { opacity: 1; transform: none; transition: none; }
      #endex-scroll-progress { display: none; }
    }
  `;
  document.head.appendChild(style);
  const start = () => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progress = document.createElement("div");
    progress.id = "endex-scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
    let ticking = false;
    const update = () => {
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const ratio = max ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    addEventListener("resize", update, { passive: true });
    update();
    if (reduced) return;
    const selectors = [
      "main section", "section", "article",
      ".project-card", ".project", ".portfolio-item",
      ".experience-item", ".skill-card", ".service-card"
    ];
    const targets = [...new Set(document.querySelectorAll(selectors.join(",")))];
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("endex-visible");
        io.unobserve(entry.target);
      }
    }, { threshold: 0.07, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((el, i) => {
      if (el.closest("[aria-hidden='true']")) return;
      // Keep above-the-fold content visible and never interfere with layout.
      if (el.getBoundingClientRect().top < innerHeight * .75) return;
      el.dataset.endexReveal = "";
      el.style.setProperty("--endex-delay", `${Math.min((i % 4) * 75, 225)}ms`);
      io.observe(el);
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();
