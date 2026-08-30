import Link from "next/link";

import { WaitlistLink } from "@/components/WaitlistLink";

import { Frame } from "@/components/Frame";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, STAGES } from "@/lib/products";
import { cn } from "@/lib/utils";

// How far down the timeline to light up: the furthest any formula has reached.
// Written against the whole list so it still holds when a second one arrives.
const reached = Math.max(...PRODUCTS.map((p) => p.stage));

export default function Page() {
  return (
    <main className="flex flex-col">
      {/* ── Hero ───────────────────────────────────────────────────────────
          The picture is the whole frame; the scrim runs bottom-up on a phone,
          where the copy sits under the image, and left-to-right on desktop,
          where it sits beside it. */}
      <section className="relative flex min-h-[560px] items-end overflow-hidden px-[clamp(22px,4vw,48px)] pb-11 lg:min-h-[740px] lg:items-center lg:pb-0">
        <Frame className="absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,28,63,.94)_12%,rgba(9,28,63,0)_62%)] lg:bg-[linear-gradient(to_right,rgba(9,28,63,.94)_32%,rgba(9,28,63,.1)_78%)]"
        />

        <div className="relative max-w-[700px]">
          <p className="f1 eyebrow text-glow">In formulation · pre-launch</p>

          <h1 className="f2 mt-4 font-serif text-[clamp(40px,11vw,88px)] font-light leading-[1.06] text-cream lg:mt-6 lg:leading-[1.04]">
            A cleanser.
            <br />
            Nothing else yet.
          </h1>

          <div aria-hidden className="hr-rule my-8 h-px w-[60px] bg-gold lg:my-[34px]" />

          <p className="f3 max-w-[440px] text-[14px] leading-[1.8] text-cream/70 lg:text-[16px] lg:leading-[1.9]">
            Nothing ships until the formula earns it. Join the list and
            you&rsquo;ll be first to test it.
          </p>

          <div className="f4 mt-8 flex flex-col gap-3.5 sm:flex-row lg:mt-[38px]">
            <WaitlistLink className={solidCta}>Join the waitlist</WaitlistLink>
            <Link href="/products" className={outlineCta}>
              Follow the formulation
            </Link>
          </div>
        </div>
      </section>

      {/* ── Where we are ───────────────────────────────────────────────── */}
      <section className="border-b border-glow/20">
        <h2 className="sr-only">Where the formulation stands</h2>
        <div className="grid lg:grid-cols-4">
          {STAGES.map((stage, i) => (
            <div
              key={stage.name}
              className={cn(
                "rv border-t border-glow/20 px-[clamp(22px,4vw,40px)] py-8 lg:border-l lg:border-t-0 lg:py-11 lg:first:border-l-0",
                ["", "rv2", "rv3", "rv4"][i],
                i > reached && "opacity-45",
              )}
            >
              <div
                className={cn(
                  "font-serif text-[30px] font-light lg:text-[40px]",
                  i <= reached ? "text-glow" : "text-cream",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mb-2 mt-4 text-[11px] uppercase tracking-[0.2em] text-cream">
                {stage.name}
              </div>
              <p className="text-[13px] leading-[1.8] text-cream/55">{stage.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Now / next / later ──────────────────────────────────────────
          This replaced a two-product showcase. Only one product is real, so the
          section's job is to say how the range grows rather than to queue up
          named arrivals — naming a product before it exists turns it into a
          promise, and an unkept promise costs more than one never made. Next
          and Later are deliberately unnamed and undated. */}
      <section className="px-[clamp(22px,4vw,48px)] py-[clamp(56px,9vw,110px)]">
        <div className="lg:text-center">
          <p className="eyebrow text-gold">In development</p>
          <h2 className="mt-4 font-serif text-[34px] font-light text-cream lg:mt-5 lg:text-[52px]">
            One at a time
          </h2>
        </div>

        <div className="mt-9 grid gap-10 lg:mt-[60px] lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="rv">
            <p className={roadmapLabel}>Now</p>
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                imageClassName="lg:aspect-[4/5]"
              />
            ))}
          </div>

          {/* Centred against the product beside it so the empty half of the
              section reads as composed restraint rather than as a gap. */}
          <div className="rv rv2 flex flex-col justify-center gap-10 lg:border-l lg:border-glow/20 lg:pl-16">
            <div>
              <p className={roadmapLabel}>Next</p>
              <p className="font-serif text-[26px] font-light leading-[1.4] text-cream lg:text-[30px]">
                Whatever earns its way into the lab next.
              </p>
              <p className="mt-3 text-[14px] leading-[1.8] text-cream/55">
                Nothing is confirmed.
              </p>
            </div>

            <div className="border-t border-glow/20 pt-10">
              <p className={roadmapLabel}>Later</p>
              <p className="font-serif text-[26px] font-light leading-[1.4] text-cream lg:text-[30px]">
                Whatever the routine actually needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our position ───────────────────────────────────────────────── */}
      <section className="grid bg-cream lg:grid-cols-2">
        <div className="flex flex-col justify-center px-[clamp(22px,4vw,88px)] py-[clamp(56px,9vw,120px)]">
          <p className="eyebrow text-gold">Our position</p>
          <h2 className="mt-5 font-serif text-[32px] font-light leading-[1.22] text-navy lg:mt-[22px] lg:text-[48px]">
            Cautious is not the same as timid.
          </h2>
          <p className="mb-8 mt-6 max-w-[430px] text-[14px] leading-[1.95] text-navy/70 [text-wrap:pretty] lg:mb-[34px] lg:text-[15px]">
            We could have launched with a formula that was merely good. Instead
            there is a lab, a run of batches, and a list of people waiting to try
            what comes out of it.
          </p>
          <Link
            href="/about"
            className="self-start border-b border-gold pb-[7px] text-[11px] uppercase tracking-[0.24em] text-navy transition-colors hover:text-gold"
          >
            Read our story
          </Link>
        </div>
        <Frame tone="cream" className="min-h-[320px] lg:min-h-[620px]" />
      </section>
    </main>
  );
}

const roadmapLabel =
  "mb-5 text-[10px] uppercase tracking-[0.3em] text-glow lg:text-[10.5px]";

const solidCta =
  "bg-cream px-11 py-4 text-center text-[11px] uppercase tracking-[0.24em] text-navy transition-colors hover:bg-glow";

const outlineCta =
  "border border-gold/55 px-10 py-4 text-center text-[11px] uppercase tracking-[0.24em] text-glow transition-colors hover:border-glow hover:text-cream";
