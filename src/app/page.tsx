"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { IntroSplash } from "@/components/IntroSplash";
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
  const [playlist, setPlaylist] = useState<VideoProject[]>([]);

  const handleOpenShowreel = (reel: VideoProject) => {
    setPlaylist([reel]);
    setActiveProject(reel);
  };

  const handleOpenProject = (project: VideoProject, list: VideoProject[]) => {
    setPlaylist(list);
    setActiveProject(project);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-fg">
        <IntroSplash />
        <Navbar />
        <main>
          <Hero onPlayShowreel={handleOpenShowreel} />
          <WorkShowcase onSelectProject={handleOpenProject} />
          <ServicesSection />
          <SkillsToolsSection />
          <AboutContactSection />
        </main>
        <Footer />
        <VideoModal
          project={activeProject}
          playlist={playlist}
          onClose={() => setActiveProject(null)}
          onNavigate={setActiveProject}
        />
      </div>
    </MotionConfig>
  );
}
