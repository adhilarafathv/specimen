import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { AboutSection, Footer } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "About | Specimen Training Systems",
  description:
    "Five years of strength and physique training experience, coaching philosophy, fatigue management, and nutrition accountability.",
};

export default function AboutPage() {
  return (
    <>
      <Header solid />
      <main className="pt-[72px] flex-1">
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
