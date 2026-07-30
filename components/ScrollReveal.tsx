"use client";

import * as React from "react";

/**
 * Adds `.in` to every `.rv` element once it scrolls into view, driving the
 * reveal transitions defined in globals.css. Mounted once per page.
 */
export function ScrollReveal() {
  React.useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".rv");
    if (!targets.length) return;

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
  }, []);

  return null;
}
