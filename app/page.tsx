import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Services from "@/components/sections/Services";
import HowIWork from "@/components/sections/HowIWork";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="w-full relative overflow-x-clip">
        <Hero />
        <About />
        <FeaturedProjects />
        <Services />
        <HowIWork />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
