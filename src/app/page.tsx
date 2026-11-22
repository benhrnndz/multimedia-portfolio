"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsToolsSection } from "@/components/SkillsToolsSection";
import { AboutContactSection } from "@/components/AboutContactSection";
import { Footer } from "@/components/Footer";
import { VideoModal } from "@/components/VideoModal";
import type { VideoProject } from "@/data/portfolio";

export default function HomePage() {
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);

  return (
    <div className="min-h-screen bg-[#070709] text-[#f5f3ee]">
      <Navbar />
      <main>
        <Hero onPlayShowreel={setActiveProject} />
        <WorkShowcase onSelectProject={setActiveProject} />
        <ServicesSection />
        <SkillsToolsSection />
        <AboutContactSection />
      </main>
      <Footer />
      <VideoModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
