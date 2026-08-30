"use client";

import { usePathname } from "next/navigation";
import * as React from "react";

declare global {
  interface Window {
    /** Armed by the bootstrap script in the root layout. */
    __rvSafety?: number;
  }
}

/**
 * Adds `.in` to every `.rv` element once it scrolls into view, driving the
 * reveal transitions defined in globals.css.
 *
 * Reveal is a progressive enhancement, and the failure mode matters more than
 * the animation: an element that is never observed keeps `opacity: 0` forever,
 * so a miss here does not degrade the page, it erases it. Three guards:
 *
 *  - Nodes added after mount are picked up. A hot-module swap in development
 *    replaces whole sections; the original observer knows nothing about the new
 *    nodes and they would stay invisible until a hard reload.
 *  - A page shorter than the viewport has no scroll to trigger on, so
 *    everything below the fold is revealed outright.
 *  - The layout's bootstrap script arms a timer that un-hides everything if
 *    this component never mounts (bundle blocked, hydration failed). Mounting
 *    disarms it.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  React.useEffect(() => {
    window.clearTimeout(window.__rvSafety);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    const sweep = () => {
      const targets =
        document.querySelectorAll<HTMLElement>(".rv:not(.in)");
      if (!targets.length) return;

      if (document.documentElement.scrollHeight <= window.innerHeight) {
        targets.forEach((el) => el.classList.add("in"));
        return;
      }
      targets.forEach((el) => io.observe(el));
    };

    sweep();

    // Only `childList` — `sweep` adds a class, which is an attribute mutation,
    // so this cannot retrigger itself.
    const mo = new MutationObserver(sweep);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
