"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is VAREL safe for sensitive skin?",
    a: "Yes. Our SPF 50 is fragrance-free, alcohol-free, and clinically tested on reactive skin types including rosacea and post-procedure skin. We use only non-nano mineral filters paired with calming botanicals.",
  },
  {
    q: "Will it leave a white cast?",
    a: "No. Our formula uses micronized (non-nano) zinc paired with a silken phase emulsion that fully disappears within 30 seconds — including on deeper skin tones.",
  },
  {
    q: "How often should I reapply?",
    a: "We recommend every two hours during direct sun exposure, and immediately after swimming or heavy perspiration. For everyday wear, a single morning application offers reliable defense.",
  },
  {
    q: "Is the formula reef-safe?",
    a: "Absolutely. VAREL contains no oxybenzone, octinoxate, or octocrylene — the three filters most associated with coral bleaching. We are certified by the Hawaii Reef Compliant standard.",
  },
  {
    q: "Can I wear it under makeup?",
    a: "Yes — VAREL was designed as a primer-grade base. It grips makeup beautifully and is non-comedogenic, so it won't clog pores or pill under foundation.",
  },
  {
    q: "How long does one tube last?",
    a: "With daily face-and-neck application, a 50g tube lasts approximately 8–10 weeks. Many wearers subscribe for delivery every two months at 15% off.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-cream py-28 md:py-36"
    >
      <div className="container relative mx-auto px-6">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold-600">
              FAQ
            </p>
            <h2 className="font-serif text-5xl md:text-6xl font-medium text-navy tracking-tight">
              Questions, <span className="italic gold-text">answered.</span>
            </h2>
            <p className="mt-6 text-navy/65 leading-relaxed">
              Still curious? Our concierge team is available Monday through
              Saturday at{" "}
              <a
                href="mailto:hello@varel.co"
                className="text-navy underline decoration-gold underline-offset-4 hover:text-gold-600"
              >
                hello@varel.co
              </a>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <Accordion type="single" collapsible defaultValue="item-0">
              {faqs.map((faq, idx) => (
                <AccordionItem key={faq.q} value={`item-${idx}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
