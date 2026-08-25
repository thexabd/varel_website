"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  // contact us is parked — see app/_contact/page.tsx
  // { href: "/contact", label: "Contact us" },
] as const;

export function SiteNav() {
  // `trailingSlash: true` means the router reports "/about/", so compare on a
  // normalised path or every link reads as inactive.
  const pathname = usePathname();
  const current = pathname.replace(/(.+)\/$/, "$1");

  return (
    <nav className="relative z-30 flex items-center justify-between gap-4 px-[clamp(16px,5vw,72px)] py-[clamp(18px,3vh,28px)] sm:gap-5">
      <Link href="/" className="flex flex-none items-center" aria-label="Varel — home">
        <img
          src="/varel-wordmark.png"
          alt="Varel"
          width={737}
          height={118}
          className="block h-[clamp(15px,1.7vw,19px)] w-auto opacity-95 max-[359px]:h-[13px]"
        />
      </Link>

      {/* Tracking and gaps tighten in two steps below `sm` so the three links
          keep sharing a row with the wordmark down to a 320px viewport, the way
          they do on desktop, instead of wrapping underneath it. `nowrap` is the
          guard that matters: without it the labels break mid-phrase ("ABOUT /
          US") long before the row itself runs out of width. */}
      <div className="flex items-center gap-[clamp(14px,3.4vw,40px)] whitespace-nowrap text-[clamp(9px,1.05vw,10.5px)] uppercase tracking-[0.18em] max-[359px]:gap-3 max-[359px]:tracking-[0.12em] sm:tracking-[0.26em]">
        {LINKS.map(({ href, label }) => {
          const active = current === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "border-b pb-[5px] transition-colors [transition-duration:350ms] hover:text-cream",
                active
                  ? "border-gold/60 text-glow"
                  : "border-transparent text-cream/50",
              )}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
