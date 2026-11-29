import AboutSection from "@/components/sections/AboutSection";
import Skills from "@/components/sections/Skills";

export default function About() {
  return (
    <div className="content-shell section-stack min-h-screen pt-10">
      <AboutSection isSection={false} showReadMore={false} />
      <Skills isSection={false} />
    </div>
  );
}
