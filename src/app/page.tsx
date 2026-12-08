import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { About } from "@/sections/About";
import { Achievements } from "@/sections/Achievements";
import { Activity } from "@/sections/Activity";
import { Contact } from "@/sections/Contact";
import { Experience } from "@/sections/Experience";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <div id="achievements">
          <Achievements />
          <Activity />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
