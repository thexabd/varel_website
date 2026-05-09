"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Droplet, FlaskConical, Sparkles } from "lucide-react";

const steps = [
  {
    icon: FlaskConical,
    label: "Step 01",
    title: "Sourced",
    body: "Hand-selected mineral filters and botanicals from sustainable partners across the Mediterranean.",
  },
  {
    icon: Droplet,
    label: "Step 02",
    title: "Formulated",
    body: "Cold-blended in small batches to preserve potency — never tested on animals, always on dermatologists.",
  },
  {
    icon: Sparkles,
    label: "Step 03",
    title: "Bottled",
    body: "Sealed in recyclable glass and aluminum, finished with our signature gold-leaf insignia.",
  },
];

const ingredients = [
  { name: "Zinc Oxide 18%", role: "Mineral UV filter" },
  { name: "Niacinamide", role: "Brightening · barrier repair" },
  { name: "Sea Fennel", role: "Antioxidant defense" },
  { name: "Squalane", role: "Featherlight hydration" },
  { name: "Vitamin E", role: "Free-radical neutralizer" },
  { name: "Green Tea", role: "Calming polyphenols" },
];

export function Ingredients() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream py-28 md:py-36"
    >
      <div className="container relative mx-auto px-6">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Left: image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,97,0.25),transparent_70%)]" />
              <Image
                src="/images/product.png"
                alt="VAREL SPF 50"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-10"
              />
              {/* corner accents */}
              <div className="absolute left-6 top-6 h-12 w-12 border-l-2 border-t-2 border-gold/60" />
              <div className="absolute bottom-6 right-6 h-12 w-12 border-b-2 border-r-2 border-gold/60" />
            </div>

            {/* Floating ingredient pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-8 -right-4 hidden md:block"
            >
              <div className="rounded-2xl border border-gold/30 bg-white px-6 py-5 shadow-2xl">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-600">
                  Hero Ingredient
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-navy">
                  Zinc Oxide 18%
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: copy + steps + ingredients */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold-600">
                The Formula
              </p>
              <h2 className="font-serif text-5xl md:text-6xl font-medium text-navy tracking-tight">
                A ritual, <span className="italic gold-text">distilled.</span>
              </h2>
              <p className="mt-6 text-navy/65 leading-relaxed">
                Every drop is the product of three meticulous steps — and a
                shortlist of ingredients we genuinely believe in.
              </p>
            </motion.div>

            {/* Steps */}
            <div className="mt-12 space-y-6">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="flex gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gold-600">
                        {step.label}
                      </p>
                      <h4 className="mt-1 font-serif text-xl font-medium text-navy">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-sm text-navy/60 leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Ingredient grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-navy/10 pt-8"
            >
              {ingredients.map((ing) => (
                <div
                  key={ing.name}
                  className="flex items-baseline justify-between gap-3 border-b border-dashed border-navy/10 py-2"
                >
                  <span className="font-serif text-base font-medium text-navy">
                    {ing.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.15em] text-navy/50 text-right">
                    {ing.role}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
