"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import "lenis/dist/lenis.css";

// Same feel as the reference site (huurbaken-website.vercel.app, Lenis 1.3.30):
// a 1.15s exponential ease-out on every wheel gesture, slightly faster touch.
// Lenis turns itself off for visitors who prefer reduced motion (respectReducedMotion).
const options: LenisOptions = {
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.5,
  autoRaf: true,
};

// Next's <Link> jumps to "#section" itself before Lenis sees the click, which
// skips the eased animation. Intercept same-page anchor clicks first (capture
// phase) and let Lenis glide there; Lenis honours each section's scroll-margin-top.
function AnchorLinks() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;

      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;

      const id = decodeURIComponent(url.hash.slice(1));
      const el = id === "top" ? null : document.getElementById(id);
      if (id !== "top" && !el) return;

      // Next's <Link> skips its own navigation for prevented clicks; other
      // onClick handlers (e.g. closing the mobile menu) still run.
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(history.state, "", url.hash);

      // Measure one frame later, after React has applied the click's state
      // changes (the mobile menu collapsing shifts everything below it).
      // Use the live scrollY rather than Lenis's cached position.
      requestAnimationFrame(() => {
        const top = el
          ? el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
          : 0;
        lenis.scrollTo(top, { immediate: lenis.prefersReducedMotion });
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);

  return null;
}

const SmoothScroll = ({ children }: { children: ReactNode }) => {
  return (
    <ReactLenis root options={options}>
      <AnchorLinks />
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
