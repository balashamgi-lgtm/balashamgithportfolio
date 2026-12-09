import { useState } from "react";
import RetroGridBackground from "#components/reactbits/RetroGridBackground";
import ClickSpark from "#components/reactbits/ClickSpark";
import RetroNavbar from "#components/RetroNavbar";
import RetroFooter from "#components/RetroFooter";
import ResumeModal from "#components/ResumeModal";
import HeroSection from "#components/sections/HeroSection";
import AboutSection from "#components/sections/AboutSection";
import SkillsSection from "#components/sections/SkillsSection";
import ProjectsSection from "#components/sections/ProjectsSection";
import JourneySection from "#components/sections/JourneySection";
import ServicesSection from "#components/sections/ServicesSection";
import ContactSection from "#components/sections/ContactSection";

const App = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ClickSpark>
      <div className="min-h-dvh bg-[#F3EBDD] text-[#242424] relative selection:bg-[#D6AA45] selection:text-[#242424]">
        {/* React Bits Retro Grid Background + Subtle Paper/CRT Texture */}
        <RetroGridBackground />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] retro-scanlines opacity-60"
        />

        <RetroNavbar onOpenResume={() => setResumeOpen(true)} />

        <main className="relative z-10">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <JourneySection />
          <ServicesSection />
          <ContactSection />
        </main>

        <RetroFooter />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </ClickSpark>
  );
};

export default App;
