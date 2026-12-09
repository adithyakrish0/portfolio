import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { HowIWork } from "@/components/HowIWork";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <HowIWork />
      <Skills />
      <Contact />
    </>
  );
}
