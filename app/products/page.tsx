import type { Metadata } from "next";
import Link from "next/link";

import { WaitlistLink } from "@/components/WaitlistLink";

import { ProductGrid } from "@/components/ProductGrid";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "One product, still in formulation. Nothing here can be bought yet — the product page shows exactly where the formula stands.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col">
      <div className="px-[clamp(22px,4vw,48px)] pb-10 pt-[clamp(44px,7vw,92px)] lg:text-center">
        <p className="f1 eyebrow text-gold">Products</p>
        <h1 className="f2 mb-4 mt-4 font-serif text-[42px] font-light text-cream lg:mt-5 lg:text-[64px]">
          In the lab
        </h1>
        <p className="f3 max-w-[460px] text-[14px] leading-[1.8] text-cream/60 lg:mx-auto lg:text-[15px] lg:leading-[1.9]">
          Nothing here can be bought yet. The product page shows exactly where
          the formula stands.
        </p>
      </div>

      <ProductGrid products={PRODUCTS} />

      <section className="bg-cream px-[clamp(22px,4vw,48px)] py-[clamp(52px,7vw,80px)] text-center">
        <p className="mx-auto mb-7 max-w-[560px] font-serif text-[24px] font-light leading-[1.6] text-navy lg:text-[28px]">
          When a batch is ready to leave the lab, the waitlist tries it before
          anyone can buy it.
        </p>
        <WaitlistLink className="inline-block bg-navy px-11 py-4 text-[11px] uppercase tracking-[0.24em] text-cream transition-colors hover:bg-navy-700">
          Join the waitlist
        </WaitlistLink>
      </section>
    </main>
  );
}
