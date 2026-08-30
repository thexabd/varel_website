"use client";

import * as React from "react";

import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const ALL = "All";

/**
 * The products index.
 *
 * The category tabs size themselves to what actually exists: with a single
 * product there is nothing to filter, so they stay out of the page entirely
 * rather than offering a control that can only ever return the same one card.
 * Add a product in a second category and they come back on their own.
 *
 * The design also drew a "Sort — furthest along" control. That waits on a range
 * long enough for sorting to change anything.
 */
export function ProductGrid({ products }: { products: readonly Product[] }) {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const showFilters = categories.length > 1;

  const [filter, setFilter] = React.useState<string>(ALL);
  const active = showFilters ? filter : ALL;
  const shown = products.filter((p) => active === ALL || p.category === active);

  return (
    <>
      {showFilters && (
        <div className="flex gap-7 border-b border-glow/20 px-[clamp(22px,4vw,48px)] pb-6">
          {[ALL, ...categories].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active === f}
              className={cn(
                "border-b pb-[5px] text-[10px] uppercase tracking-[0.18em] transition-colors lg:text-[11px] lg:tracking-[0.2em]",
                active === f
                  ? "border-gold text-cream"
                  : "border-transparent text-cream/50 hover:text-cream",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {/* The hairline between cells is the grid's own background showing
          through a 1px gap — the design's divider, without a border on each
          card that would double up where they meet. */}
      <div
        className={cn(
          "grid gap-px border-t border-glow/20 bg-glow/20",
          shown.length > 1 && "lg:grid-cols-2",
        )}
      >
        {shown.map((product) => (
          <div
            key={product.slug}
            className="bg-navy px-[clamp(22px,4vw,48px)] py-[clamp(36px,5vw,48px)] pb-[clamp(44px,6vw,60px)]"
          >
            {/* A lone card would otherwise stretch the full width of the page
                and turn one product into a billboard. Capped and centred until
                there is a second column to share the row with. */}
            <div className={cn(shown.length === 1 && "mx-auto max-w-[720px]")}>
              <ProductCard product={product} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
