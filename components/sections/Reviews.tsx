"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Amelia R.",
    location: "Lisbon",
    quote:
      "It vanishes into skin like a serum, but I've spent entire days on the water without a hint of pink. This is the only sunscreen on my shelf now.",
    rating: 5,
  },
  {
    name: "Jude K.",
    location: "Brooklyn",
    quote:
      "I've tried every prestige SPF. VAREL is the first that actually feels like skincare — no white cast, no scent, just a quiet glow.",
    rating: 5,
  },
  {
    name: "Sienna M.",
    location: "Sydney",
    quote:
      "My dermatologist recommended this for my rosacea. Three months in and my barrier has never looked better. Worth every cent.",
    rating: 5,
  },
  {
    name: "Theo L.",
    location: "Marseille",
    quote:
      "Packaging belongs in a museum. The formula belongs in your bag. I keep one at home, one in the car, one at the studio.",
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-cream-100 py-28 md:py-36"
    >
      {/* Decorative gold script */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 text-center font-serif text-[14rem] italic leading-none text-gold/[0.06] select-none"
      >
        Adored
      </div>

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold-600">
            Loved Worldwide
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-medium text-navy tracking-tight">
            Letters from <span className="italic gold-text">our wearers.</span>
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 text-navy/70">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-sm">
              4.9 average · 12,400+ verified reviews
            </span>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, idx) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group relative rounded-2xl border border-navy/10 bg-white p-10 shadow-[0_4px_20px_-10px_rgba(27,40,85,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(27,40,85,0.25)]"
            >
              <Quote
                className="absolute right-8 top-8 h-10 w-10 text-gold/30"
                strokeWidth={1}
              />

              <div className="mb-5 flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>

              <blockquote className="font-serif text-xl md:text-2xl font-light italic leading-relaxed text-navy">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-navy/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold font-serif text-lg font-medium">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif text-base font-medium text-navy">
                    {review.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-navy/50">
                    {review.location} · Verified
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
