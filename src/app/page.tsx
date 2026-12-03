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
  const [selectedScope, setSelectedScope] = useState<string | undefined>(undefined);
  const [introReplayKey, setIntroReplayKey] = useState(0);

  const handleOpenProject = (project: VideoProject, list: VideoProject[]) => {
    setPlaylist(list);
    setActiveProject(project);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntroReplayKey((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-fg">
        <IntroSplash replayKey={introReplayKey} />
        <Navbar />
        <main>
          <Hero />
          <WorkShowcase onSelectProject={handleOpenProject} />
          <ServicesSection onSelectScope={setSelectedScope} />
          <SkillsToolsSection />
          <AboutContactSection selectedScope={selectedScope} />
        </main>
        <Footer onReplayIntro={handleReplayIntro} />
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
