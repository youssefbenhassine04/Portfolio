import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SiteHeader from "@/components/SiteHeader";
import Skills from "@/components/Skills";
import Snapshots from "@/components/Snapshots";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Snapshots />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
