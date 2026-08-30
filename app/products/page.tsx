import type { Metadata } from "next";

import { WaitlistLink } from "@/components/WaitlistLink";

import { ProductGrid } from "@/components/ProductGrid";
import { cta } from "@/lib/cta";
import { PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description:
    "One product, still in formulation. Nothing here can be bought yet — the product page shows exactly where the formula stands.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col">
      {/* Left-aligned, like About and Ingredients. This was the one interior
          hero set centre, which left the reader's eye starting in a different
          place on this page than on the two either side of it in the nav. */}
      <div className="max-w-[1000px] px-[clamp(22px,4vw,48px)] pb-10 pt-[clamp(44px,7vw,92px)]">
        <p className="f1 eyebrow text-gold">Products</p>
        <h1 className="f2 mb-4 mt-4 font-serif text-[42px] font-light leading-[1.1] text-cream lg:mt-5 lg:text-[64px] lg:leading-[1.08]">
          In the lab
        </h1>
        <p className="f3 max-w-[460px] text-[14px] leading-[1.8] text-cream/60 lg:text-[15px] lg:leading-[1.9]">
          Nothing here can be bought yet. The product page shows exactly where
          the formula stands.
        </p>
      </div>

      <ProductGrid products={PRODUCTS} />

      <section className="bg-cream px-[clamp(22px,4vw,48px)] py-[clamp(52px,7vw,80px)]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-[560px] font-serif text-[24px] font-light leading-[1.6] text-navy [text-wrap:pretty] lg:text-[30px]">
            When a batch is ready to leave the lab, the waitlist gets it before anyone else can buy it.
          </p>
          <WaitlistLink
            className={cn(
              cta({ surface: "cream" }),
              "flex-none self-start lg:self-end",
            )}
          >
            Join the waitlist
          </WaitlistLink>
        </div>
      </section>
    </main>
  );
}
