import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";

import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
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

/**
 * Runs before the first paint, so hiding the reveal targets never flashes.
 *
 * It also arms a timer: if <ScrollReveal /> has not mounted within a couple of
 * seconds — bundle blocked, hydration failed, JavaScript off — the class comes
 * back off and every `.rv` element renders normally. The page loses its
 * animation and keeps its content, which is the right way round.
 */
const RV_BOOTSTRAP = `(function(){var d=document.documentElement;d.classList.add("rv-ready");window.__rvSafety=setTimeout(function(){d.classList.remove("rv-ready")},2500)})()`;

export const metadata: Metadata = {
  title: {
    default: "VAREL — in formulation",
    template: "%s — VAREL",
  },
  description:
    "A cleanser, still in formulation. Nothing is for sale yet. Join the waitlist and test it first.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RV_BOOTSTRAP }} />
      </head>
      <body>
        <div className="flex min-h-[100svh] flex-col overflow-x-hidden bg-navy">
          <SiteNav />
          {children}
          <SiteFooter />
        </div>
        <ScrollReveal />
      </body>
    </html>
  );
}
