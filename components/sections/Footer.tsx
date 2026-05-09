"use client";

import { Instagram, Twitter, Facebook, Youtube, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const columns = [
  {
    title: "Shop",
    links: ["SPF 50 Signature", "Daily Glow SPF 30", "After-Sun Elixir", "Gift Sets"],
  },
  {
    title: "About",
    links: ["Our Story", "Ingredients", "Sustainability", "Press"],
  },
  {
    title: "Care",
    links: ["Contact", "Shipping & Returns", "Subscribe & Save", "Find a Stockist"],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Facebook, label: "Facebook" },
  { icon: Youtube, label: "Youtube" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-cream">
      {/* gold hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      {/* Newsletter */}
      <div className="border-b border-cream/10">
        <div className="container mx-auto grid gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-serif text-3xl md:text-4xl font-medium leading-tight">
              Join the <span className="italic gold-text">golden hours.</span>
            </h3>
            <p className="mt-3 text-cream/60">
              Rituals, journals, and early access — straight to your inbox.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md gap-2 md:ml-auto"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 rounded-full border border-cream/20 bg-transparent px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
            />
            <Button
              type="submit"
              className="rounded-full bg-gold px-6 text-navy-900 hover:bg-gold-300 uppercase tracking-[0.2em] text-xs font-semibold"
            >
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>

      {/* Main */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-[0.3em] text-cream">
              VAREL
            </p>
            <p className="mt-4 max-w-xs text-sm text-cream/55 leading-relaxed">
              Sun-care for the ones who linger — crafted on the shores of the
              Mediterranean, made for golden hours, anywhere.
            </p>

            <div className="mt-8 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all hover:border-gold hover:bg-gold hover:text-navy-900"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-5 text-xs uppercase tracking-[0.3em] text-gold">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-cream/70 transition-colors hover:text-gold"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-cream/40 md:flex-row">
          <p>© {new Date().getFullYear()} VAREL Skincare. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Accessibility
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
