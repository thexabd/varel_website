import type { Metadata } from "next";
import Link from "next/link";

import { WaitlistLink } from "@/components/WaitlistLink";

import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Ingredients",
  description:
    "What goes in, what stays out, and the working formula of the cleanser while it is still in the lab.",
};

// The four positions the formulation brief actually commits us to, rather than
// four general statements of taste. Each one is a constraint a formulator has
// to work inside, which is the only kind worth printing.
//
// The fragrance rule previously read "No fragrance". The brief specifies one,
// at a fraction of a percent, so the rule now says what is true: a reader with
// reactive skin makes a decision on this line and cannot be left to find out
// from the carton.
const RULES = [
  {
    title: "Sulfate-free, paraben-free",
    body: "Both were settled before a single active was chosen. The surfactant system is sulfate-free outright and nothing in the preservative is a paraben.",
  },
  {
    title: "One fragrance, at a trace",
    body: "A neutral musk at a fraction of a percent, IFRA-compliant. No florals, no woods, no citrus oils, and the common allergens excluded by name.",
  },
  {
    // Numerals, not words: these titles are set in uppercase, and "pH" survives
    // that as "PH". The term belongs in the body copy, where its casing holds.
    title: "Held at 5.0–5.5",
    body: "Skin sits on the acid side of neutral and the formula is held there with it. Where an active wants a concentration that pH cannot carry, the concentration comes down instead.",
  },
  {
    title: "Ratios stay in the lab",
    body: "We publish the list, not the percentages. They keep moving between iterations, and a number we have to walk back is worse than no number at all.",
  },
] as const;

export default function IngredientsPage() {
  return (
    <main className="flex flex-col">
      <section className="max-w-[1000px] px-[clamp(22px,4vw,48px)] pb-[clamp(36px,5vw,64px)] pt-[clamp(52px,9vw,130px)]">
        <p className="f1 eyebrow text-glow">Ingredients</p>
        <h1 className="f2 mt-4 font-serif text-[44px] font-light leading-[1.1] text-cream [text-wrap:pretty] lg:mt-6 lg:text-[72px] lg:leading-[1.08]">
          What goes in, and what stays out.
        </h1>
        <p className="f3 mt-6 max-w-[560px] text-[15px] leading-[1.9] text-cream/70 [text-wrap:pretty] lg:mt-8 lg:text-[17px] lg:leading-[1.95]">
          The brief is written. Below are the six the formula is built around,
          and under them the full list as it will read on the carton. The
          proportions are not settled, so this page names ingredients and no
          percentages. It is updated whenever a batch changes it.
        </p>
      </section>

      <section className="grid border-t border-glow/20 lg:grid-cols-4">
        {RULES.map((rule, i) => (
          <div
            key={rule.title}
            className={`rv ${["", "rv2", "rv3", "rv4"][i]} border-b border-glow/20 px-[clamp(22px,4vw,40px)] py-8 lg:border-b-0 lg:border-l lg:py-11 lg:first:border-l-0`}
          >
            <div className="font-serif text-[30px] font-light text-glow lg:text-[40px]">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h2 className="mb-2 mt-4 text-[11px] uppercase tracking-[0.2em] text-cream">
              {rule.title}
            </h2>
            <p className="text-[13px] leading-[1.8] text-cream/55">{rule.body}</p>
          </div>
        ))}
      </section>

      <section className="bg-cream px-[clamp(22px,4vw,48px)] py-[clamp(48px,8vw,100px)]">
        <p className="eyebrow text-gold">Working formula</p>
        <h2 className="mt-4 font-serif text-[32px] font-light text-navy lg:mt-5 lg:text-[44px]">
          As it stands today
        </h2>

        {/* Six named, then the whole list underneath in label order. Naming a
            subset is only honest if the rest is still published, so the two
            always ship together: the short list is the argument, the run of
            INCI names is the record. */}
        <div className="mt-9 max-w-[1000px] lg:mt-12">
          {PRODUCTS.map((product) => (
            <div key={product.slug}>
              <div className="flex items-baseline justify-between gap-5">
                <Link
                  href={`/products/${product.slug}`}
                  className="font-serif text-[24px] font-light text-navy transition-colors hover:text-gold lg:text-[28px]"
                >
                  {product.name}
                </Link>
                <p className="flex-none text-[10.5px] uppercase tracking-[0.2em] text-gold">
                  {product.spec}
                </p>
              </div>

              <dl className="mt-7 lg:mt-9">
                {product.keyIngredients.map((ingredient) => (
                  <div
                    key={ingredient.name}
                    className="border-t border-navy/15 py-6 last:border-b lg:flex lg:gap-12 lg:py-8"
                  >
                    <dt className="font-serif text-[19px] font-light leading-[1.35] text-navy lg:w-[320px] lg:flex-none lg:text-[21px]">
                      {ingredient.name}
                    </dt>
                    <dd className="mt-2.5 text-[14px] leading-[1.9] text-navy/60 [text-wrap:pretty] lg:mt-0 lg:text-[15px]">
                      {ingredient.role}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8 max-w-[820px] text-[12px] leading-[1.95] text-navy/45 [text-wrap:pretty] lg:mt-10 lg:text-[12.5px]">
                <span className="mr-2 text-[10px] uppercase tracking-[0.2em] text-navy/60">
                  Everything in it
                </span>
                {product.ingredients}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[clamp(22px,4vw,48px)] py-[clamp(46px,8vw,100px)] text-center">
        <p className="mx-auto mb-7 max-w-[560px] font-serif text-[24px] font-light leading-[1.6] text-cream lg:text-[28px]">
          The list changes when the formula does. The waitlist hears about it
          first.
        </p>
        <WaitlistLink className="inline-block bg-cream px-11 py-4 text-[11px] uppercase tracking-[0.24em] text-navy transition-colors hover:bg-glow">
          Join the waitlist
        </WaitlistLink>
      </section>
    </main>
  );
}
