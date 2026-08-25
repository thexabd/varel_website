// PARKED — not currently routed.
//
// The folder is named `_contact`, and Next treats a leading underscore as a
// private folder: everything inside is excluded from routing, so /contact no
// longer exists. The page itself is left intact rather than commented out so it
// keeps type-checking and cannot rot while it is parked.
//
// To bring it back: rename this folder to `contact` and restore the two call
// sites marked "contact us is parked" in components/SiteNav.tsx and
// app/about/page.tsx.

import type { Metadata } from "next";

import { CONTACT_EMAIL, ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Stockists, press, or a question about what we're making — get in touch with Varel.",
};

const CHANNELS = [
  { label: "Email", text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Instagram", text: "@varel.club", href: "https://instagram.com" },
  { label: "Press", text: "press@varel.co", href: "mailto:press@varel.co" },
] as const;

export default function ContactPage() {
  return (
    <main className="relative z-20 px-[clamp(24px,6vw,80px)] pb-[clamp(70px,12vh,130px)] pt-[clamp(50px,9vh,96px)]">
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-[clamp(20px,3vh,30px)] text-center">
        <p className="f1 text-[10.5px] uppercase tracking-[0.38em] text-glow/85">
          Contact us
        </p>

        <h1 className="f3 font-serif text-[clamp(34px,5.4vw,56px)] font-light leading-[1.15]">
          Say hello.
        </h1>

        <div
          aria-hidden
          className="hr-rule h-px w-[clamp(44px,6vw,68px)] bg-glow/60"
        />

        <p className="f4 max-w-[38ch] text-[clamp(14px,1.5vw,15.5px)] leading-[1.9] text-cream/60 [text-wrap:pretty]">
          Stockists, press, or a question about what we&rsquo;re making &mdash;
          we read everything and reply to most of it.
        </p>

        <ContactForm />

        <dl className="mt-[clamp(26px,4vh,44px)] grid w-full grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-[clamp(20px,4vw,40px)] border-t border-cream/[0.14] pt-[clamp(26px,4vh,40px)] text-left">
          {CHANNELS.map(({ label, text, href }) => (
            <div key={label} className="flex flex-col gap-[7px]">
              <dt className="text-[9.5px] uppercase tracking-[0.24em] text-glow/85">
                {label}
              </dt>
              <dd>
                <a
                  href={href}
                  className="font-serif text-[17px] font-light text-cream transition-colors hover:text-glow"
                >
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}
