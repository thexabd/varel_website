import Image from "next/image";
import { ChevronDown } from "lucide-react";

import { InterestForm } from "@/components/InterestForm";

export default function Page() {
  return (
    <main className="bg-navy text-cream">
      {/* Screen 1 — wordmark */}
      <section className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-navy">
        {/* logo scaled up uniformly (contain) — square bg matches the page navy */}
        <Image
          src="/logo.png"
          alt="VAREL"
          fill
          priority
          sizes="100vw"
          className="select-none object-contain"
        />

        {/* tagline sits well below the wordmark */}
        <p className="absolute left-1/2 top-[68%] -translate-x-1/2 whitespace-nowrap font-serif text-sm uppercase tracking-[0.5em] text-gold/90 sm:text-base">
          Elegance, simplified
        </p>

        <a
          href="#interest"
          aria-label="Scroll to register your interest"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/50 transition-colors hover:text-gold"
        >
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </a>
      </section>

      {/* Screen 2 — interest form */}
      <section
        id="interest"
        className="flex min-h-[100svh] w-full flex-col items-center justify-center bg-navy px-6 py-20"
      >
        <div className="flex w-full max-w-sm flex-col items-center gap-8 text-center">
          <h2 className="font-serif text-3xl tracking-wide text-cream sm:text-4xl">
            Register your interest
          </h2>
          <p className="text-balance font-sans text-sm text-cream/60">
            Leave your name and email — be first through the door.
          </p>
          <InterestForm />
        </div>
      </section>
    </main>
  );
}
