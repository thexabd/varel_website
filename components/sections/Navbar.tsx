"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#products", label: "Products" },
  { href: "#about", label: "About" },
  { href: "#why", label: "Why VAREL" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-navy-900/80 backdrop-blur-xl border-b border-gold/15"
          : "bg-transparent",
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-[0.25em] text-cream"
        >
          VAREL
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.25em] text-cream/70 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            className="rounded-full bg-gold px-6 text-navy-900 hover:bg-gold-300 uppercase tracking-[0.2em] text-xs font-semibold h-10"
          >
            <a href="#products">Shop Now</a>
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-cream"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden bg-navy-900/95 backdrop-blur-xl border-t border-gold/10 transition-all duration-300",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <div className="container mx-auto flex flex-col gap-1 px-6 py-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm uppercase tracking-[0.25em] text-cream/80 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            className="mt-4 rounded-full bg-gold text-navy-900 hover:bg-gold-300 uppercase tracking-[0.2em]"
          >
            <a href="#products" onClick={() => setOpen(false)}>
              Shop Now
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
