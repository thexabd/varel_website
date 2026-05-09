"use client";

import { motion } from "framer-motion";
import {
  Waves,
  Stethoscope,
  Feather,
  Sun,
  Leaf,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Waves,
    title: "Reef Safe",
    body: "Free of oxybenzone and octinoxate. Kind to skin, kinder to oceans.",
  },
  {
    icon: Stethoscope,
    title: "Dermatologist Tested",
    body: "Clinically validated for daily wear, including the most reactive complexions.",
  },
  {
    icon: Feather,
    title: "Weightless Finish",
    body: "A whisper-fine veil — no white cast, no greasy residue, no compromise.",
  },
  {
    icon: Sun,
    title: "All-Day Defense",
    body: "Eight-hour photostable protection across UVA, UVB, and visible light.",
  },
  {
    icon: Leaf,
    title: "Botanically Enriched",
    body: "Antioxidant-rich extracts of green tea, sea fennel, and chamomile.",
  },
  {
    icon: ShieldCheck,
    title: "Cruelty Free",
    body: "Leaping Bunny certified. Vegan formulations, recyclable packaging.",
  },
];

export function WhyVarel() {
  return (
    <section
      id="why"
      className="relative overflow-hidden navy-gradient py-28 md:py-36 text-cream"
    >
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">
            Why VAREL
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-medium tracking-tight">
            Protection, <span className="italic gold-text">perfected.</span>
          </h2>
          <p className="mt-6 text-cream/65 leading-relaxed">
            Six years of formulation. Six promises we never break.
          </p>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/15 md:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group relative bg-navy-900 p-10 transition-colors duration-500 hover:bg-navy-800"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-navy-900">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 font-serif text-2xl font-medium">
                  {feature.title}
                </h3>
                <p className="text-cream/60 leading-relaxed">{feature.body}</p>

                <span className="absolute right-8 top-8 font-serif text-sm text-gold/30">
                  0{idx + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
