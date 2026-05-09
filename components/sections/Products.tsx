"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "VAREL Signature SPF 50",
    subtitle: "Broad Spectrum UV Defense",
    price: "$48",
    size: "50g",
    tags: ["All Skin Types", "Reef Safe", "Non-Greasy"],
    rating: 4.9,
    reviews: 1284,
    featured: true,
  },
  {
    id: 2,
    name: "VAREL Daily Glow SPF 30",
    subtitle: "Tinted Mineral Veil",
    price: "$42",
    size: "40g",
    tags: ["Sensitive Skin", "Tinted", "Mineral"],
    rating: 4.8,
    reviews: 892,
  },
  {
    id: 3,
    name: "VAREL After-Sun Elixir",
    subtitle: "Calming Repair Serum",
    price: "$56",
    size: "30ml",
    tags: ["All Skin Types", "Hydrating", "Vitamin E"],
    rating: 4.9,
    reviews: 643,
  },
];

export function Products() {
  return (
    <section
      id="products"
      className="relative overflow-hidden bg-cream py-28 md:py-36"
    >
      {/* decorative gold ring */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full border border-gold/20" />
      <div className="absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full border border-gold/10" />

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold-600">
            The Collection
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-medium text-navy tracking-tight">
            Sun-care, <span className="italic gold-text">refined.</span>
          </h2>
          <p className="mt-6 text-navy/60 leading-relaxed">
            Three quiet rituals — engineered with broad-spectrum protection,
            crafted with restraint.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {products.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_8px_30px_-15px_rgba(27,40,85,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_50px_-20px_rgba(27,40,85,0.3)]"
            >
              {product.featured && (
                <span className="absolute right-5 top-5 z-10 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-900">
                  Bestseller
                </span>
              )}

              <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-cream-100 to-cream-200">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,97,0.18),transparent_60%)]" />
                <Image
                  src="/images/product.png"
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                  priority={idx === 0}
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-navy/50">
                    {product.rating} · {product.reviews.toLocaleString()} reviews
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-navy">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm italic text-navy/60">
                  {product.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-navy/15 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-navy/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-navy/10 pt-5">
                  <div>
                    <p className="font-serif text-3xl font-medium text-navy">
                      {product.price}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-navy/40">
                      {product.size}
                    </p>
                  </div>
                  <Button className="rounded-full bg-navy text-cream hover:bg-navy-700 px-5 h-11">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Add
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
