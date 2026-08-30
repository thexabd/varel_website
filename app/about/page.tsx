import type { Metadata } from "next";

import { Frame } from "@/components/Frame";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "About",
  description:
    "Varel began with one question: how little can a formula contain and still do everything it promises?",
};

// TODO: brand sign-off. The design carried batch counts, a month count and a
// city; none are confirmed. A stat bar is a claim of precision, so it is all or
// nothing: three em dashes beside a lone figure read as a counter that failed to
// load, not as a placeholder. Fill every `value` in and the bar returns on its
// own — leave any of them null and it stays out of the page.
const FIGURES: readonly { value: string | null; label: string }[] = [
  { value: null, label: "Batches so far" },
  { value: null, label: "Ingredients max" },
  { value: null, label: "Months in lab" },
  { value: "0", label: "Products for sale" },
];

const figuresReady = FIGURES.every((f) => f.value !== null);

export default function AboutPage() {
  return (
    <main className="flex flex-col">
      <section className="max-w-[1000px] px-[clamp(22px,4vw,48px)] pb-[clamp(44px,7vw,90px)] pt-[clamp(52px,9vw,130px)]">
        <p className="f1 eyebrow text-glow">About</p>
        <h1 className="f2 mt-4 font-serif text-[44px] font-light leading-[1.1] text-cream [text-wrap:pretty] lg:mt-6 lg:text-[80px] lg:leading-[1.08]">
          Cautious is not the same as timid.
        </h1>
        <p className="f3 mt-6 max-w-[560px] text-[15px] leading-[1.9] text-cream/70 [text-wrap:pretty] lg:mt-8 lg:text-[17px] lg:leading-[1.95]">
          Varel began with one question: how little can a formula contain and
          still do everything it promises?
        </p>
      </section>

      <Frame className="h-[420px] lg:h-[640px]" />

      <section className="bg-cream px-[clamp(22px,4vw,48px)] py-[clamp(48px,8vw,110px)]">
        <div className="mx-auto grid max-w-[1180px] gap-8 lg:grid-cols-2 lg:gap-[88px]">
          <p className="rv font-serif text-[24px] font-light leading-[1.6] text-navy [text-wrap:pretty] lg:text-[34px] lg:leading-[1.5]">
            We could have launched with a formula that was merely good. We chose
            the slower answer.
          </p>
          <div className="rv rv2 space-y-5 text-[14px] leading-[1.95] text-navy/70 lg:text-[15px]">
            <p>
              Everything is still in formulation. There is no inventory, no
              warehouse, no pre-order. What exists is a lab, a run of batches,
              and a list of people waiting to try what comes out of it.
            </p>
            <p>
              When a batch clears stability and the wear panel, the list tries it
              first. Only after that does anything go on sale — and only in the
              size we think is right.
            </p>
          </div>
        </div>

        {/* The hairline grid is the container's background showing through a
            1px gap between cells, so the rule never doubles at a join. */}
        {figuresReady && (
          <dl className="mx-auto mt-[clamp(40px,6vw,80px)] grid max-w-[1180px] grid-cols-2 gap-px bg-navy/15 lg:grid-cols-4">
            {FIGURES.map(({ value, label }) => (
              <div key={label} className="bg-cream py-7 text-center lg:py-10">
                {/* Lining, tabular figures: Cormorant's default zero at this
                    size is easily read as a capital O. */}
                <dd className="font-serif text-[34px] font-light text-navy [font-variant-numeric:lining-nums_tabular-nums] lg:text-[52px]">
                  {value}
                </dd>
                <dt className="mt-2 text-[10.5px] uppercase tracking-[0.2em] text-navy/50 lg:tracking-[0.22em]">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section
        data-waitlist-inline
        className="px-[clamp(22px,4vw,48px)] py-[clamp(46px,8vw,100px)] text-center"
      >
        <h2 className="font-serif text-[32px] font-light text-cream lg:text-[46px]">
          Be there first
        </h2>
        <p className="mx-auto mb-8 mt-3 max-w-[420px] text-[14px] leading-[1.8] text-cream/60 lg:mb-9 lg:text-[15px] lg:leading-[1.9]">
          Occasional letters from the lab. No launch noise until there is a
          launch.
        </p>
        <WaitlistForm className="mx-auto max-w-[420px] text-left" />
      </section>
    </main>
  );
}
