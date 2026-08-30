import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Stockists, press, the test panel, or a question about what we're making — get in touch with Varel.",
};

// Only channels that actually exist. A separate press@varel.co was listed here
// and in the footer, on a domain the brand does not own — press enquiries sent
// there would have bounced into nothing. Press is covered by the address below
// until there is a real mailbox to route it to.
//
// TODO: general contact runs through a personal Gmail. A branded mailbox would
// read better on a launched site; it needs a domain first.
const CHANNELS = [
  { label: "Email", text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  {
    label: "Instagram",
    text: `@${INSTAGRAM_HANDLE}`,
    href: INSTAGRAM_HREF,
  },
] as const;

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      <section className="max-w-[1000px] px-[clamp(22px,4vw,48px)] pb-[clamp(32px,5vw,56px)] pt-[clamp(52px,9vw,130px)]">
        <p className="f1 eyebrow text-glow">Contact</p>
        <h1 className="f2 mt-4 font-serif text-[44px] font-light leading-[1.1] text-cream lg:mt-6 lg:text-[72px] lg:leading-[1.08]">
          Reach the lab.
        </h1>
        <p className="f3 mt-6 max-w-[520px] text-[15px] leading-[1.9] text-cream/70 [text-wrap:pretty] lg:mt-8 lg:text-[17px] lg:leading-[1.95]">
          Stockists, press, or an application for the wear panel &mdash; we read
          everything.
        </p>
      </section>

      {/* The two columns are sized to their contents and pushed left together,
          rather than being a 1fr and a fixed 320px that a wide screen pulls to
          opposite edges. The empty space then sits in one piece to the right of
          the pair, which reads as composition; split down the middle of them it
          read as a form and a phone book that had drifted apart. */}
      <section className="grid gap-10 border-t border-glow/20 px-[clamp(22px,4vw,48px)] py-[clamp(40px,6vw,80px)] lg:grid-cols-[minmax(0,480px)_minmax(0,240px)] lg:justify-start lg:gap-[clamp(56px,8vw,120px)]">
        {/* The site is a static export with no server, so this composes a
            mailto rather than posting anywhere — see ContactForm. */}
        <ContactForm />

        <dl className="space-y-7">
          {CHANNELS.map(({ label, text, href }) => (
            <div key={label}>
              <dt className="text-[11px] uppercase tracking-[0.22em] text-glow">
                {label}
              </dt>
              <dd className="mt-2">
                <a
                  href={href}
                  className="font-serif text-[20px] font-light text-cream transition-colors hover:text-glow"
                >
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
