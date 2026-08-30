import { QUOTES } from "@/lib/quotes";
import { cn } from "@/lib/utils";

/**
 * What people have said about the brand, on the home page.
 *
 * Renders nothing at all when `QUOTES` is empty — see the rule at the top of
 * lib/quotes.ts. A social-proof section with placeholder testimonials in it is
 * worse than no section, because the placeholders are indistinguishable from
 * the real thing right up until someone checks.
 *
 * The layout is a zigzag down a 12-column grid rather than a row of quote
 * cards. Three testimonials side by side in equal boxes is the single most
 * recognisable stock-website pattern there is, and this brand's whole argument
 * is that it is not doing the usual thing. Alternating left and right with the
 * right-hand column dropped lets the quotes read one at a time, in sequence,
 * the way you would actually read them.
 */
export function Quotes() {
  if (QUOTES.length === 0) return null;

  const lone = QUOTES.length === 1;

  return (
    <section className="border-t border-glow/20 px-[clamp(22px,4vw,48px)] py-[clamp(56px,9vw,110px)]">
      <div className="max-w-[560px]">
        <p className="eyebrow text-gold">Early reactions</p>
        <h2 className="mt-4 font-serif text-[34px] font-light leading-[1.1] text-cream lg:mt-5 lg:text-[52px]">
          What we&rsquo;ve heard
        </h2>
        <p className="mt-5 text-[14px] leading-[1.9] text-cream/55 lg:text-[15px]">
          Said about the brand, not about the formula &mdash; nobody has used it
          yet.
        </p>
      </div>

      <div
        className={cn(
          // A one-column grid on a phone, twelve columns from `lg`. It has to
          // be a grid at every width, not just at `lg`: `gap-y` is inert on a
          // block container, so stacking the quotes without it butted each
          // one's gold rule up under the previous quote's attribution, where it
          // read as an underline on that person's name rather than as the mark
          // opening the next quote.
          "mt-10 grid gap-y-[clamp(44px,8vw,72px)] lg:mt-[72px]",
          // No column gap from `lg`: the column offsets do the separating, and
          // a gap on top of them pushes the right-hand quotes past the page's
          // right margin.
          "lg:grid-cols-12 lg:items-start lg:gap-y-0",
        )}
      >
        {QUOTES.map((quote, i) => {
          const right = i % 2 === 1;

          return (
            <figure
              key={quote.text}
              className={cn(
                "rv",
                ["", "rv2", "rv3", "rv4"][i % 4],
                lone
                  ? "lg:col-span-8 lg:col-start-1"
                  : [
                      "lg:col-span-6",
                      right
                        ? "lg:col-start-7 lg:mt-[clamp(48px,7vw,120px)]"
                        : "lg:col-start-1",
                      // Every row after the first pulls up under the one above
                      // rather than clearing it, so the cascade keeps stepping
                      // instead of resetting to a new block each pair.
                      i > 1 && "lg:mt-[clamp(40px,5vw,80px)]",
                    ],
              )}
            >
              <div
                aria-hidden
                className="mb-6 h-px w-[44px] bg-gold lg:mb-7"
              />

              <blockquote
                className={cn(
                  "max-w-[46ch] font-serif font-light text-cream [text-wrap:pretty]",
                  lone
                    ? "text-[26px] leading-[1.45] lg:text-[38px]"
                    : "text-[22px] leading-[1.5] lg:text-[30px]",
                )}
              >
                &ldquo;{quote.text}&rdquo;
              </blockquote>

              {/* Both halves are optional: an unattributed quote renders as
                  just the line, with no empty caption row under it. */}
              {(quote.attribution || quote.context) && (
                <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:mt-6">
                  {quote.attribution && (
                    <span className="text-[10px] uppercase tracking-[0.22em] text-glow">
                      {quote.attribution}
                    </span>
                  )}
                  {/* Context is the quiet half beside a name, but it is the
                      whole caption without one — an unattributed quote leaves
                      it as the only thing saying where the words came from. So
                      it takes the attribution's weight when it is standing on
                      its own, rather than sitting at 40% opacity underneath a
                      quote as though something above it had failed to load. */}
                  {quote.context && (
                    <span
                      className={
                        quote.attribution
                          ? "text-[12px] text-cream/40"
                          : "text-[10px] uppercase tracking-[0.22em] text-glow"
                      }
                    >
                      {quote.context}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
