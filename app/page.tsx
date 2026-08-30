import Link from "next/link";

import { WaitlistLink } from "@/components/WaitlistLink";

import { Frame } from "@/components/Frame";
import { ProductCard } from "@/components/ProductCard";
import { Quotes } from "@/components/Quotes";
import { cta } from "@/lib/cta";
import { PRODUCTS, STAGES } from "@/lib/products";
import { cn } from "@/lib/utils";

// How far down the timeline to light up: the furthest any formula has reached.
// Written against the whole list so it still holds when a second one arrives.
const reached = Math.max(...PRODUCTS.map((p) => p.stage));

export default function Page() {
  return (
    <main className="flex flex-col">
      {/* ── Hero ───────────────────────────────────────────────────────────
          A split rather than copy laid over a full-bleed picture. The still is
          a portrait plate with the tube standing dead centre, so stretching it
          behind the headline would have put the type across the product and
          cropped the tube at both ends to do it. Given its own column it stays
          whole, and the headline gets a clean navy field to sit in.

          The scrim only has to dissolve the edge where the two meet: upward
          from the bottom on a phone, where the copy sits under the image, and
          leftward on desktop, where it sits beside it. */}
      <section className="relative lg:grid lg:min-h-[740px] lg:grid-cols-[1.08fr_0.92fr]">
        {/* Tall enough on a phone to stay a portrait-ish box. A short
            letterbox strip across the top took a standing tube shot and cropped
            it to a band of tube, which is neither the product nor a detail.
            `svh` rather than `vh`: the small-viewport unit does not change when
            the mobile URL bar collapses, so the hero cannot resize under the
            reader mid-scroll. */}
        <div className="relative h-[clamp(340px,50svh,440px)] lg:order-2 lg:h-auto lg:min-h-[740px]">
          <Frame
            src="/the-cleanser.jpg"
            alt="The Cleanser, a navy tube with a gold band, standing on a dark plate"
            className="absolute inset-0"
            // Cropped in, deliberately. The same still carries the product
            // card further down the page, and shown at the same distance twice
            // it reads as one picture used twice rather than as a composition.
            // Here the frame is tighter and sits lower — the cap runs off the
            // top, the gold band lands about where the buttons do; there it is
            // the whole tube standing on its plate. The band is the only gold
            // in the photograph and the only thing tying it to the palette, so
            // any crop that loses it is the wrong crop however good it looks —
            // and on a phone that means anchoring to the bottom of the plate,
            // which lifts the band clear of the scrim that dissolves the image
            // into the copy beneath it. Any higher and the scrim greys it out.
            imgClassName="scale-[1.12] object-bottom lg:object-[center_66%]"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[32%] bg-[linear-gradient(to_top,#091C3F_10%,rgba(9,28,63,0))] lg:inset-y-0 lg:right-auto lg:h-full lg:w-[34%] lg:bg-[linear-gradient(to_right,#091C3F_6%,rgba(9,28,63,0))]"
          />
        </div>

        {/* The asymmetry the layout is built on: the copy column carries a
            deep left inset on desktop, so the headline starts well inside the
            page rather than against its edge. */}
        <div className="relative flex flex-col justify-center px-[clamp(22px,4vw,48px)] pb-[clamp(44px,7vw,80px)] pt-[clamp(28px,5vw,44px)] lg:order-1 lg:py-[clamp(64px,8vw,110px)] lg:pl-[clamp(48px,7vw,112px)] lg:pr-[clamp(32px,4vw,64px)]">
          <div className="max-w-[560px]">
            <p className="f1 eyebrow text-glow">In formulation · pre-launch</p>

            <h1 className="f2 mt-4 font-serif text-[clamp(40px,10vw,80px)] font-light leading-[1.06] text-cream lg:mt-6 lg:leading-[1.04]">
              A cleanser.
              <br />
              Nothing else yet.
            </h1>

            <div aria-hidden className="hr-rule my-8 h-px w-[60px] bg-gold lg:my-[34px]" />

            <p className="f3 max-w-[440px] text-[14px] leading-[1.8] text-cream/70 lg:text-[16px] lg:leading-[1.9]">
              Nothing ships until the formula earns it. Join the list and
              you&rsquo;ll be first to know when it is launched.
            </p>

            <div className="f4 mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap lg:mt-[38px]">
              <WaitlistLink className={cta()}>Join the waitlist</WaitlistLink>
              <Link href="/products" className={cta({ variant: "outline" })}>
                Follow the formulation
              </Link>
            </div>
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
        {/* The header sits on the same two columns as the content beneath it,
            so the section reads as one grid rather than as a centred title
            floating above an off-centre body. */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow text-gold">In development</p>
            <h2 className="mt-4 font-serif text-[34px] font-light leading-[1.1] text-cream lg:mt-5 lg:text-[52px]">
              One at a time
            </h2>
          </div>
          <p className="max-w-[380px] text-[14px] leading-[1.9] text-cream/55 lg:pb-2">
            A range is the result of finishing things, not a plan to. This is
            the whole of it today.
          </p>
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
            We could have launched with a formula that was merely good. Instead there is a lab, a run of batches, and a list of people waiting for what comes out of it.
          </p>
          <Link
            href="/about"
            className="self-start border-b border-gold pb-[7px] text-[11px] uppercase tracking-[0.24em] text-navy transition-colors hover:text-gold active:translate-y-px"
          >
            Read our story
          </Link>
        </div>
        {/* The gel itself, opposite the cream copy panel. The still is a very
            tall portrait and this cell is close to square, so the default
            centre crop is what we want here: it lands on the pour meeting the
            pool, which is where the gold actually is. `tone="cream"` stays as
            the fallback tint — if the image ever fails to load, the cell goes
            back to matching the section it sits in rather than punching a navy
            hole in a cream band. */}
        <Frame
          src="/gel.jpg"
          alt="Gel, poured and catching the light"
          tone="cream"
          className="min-h-[320px] lg:min-h-[620px]"
        />
      </section>

      {/* Last beat before the footer, so the reader meets other people's words
          on the way to the signup that sits in it. Renders nothing until there
          are real quotes to carry — see lib/quotes.ts. */}
      <Quotes />
    </main>
  );
}

const roadmapLabel =
  "mb-5 text-[10px] uppercase tracking-[0.3em] text-glow lg:text-[10.5px]";
