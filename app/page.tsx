import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

const TechStack = dynamic(() => import("@/components/sections/TechStack"));
const FeaturedProjects = dynamic(() => import("@/components/sections/FeaturedProjects"));
const Services = dynamic(() => import("@/components/sections/Services"));
const ConceptShowcase = dynamic(() => import("@/components/sections/ConceptShowcase"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const Footer = dynamic(() => import("@/components/layout/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="w-full relative overflow-x-clip">
        {/* 1. Hero Section */}
        <Hero />
        {/* 2. About Section */}
        <About />
        {/* 3. Tech Stack */}
        <TechStack />
        {/* 4. Selected Work / Projects */}
        <FeaturedProjects />
        {/* 5. Services I Offer */}
        <Services />
        {/* 6. Concept Showcase */}
        <ConceptShowcase />
        {/* 7. Contact Section */}
        <Contact />
      </main>

      {/* 8. Footer */}
      <Footer />
    </>
  );
}
