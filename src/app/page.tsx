"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { IntroSplash } from "@/components/IntroSplash";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsToolsSection } from "@/components/SkillsToolsSection";
import {
  AboutContactSection,
  type InquiryPrefill,
} from "@/components/AboutContactSection";
import { Footer } from "@/components/Footer";
import { VideoModal } from "@/components/VideoModal";
import type { VideoProject } from "@/data/portfolio";

function inferScopeForProject(project: VideoProject): string {
  if (project.format === "short-form") {
    return "Short-Form Series (Shorts / Reels / TikTok — 9:16)";
  }
  if (project.category.toLowerCase().includes("short film")) {
    return "Short Film / Narrative / Production";
  }
  return "Long-Form YouTube / Real Estate / VSL (16:9)";
}

export default function HomePage() {
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);
  const [playlist, setPlaylist] = useState<VideoProject[]>([]);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | undefined>(
    undefined
  );
  const [introReplayKey, setIntroReplayKey] = useState(0);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenProject = (project: VideoProject, list: VideoProject[]) => {
    setPlaylist(list);
    setActiveProject(project);
  };

  const handleSelectServiceScope = (scope: string) => {
    setInquiryPrefill({ scope, nonce: Date.now() });
    scrollToContact();
  };

  const handleRequestSimilar = (project: VideoProject) => {
    const scope = inferScopeForProject(project);
    const starterMessage = `Hi Ben, I watched "${project.title}" on your portfolio and would love to discuss a similar edit for my project.`;
    setActiveProject(null);
    setInquiryPrefill({
      scope,
      message: starterMessage,
      nonce: Date.now(),
    });
    window.setTimeout(scrollToContact, 180);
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
          <ServicesSection onSelectScope={handleSelectServiceScope} />
          <SkillsToolsSection />
          <AboutContactSection prefill={inquiryPrefill} />
        </main>
        <Footer onReplayIntro={handleReplayIntro} />
        <VideoModal
          project={activeProject}
          playlist={playlist}
          onClose={() => setActiveProject(null)}
          onNavigate={setActiveProject}
          onRequestSimilar={handleRequestSimilar}
        />
      </div>
    </MotionConfig>
  );
}
