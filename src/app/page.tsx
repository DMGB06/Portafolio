import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/Contact";
import Skills from "@/components/sections/Skills";
import Hero from "@/components/sections/Hero";
import ProjectsSection from "@/components/sections/Projects";
import ExperienceSection from "@/components/sections/Experience";
import "./portfolio.css";

export default function Home() {
  return (
    <div className="folio content-shell section-stack">
      <Hero />
      <ProjectsSection />
      <ExperienceSection />
      <Skills />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
