import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollThread } from "@/components/ui/ScrollThread";
import { Hero } from "@/components/sections/Hero";
import { Platforms } from "@/components/sections/Platforms";
import { Pricing } from "@/components/sections/Pricing";
import { ProductDemo } from "@/components/sections/ProductDemo";

export const metadata: Metadata = {
  title: "B Notes — הגרסה הקלאסית",
  robots: { index: false, follow: false },
};

/** The pre-journey home, kept for reference while the T2 journey serves `/`. */
export default function ClassicHome() {
  return (
    <>
      <ScrollThread />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <ProductDemo />
        <Platforms />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
