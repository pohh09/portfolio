import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import FeaturedProjects from "@/components/sections/FeaturedProjects";

const DemoWebsites = dynamic(() => import("@/components/sections/DemoWebsites"));
const HowIWork = dynamic(() => import("@/components/sections/HowIWork"));
const TechStack = dynamic(() => import("@/components/sections/TechStack"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const Footer = dynamic(() => import("@/components/layout/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="w-full relative overflow-x-clip">
        {/* 1. Hero */}
        <Hero />
        {/* 2. About */}
        <About />
        {/* 3. Services (above Tech Stack for clients) */}
        <Services />
        {/* 4. Projects (Client-Style Websites & Full-Stack Apps) */}
        <FeaturedProjects />
        {/* 5. Demo Websites */}
        <DemoWebsites />
        {/* 6. How I Work (Call, Build, Launch) */}
        <HowIWork />
        {/* 7. Tech Stack (lower on page for recruiters) */}
        <TechStack />
        {/* 8. Testimonials (renders only when testimonials exist) */}
        <Testimonials />
        {/* 9. Contact */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
