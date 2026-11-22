"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { PORTFOLIO, type VideoProject } from "@/data/portfolio";
import { getVideoThumbnail, type VideoFormat } from "@/lib/video";

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject, list: VideoProject[]) => void;
}

type FormatTab = "all" | VideoFormat;

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

const FORMAT_TABS: { id: FormatTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "long-form", label: "Long-Form (16:9)" },
  { id: "short-form", label: "Short-Form (9:16)" },
];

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

  const activeList = useMemo(
    () => [...filteredLongForm, ...filteredShortForm],
    [filteredLongForm, filteredShortForm]
  );

  return (
    <section id="work" className="relative py-20 sm:py-28 border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Segmented Format Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8c8a84] mb-3">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#f2f0eb]">
              Widescreen &amp; vertical{" "}
              <span className="font-serif italic font-normal">cuts.</span>
            </h2>
          </div>

          {/* Tactile Segmented Control with shared layoutId pill */}
          <div
            role="tablist"
            aria-label="Filter by video format"
            className="inline-flex p-1 rounded-full bg-[#101013] border border-white/[0.08] self-start md:self-auto"
          >
            {FORMAT_TABS.map((tab) => {
              const isActive = formatTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleFormatChange(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    isActive ? "text-[#08080a]" : "text-[#8c8a84] hover:text-[#f2f0eb]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="format-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#f2f0eb]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Category Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/[0.08] pb-3 mb-12">
          {availableCategories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative pb-3 -mb-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  isSelected ? "text-[#f2f0eb]" : "text-[#8c8a84] hover:text-[#f2f0eb]/80"
                }`}
              >
                {cat}
                {isSelected && (
                  <motion.span
                    layoutId="category-underline"
                    transition={{ type: "spring", stiffness: 450, damping: 36 }}
                    className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#d9a85b]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* LONG-FORM (16:9) */}
        <AnimatePresence mode="popLayout">
          {filteredLongForm.length > 0 && (
            <motion.div
              key="long-form-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className={filteredShortForm.length > 0 ? "mb-20" : ""}
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8c8a84]">
                  Long-Form · 16:9
                </h3>
                <span className="font-mono text-[11px] text-[#8c8a84] tabular-nums">
                  {String(filteredLongForm.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {filteredLongForm.map((project, idx) => (
                  <LongFormItem
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={() => onSelectProject(project, activeList)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SHORT-FORM (9:16) */}
        <AnimatePresence mode="popLayout">
          {filteredShortForm.length > 0 && (
            <motion.div
              key="short-form-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8c8a84]">
                  Short-Form · 9:16 Vertical
                </h3>
                <span className="font-mono text-[11px] text-[#8c8a84] tabular-nums">
                  {String(filteredShortForm.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredShortForm.map((project, idx) => (
                  <ShortFormItem
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={() => onSelectProject(project, activeList)}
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

function LongFormItem({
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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: EASE_OUT_EXPO }}
      onClick={onSelect}
      className="group text-left cursor-pointer focus-visible:outline-none active:scale-[0.99] transition-transform duration-150"
    >
      {/* Unobstructed 16:9 Film Frame */}
      <div className="relative aspect-video rounded-lg overflow-hidden bg-[#101013] border border-white/[0.08] group-hover:border-white/20 transition-colors duration-200">
        <img
          src={thumb}
          alt={project.title}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.025] transition-[opacity,transform] duration-400 ease-out"
        />

        {/* Quiet Play Trigger on Hover */}
        <div className="absolute inset-0 bg-[#08080a]/20 group-hover:bg-[#08080a]/10 transition-colors duration-200 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#08080a]/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#f2f0eb] opacity-90 group-hover:opacity-100 group-hover:scale-105 group-hover:bg-[#f2f0eb] group-hover:text-[#08080a] group-hover:border-transparent transition-[transform,background-color,color,opacity] duration-200 ease-out">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        </div>

        {/* Single Quiet Duration Tag */}
        <span className="absolute bottom-3 right-3 font-mono text-[11px] tabular-nums px-2 py-0.5 rounded bg-[#08080a]/75 backdrop-blur-sm text-[#f2f0eb]/90">
          {project.duration}
        </span>
      </div>

      {/* Clean Editorial Caption Below Frame */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <h4 className="text-base sm:text-[17px] font-medium text-[#f2f0eb] group-hover:text-white transition-colors">
          {project.title}
        </h4>
        <span className="font-mono text-[11px] text-[#8c8a84] tabular-nums shrink-0">
          {project.year}
        </span>
      </div>

      <p className="mt-1 text-xs text-[#8c8a84]">
        <span>{project.client}</span>
        <span className="mx-1.5 text-white/20">·</span>
        <span>{project.category}</span>
        {project.metric && (
          <>
            <span className="mx-1.5 text-white/20">·</span>
            <span className="text-[#f2f0eb]/75">{project.metric}</span>
          </>
        )}
      </p>
    </motion.button>
  );
}

function ShortFormItem({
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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: EASE_OUT_EXPO }}
      onClick={onSelect}
      className="group text-left cursor-pointer focus-visible:outline-none active:scale-[0.985] transition-transform duration-150"
    >
      <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-[#101013] border border-white/[0.08] group-hover:border-white/20 transition-colors duration-200">
        <img
          src={thumb}
          alt={project.title}
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.025] transition-[opacity,transform] duration-400 ease-out"
        />

        {/* Subtle bottom scrim only for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/90 via-transparent to-transparent" />

        {/* Center Play */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-[#08080a]/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#f2f0eb] group-hover:scale-105 group-hover:bg-[#f2f0eb] group-hover:text-[#08080a] group-hover:border-transparent transition-[transform,background-color,color] duration-200 ease-out">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        </div>

        {/* Quiet Bottom Overlay */}
        <div className="absolute bottom-3 inset-x-3.5 flex items-center justify-between gap-2 font-mono text-[10px] text-[#f2f0eb]/80 tabular-nums">
          <span>{project.platform || project.category}</span>
          <span>{project.duration}</span>
        </div>
      </div>

      {/* Caption below vertical frame */}
      <div className="mt-3">
        <h4 className="text-sm font-medium text-[#f2f0eb] leading-snug line-clamp-1 group-hover:text-white transition-colors">
          {project.title}
        </h4>
        <p className="mt-0.5 text-xs text-[#8c8a84] truncate">
          {project.client}
          {project.metric ? ` · ${project.metric}` : ""}
        </p>
      </div>
    </motion.button>
  );
}
