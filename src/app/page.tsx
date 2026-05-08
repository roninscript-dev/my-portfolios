import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Certifications from "@/components/sections/Certifications";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <div className="w-full h-[calc(100vh-73px)] overflow-y-auto snap-y snap-mandatory scroll-smooth relative">
      <Hero />
      <Services />
      <Skills />
      <Certifications />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
