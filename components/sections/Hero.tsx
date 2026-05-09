"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";

export function Hero() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="relative">
      <BackgroundPaths
        title="VAREL"
        subtitle="Made for golden hours."
        ctaLabel="Shop Now"
        onCtaClick={scrollToProducts}
      />
    </section>
  );
}
