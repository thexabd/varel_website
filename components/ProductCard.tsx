import Link from "next/link";

import { Frame } from "@/components/Frame";
import { StageMeter } from "@/components/StageMeter";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * One product on the home page and the products index.
 *
 * There is no price and no add-to-cart because nothing is purchasable: the
 * card's job is to say what the formula is and how far along it is, then hand
 * the reader to the product page.
 */
export function ProductCard({
  product,
  imageClassName,
}: {
  product: Product;
  imageClassName?: string;
}) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      {/* An aspect ratio rather than a height. The still is a standing tube
          on a 3:4 plate, and a fixed height crops it by a different amount at
          every column width — wide enough and `object-cover` takes the cap and
          the base off it. 7:8 keeps the whole tube in frame at any width. */}
      <Frame
        src={product.image}
        className={cn("aspect-[7/8] w-full", imageClassName)}
        alt={product.image ? product.name : `${product.name} — still to come`}
      />

      <div className="mt-6 flex items-baseline justify-between gap-4 lg:mt-7">
        <h3 className="font-serif text-[26px] font-light text-cream transition-colors group-hover:text-glow lg:text-[34px]">
          {product.name}
        </h3>
        <span className="flex-none text-[11px] uppercase tracking-[0.18em] text-glow">
          {product.category}
        </span>
      </div>

      <p className="mb-4 mt-2 text-[13px] leading-[1.7] text-cream/55 lg:text-[14px]">
        {product.summary}
      </p>

      <StageMeter stage={product.stage} />
    </Link>
  );
}
