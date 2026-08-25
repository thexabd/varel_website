"use client";

import { usePathname } from "next/navigation";

/**
 * The fixed-height atmosphere behind the top of every page: the product shot
 * fading up out of the navy, a gold bloom breathing behind it, and a gradient
 * that returns the page to flat navy before the content starts.
 *
 * One viewport tall and absolutely positioned, so it scrolls away rather than
 * following the reader down the page.
 *
 * Written with inline styles rather than Tailwind arbitrary values: the masks
 * and multi-stop gradients are unreadable once escaped into class names.
 */
export function Backdrop() {
  // The home hero is a short centred column that sits over the darkest band of
  // the gradient, so it can carry the shot at full strength. About and Contact
  // run body copy straight across the bright middle of it, which on a phone —
  // where the shot is barely cropped — leaves grey text on lit glass. Those
  // pages get an extra scrim.
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[100svh] overflow-hidden"
    >
      {/* Product shot, feathered into the ground with a radial mask so it has
          no visible edges. Styled in globals.css — the crop has to change with
          the viewport, which inline styles cannot express. */}
      <div className="backdrop-shot" />

      {/* Gold bloom behind the wordmark. The keyframes restate the centring
          transform and the opacity, so these classes only take effect when
          reduced motion switches the animation off. */}
      <div
        className="breathe absolute left-1/2 top-[34%] aspect-square w-[min(70vmin,620px)] -translate-x-1/2 -translate-y-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(232,201,122,.1) 0%, rgba(232,201,122,.03) 40%, rgba(232,201,122,0) 66%)",
        }}
      />

      {/* Settles everything back to solid navy by the bottom of the viewport. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(9,28,63,.55) 0%, rgba(9,28,63,.25) 26%, rgba(9,28,63,.5) 62%, rgba(9,28,63,.92) 88%, #091C3F 100%)",
        }}
      />

      {!isHome && <div className="absolute inset-0 bg-navy/55" />}
    </div>
  );
}
