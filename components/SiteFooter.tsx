import Link from "next/link";

import { WaitlistForm } from "@/components/WaitlistForm";
import { Wordmark } from "@/components/Wordmark";
import { CONTACT_EMAIL, INSTAGRAM_HREF, NAV_LINKS, TAGLINE } from "@/lib/site";

// The design's "Follow along" column listed a formulation log, a test panel,
// Privacy and Terms. None of those exist yet, so the column carries only
// destinations that actually resolve — dead links read worse than a short list.
// Press was dropped for the same reason: it pointed at a domain the brand does
// not own. See app/contact/page.tsx.
const ELSEWHERE = [
  { label: "Instagram", href: INSTAGRAM_HREF },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-glow/20 px-[clamp(22px,4vw,48px)] pb-10 pt-[clamp(48px,7vw,88px)]">
      <div className="flex flex-col gap-[clamp(36px,5vw,64px)] border-b border-glow/20 pb-[clamp(36px,5vw,60px)] lg:flex-row lg:justify-between">
        <div className="max-w-[330px]">
          <Wordmark className="w-[100px] text-glow lg:w-[118px]" />
          <p className="mt-6 text-[13px] leading-[1.9] text-cream/50">{TAGLINE}</p>
        </div>

        <nav aria-label="Footer" className="flex gap-[clamp(40px,7vw,80px)]">
          <div>
            <p className={columnHeadingClass}>Explore</p>
            <ul className="space-y-1 text-[13px] leading-[2.4] text-cream/60">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-glow">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={columnHeadingClass}>Follow along</p>
            <ul className="space-y-1 text-[13px] leading-[2.4] text-cream/60">
              {ELSEWHERE.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="transition-colors hover:text-glow">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Every "Join the waitlist" CTA on the site comes here, so the form has
            to exist on every route — which is exactly what a footer is. The
            marker lets a page carrying its own signup suppress this one on
            mobile, where the two would otherwise stack (see globals.css). */}
        <div data-waitlist-footer className="w-full max-w-[320px]">
          <p className={columnHeadingClass}>Waitlist</p>
          <p className="mb-5 text-[13px] leading-[1.9] text-cream/50">
            Occasional letters from the lab. Nothing else.
          </p>
          {/* The id sits on the form itself, not the column: anchoring to the
              column landed the reader on the heading with the field still
              below the fold. */}
          <div id="waitlist" className="scroll-mt-16">
            <WaitlistForm />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-4 pt-7 text-[11px] tracking-[0.14em] text-cream/40">
        <span>&copy; 2026 Varel</span>
        <span>In formulation</span>
      </div>
    </footer>
  );
}

const columnHeadingClass =
  "mb-3.5 text-[11px] uppercase tracking-[0.22em] text-glow";
