import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";

import { Backdrop } from "@/components/Backdrop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VAREL",
    template: "%s — VAREL",
  },
  description:
    "Skincare, stripped back. Four steps, nothing you can't pronounce. Register your interest.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* The page is one stacking context: backdrop at z-0, content above it,
            nav on top. `overflow-x-hidden` keeps the oversized bloom from
            widening the document. */}
        <div className="relative flex min-h-[100svh] flex-col overflow-x-hidden bg-navy">
          <Backdrop />
          <SiteNav />
          {children}
          <SiteFooter />
        </div>
        <ScrollReveal />
      </body>
    </html>
  );
}
