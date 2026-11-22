"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Film, Smartphone, Sparkles } from "lucide-react";
import { PORTFOLIO, type VideoProject } from "@/data/portfolio";
import { getVideoThumbnail, type VideoFormat } from "@/lib/video";

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
}

type FormatTab = "all" | VideoFormat;

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [formatTab, setFormatTab] = useState<FormatTab>("all");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const longFormProjects = useMemo(
    () => PORTFOLIO.projects.filter((p) => p.format === "long-form"),
    []
  );
  const shortFormProjects = useMemo(
    () => PORTFOLIO.projects.filter((p) => p.format === "short-form"),
    []
  );

  const availableCategories = useMemo(() => {
    const pool =
      formatTab === "all"
        ? PORTFOLIO.projects
        : PORTFOLIO.projects.filter((p) => p.format === formatTab);
    const unique = Array.from(new Set(pool.map((p) => p.category)));
    return ["All", ...unique];
  }, [formatTab]);

  const handleFormatChange = (next: FormatTab) => {
    setFormatTab(next);
    setActiveCategory("All");
  };

  const filteredLongForm = useMemo(() => {
    if (formatTab === "short-form") return [];
    return activeCategory === "All"
      ? longFormProjects
      : longFormProjects.filter((p) => p.category === activeCategory);
  }, [formatTab, activeCategory, longFormProjects]);

  const filteredShortForm = useMemo(() => {
    if (formatTab === "long-form") return [];
    return activeCategory === "All"
      ? shortFormProjects
      : shortFormProjects.filter((p) => p.category === activeCategory);
  }, [formatTab, activeCategory, shortFormProjects]);

  return (
    <section id="work" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e2b46d] mb-3">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#f5f3ee]">
              Built for{" "}
              <span className="font-serif italic font-normal text-[#e2b46d]">
                widescreen
              </span>{" "}
              and vertical screens.
            </h2>
          </div>

          {/* Format Switcher */}
          <div className="inline-flex p-1 rounded-full border border-white/10 bg-[#0e0e12] self-start lg:self-auto">
            {(
              [
                { id: "all", label: "All Formats", icon: Sparkles },
                { id: "long-form", label: "Long-Form (16:9)", icon: Film },
                { id: "short-form", label: "Short-Form (9:16)", icon: Smartphone },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = formatTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFormatChange(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#e2b46d] text-[#070709] font-semibold"
                      : "text-[#989690] hover:text-[#f5f3ee]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {availableCategories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                  isSelected
                    ? "border-[#e2b46d]/60 bg-[#e2b46d]/15 text-[#e2b46d]"
                    : "border-white/[0.08] bg-white/[0.02] text-[#989690] hover:border-white/20 hover:text-[#f5f3ee]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* LONG-FORM (16:9) GRID */}
        <AnimatePresence mode="popLayout">
          {filteredLongForm.length > 0 && (
            <motion.div
              key="long-form-block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="mb-20"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5f3ee]">
                    Long-Form Edits
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-white/10 text-[#989690]">
                    16:9 Widescreen
                  </span>
                </div>
                <span className="font-mono text-xs text-[#989690]">
                  {filteredLongForm.length}{" "}
                  {filteredLongForm.length === 1 ? "Project" : "Projects"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredLongForm.map((project, idx) => (
                  <LongFormCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={() => onSelectProject(project)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SHORT-FORM (9:16) GRID */}
        <AnimatePresence mode="popLayout">
          {filteredShortForm.length > 0 && (
            <motion.div
              key="short-form-block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5f3ee]">
                    Short-Form Reels
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-white/10 text-[#989690]">
                    9:16 Vertical
                  </span>
                </div>
                <span className="font-mono text-xs text-[#989690]">
                  {filteredShortForm.length}{" "}
                  {filteredShortForm.length === 1 ? "Reel" : "Reels"}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredShortForm.map((project, idx) => (
                  <ShortFormCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={() => onSelectProject(project)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function LongFormCard({
  project,
  index,
  onSelect,
}: {
  project: VideoProject;
  index: number;
  onSelect: () => void;
}) {
  const thumb = getVideoThumbnail(project.youtubeUrl, project.thumbnail);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onClick={onSelect}
      className="group text-left rounded-2xl border border-white/[0.08] bg-[#0e0e12] overflow-hidden hover:border-[#e2b46d]/40 transition-all duration-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e2b46d]/50"
    >
      {/* 16:9 Poster */}
      <div className="relative aspect-video overflow-hidden bg-[#14141a]">
        <img
          src={thumb}
          alt={project.title}
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/90 via-[#070709]/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#070709]/75 backdrop-blur-md border border-white/10 text-[#f5f3ee]">
            {project.category}
          </span>
          <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#070709]/75 backdrop-blur-md border border-white/10 text-white/80">
            {project.duration}
          </span>
        </div>

        {/* Center Play */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full border border-white/30 bg-[#070709]/60 backdrop-blur-md flex items-center justify-center text-[#f5f3ee] group-hover:bg-[#e2b46d] group-hover:border-[#e2b46d] group-hover:text-[#070709] group-hover:scale-110 transition-all duration-300">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>

        {/* Metric pill */}
        {project.metric && (
          <div className="absolute bottom-3.5 left-3.5">
            <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#e2b46d]/15 border border-[#e2b46d]/35 text-[#e2b46d] backdrop-blur-md">
              {project.metric}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#989690] mb-1.5">
          <span>{project.client}</span>
          <span className="font-mono">{project.year}</span>
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-[#f5f3ee] group-hover:text-[#e2b46d] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-[#989690] line-clamp-2 leading-relaxed">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.04] text-[#989690] border border-white/[0.06]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function ShortFormCard({
  project,
  index,
  onSelect,
}: {
  project: VideoProject;
  index: number;
  onSelect: () => void;
}) {
  const thumb = getVideoThumbnail(project.youtubeUrl, project.thumbnail);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onClick={onSelect}
      className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0e0e12] text-left hover:border-[#e2b46d]/50 transition-all duration-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e2b46d]/50"
    >
      <img
        src={thumb}
        alt={project.title}
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
      />

      {/* Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-[#070709]/40" />

      {/* Top Bar */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#070709]/75 backdrop-blur-md border border-white/10 text-[#f5f3ee]">
          {project.platform || project.category}
        </span>
        <span className="font-mono text-[10px] px-2 py-1 rounded-full bg-[#070709]/75 backdrop-blur-md text-white/80">
          {project.duration}
        </span>
      </div>

      {/* Center Play */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border border-white/30 bg-[#070709]/60 backdrop-blur-md flex items-center justify-center text-[#f5f3ee] group-hover:bg-[#e2b46d] group-hover:border-[#e2b46d] group-hover:text-[#070709] group-hover:scale-110 transition-all duration-300">
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 inset-x-0 p-4">
        {project.metric && (
          <span className="inline-block font-mono text-[10px] px-2 py-0.5 rounded bg-[#e2b46d]/20 border border-[#e2b46d]/40 text-[#e2b46d] mb-2">
            {project.metric}
          </span>
        )}
        <h3 className="text-sm sm:text-base font-semibold text-[#f5f3ee] leading-snug group-hover:text-[#e2b46d] transition-colors line-clamp-2">
          {project.title}
        </h3>
        <p className="mt-1 text-xs text-[#989690] truncate">{project.client}</p>
      </div>
    </motion.button>
  );
}
