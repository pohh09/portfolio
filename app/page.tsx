import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import RoleRotator from "@/components/sections/RoleRotator";
import About from "@/components/sections/About";
import TechStack from "@/components/sections/TechStack";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="w-full relative overflow-x-clip">
        {/* 1. Hero */}
        <Hero />
        {/* Rotating Roles Bar */}
        <RoleRotator />
        {/* 2. About */}
        <About />
        {/* 3. Tech Stack */}
        <TechStack />
        {/* 4. Projects */}
        <FeaturedProjects />
        {/* 5. Services */}
        <Services />
        {/* 6. Contact */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
