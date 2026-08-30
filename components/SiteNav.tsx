"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { WaitlistLink } from "@/components/WaitlistLink";
import { Wordmark } from "@/components/Wordmark";
import { INSTAGRAM_HREF, NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteNav() {
  // `trailingSlash: true` means the router reports "/about/", so compare on a
  // normalised path or every link reads as inactive.
  const pathname = usePathname();
  const current = pathname.replace(/(.+)\/$/, "$1");
  const [menuOpen, setMenuOpen] = React.useState(false);

  // A client-side navigation leaves the drawer mounted over the new page.
  // This covers cross-page links; the links themselves also close it, since
  // tapping the current page or an in-page anchor never changes `pathname`.
  React.useEffect(() => setMenuOpen(false), [pathname]);

  // The drawer covers the viewport; letting the page behind it scroll leaves
  // the reader somewhere unexpected when it closes.
  React.useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`);

  return (
    <>
      <header className="relative z-30 border-b border-glow/20">
        <div className="flex items-center justify-between gap-4 px-[clamp(18px,4vw,48px)] py-[clamp(16px,2.6vw,26px)]">
          {/* Left: the link row on desktop, the drawer trigger below it. The
              two sides are `flex-1` so the wordmark sits dead centre however
              wide the rows either side of it happen to be. */}
          <div className="flex flex-1 items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="text-lg leading-none text-cream transition-colors hover:text-glow lg:hidden"
            >
              <span aria-hidden>&#8801;</span>
            </button>

            <nav aria-label="Primary" className="hidden gap-[34px] lg:flex">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={cn(navLinkClass, isActive(href) && activeClass)}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" aria-label="Varel — home" className="flex-none text-glow">
            <Wordmark className="w-[100px] lg:w-[118px]" />
          </Link>

          <div className="flex flex-1 items-center justify-end">
            <WaitlistLink className={navLinkClass}>
              <span className="lg:hidden">Notify</span>
              <span className="hidden lg:inline">Waitlist</span>
            </WaitlistLink>
          </div>
        </div>
      </header>

      {/* The drawer.
          Laid out as a column with the bottom bar on `mt-auto`, so it sits on
          the bottom edge on a tall phone and is pushed down into the scroll on
          a short one — rather than floating mid-screen either way. */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-navy lg:hidden">
          <div className="flex items-center justify-between gap-4 px-[22px] py-[16px]">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex-1 text-left text-xl font-light leading-none text-cream transition-colors hover:text-glow"
            >
              <span aria-hidden>&#10005;</span>
            </button>
            <Wordmark className="w-[100px] flex-none text-glow" />
            <span className="flex-1" />
          </div>

          {/* No rules between the links and no index numerals. Four items do
              not need to be counted, and a rule under each one turned a short
              list into a stack of boxes. Spacing separates them instead. */}
          <nav aria-label="Menu" className="px-[26px] pt-[42px]">
            <ul className="space-y-[26px]">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={cn(
                      "font-serif text-[30px] font-light leading-none text-cream transition-colors hover:text-glow",
                      isActive(href) && "text-glow",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-[54px] px-[26px]">
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-glow">
              Waitlist
            </p>
            <p className="mt-3 max-w-[290px] text-[14px] leading-[1.8] text-cream/60">
              Nothing is for sale yet. The formula is still in the lab.
            </p>
            <WaitlistLink
              onNavigate={() => setMenuOpen(false)}
              className="mt-6 block w-full bg-glow py-[16px] text-center text-[10.5px] uppercase tracking-[0.24em] text-navy transition-colors hover:bg-gold"
            >
              Join the waitlist
            </WaitlistLink>
          </div>

          <div className="mt-auto px-[26px] pb-[30px] pt-[56px]">
            <div className="flex items-center justify-between border-t border-glow/20 pt-6">
              <a
                href={INSTAGRAM_HREF}
                className="flex items-center gap-2.5 text-cream/70 transition-colors hover:text-glow"
              >
                <InstagramMark />
                <span className="text-[10px] uppercase tracking-[0.2em]">
                  Instagram
                </span>
              </a>
              <span className="text-[10px] uppercase tracking-[0.18em] text-cream/35">
                &copy; 2026 Varel
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * The Instagram glyph, drawn rather than imported. `lucide-react` is installed
 * but unused everywhere else, and one 24px icon does not justify pulling an
 * icon library into a client bundle.
 */
function InstagramMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[17px] w-[17px]"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const navLinkClass =
  "border-b border-transparent pb-1 text-[10px] uppercase tracking-[0.18em] text-cream/85 transition-colors hover:text-glow lg:text-[11px] lg:tracking-[0.2em]";

const activeClass = "!border-gold text-cream";
