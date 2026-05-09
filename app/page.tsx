import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { WhyVarel } from "@/components/sections/WhyVarel";
import { Ingredients } from "@/components/sections/Ingredients";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="relative min-h-screen bg-cream text-navy">
      <Navbar />
      <Hero />
      <Products />
      <WhyVarel />
      <Ingredients />
      <Reviews />
      <FAQ />
      <Footer />
    </main>
  );
}
