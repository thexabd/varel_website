"use client";

import { usePathname } from "next/navigation";
import * as React from "react";

/**
 * Adds `.in` to every `.rv` element once it scrolls into view, driving the
 * reveal transitions defined in globals.css.
 *
 * Mounted once in the root layout and re-run on every route change, since a
 * client-side navigation swaps in `.rv` elements that the previous observer
 * never saw.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  React.useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    if (!targets.length) return;

    // On a viewport tall enough to show the whole page there is no scroll to
    // trigger on, and anything below the fold would stay at opacity 0 forever.
    if (document.documentElement.scrollHeight <= window.innerHeight) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }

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

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
