import Hero from "@/sections/Hero";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Services from "@/components/Services";
import Contact from "./contact/page";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Services />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
