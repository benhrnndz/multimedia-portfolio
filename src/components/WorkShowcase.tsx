"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ChevronDown, ChevronUp } from "lucide-react";
import { PORTFOLIO, type VideoProject } from "@/data/portfolio";
import { getVideoThumbnail, type VideoFormat } from "@/lib/video";

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject, list: VideoProject[]) => void;
}

type FormatTab = "all" | VideoFormat;

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;
const INITIAL_LONG_FORM_ALL_COUNT = 6;

const FORMAT_TABS: { id: FormatTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "long-form", label: "Long-Form (16:9)" },
  { id: "short-form", label: "Short-Form (9:16)" },
];

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [formatTab, setFormatTab] = useState<FormatTab>("all");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [showAllLongForm, setShowAllLongForm] = useState(false);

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
    const counts = new Map<string, number>();
    for (const p of pool) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [
      { name: "All", count: pool.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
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

  const shouldCollapseLongForm =
    formatTab === "all" &&
    activeCategory === "All" &&
    !showAllLongForm &&
    filteredLongForm.length > INITIAL_LONG_FORM_ALL_COUNT;

  const visibleLongForm = useMemo(
    () =>
      shouldCollapseLongForm
        ? filteredLongForm.slice(0, INITIAL_LONG_FORM_ALL_COUNT)
        : filteredLongForm,
    [shouldCollapseLongForm, filteredLongForm]
  );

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
    <section id="work" className="relative scroll-mt-20 py-20 sm:py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Segmented Format Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-fg">
              Widescreen &amp; vertical{" "}
              <span className="font-serif italic font-normal">cuts.</span>
            </h2>
          </div>

          {/* Tactile Segmented Control with shared layoutId pill */}
          <div
            role="tablist"
            aria-label="Filter by video format"
            className="inline-flex p-1 rounded-full bg-surface border border-line self-start md:self-auto"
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
                    isActive ? "text-btn-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="format-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-btn-bg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Category Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-3 mb-12">
          {availableCategories.map((cat) => {
            const isSelected = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveCategory(cat.name)}
                className={`relative pb-3 -mb-3 inline-flex items-baseline gap-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  isSelected ? "text-fg" : "text-muted hover:text-fg-secondary"
                }`}
              >
                <span>{cat.name}</span>
                <span className="font-mono text-[10px] opacity-55 tabular-nums">
                  {cat.count}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="category-underline"
                    transition={{ type: "spring", stiffness: 450, damping: 36 }}
                    className="absolute bottom-0 inset-x-0 h-[1.5px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* LONG-FORM (16:9) */}
        <AnimatePresence mode="popLayout">
          {visibleLongForm.length > 0 && (
            <motion.div
              key="long-form-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className={filteredShortForm.length > 0 ? "mb-20" : ""}
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Long-Form · 16:9
                </h3>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  {String(filteredLongForm.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {visibleLongForm.map((project, idx) => (
                  <LongFormItem
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={() => onSelectProject(project, activeList)}
                  />
                ))}
              </div>

              {/* Clean Expand / Collapse toggle in All mode */}
              {formatTab === "all" &&
                activeCategory === "All" &&
                filteredLongForm.length > INITIAL_LONG_FORM_ALL_COUNT && (
                  <div className="mt-10 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllLongForm((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-xs font-medium text-fg-secondary hover:text-fg hover:bg-wash active:scale-[0.97] transition-[color,background-color,transform] duration-150 cursor-pointer"
                    >
                      {showAllLongForm ? (
                        <>
                          <span>Show fewer long-form edits</span>
                          <ChevronUp className="w-3.5 h-3.5 text-muted" />
                        </>
                      ) : (
                        <>
                          <span>
                            Show all {filteredLongForm.length} long-form edits
                          </span>
                          <ChevronDown className="w-3.5 h-3.5 text-muted" />
                        </>
                      )}
                    </button>
                  </div>
                )}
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
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Short-Form · 9:16 Vertical
                </h3>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  {String(filteredShortForm.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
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
  const showDistinctRole =
    project.role && project.role.toLowerCase() !== "video editor";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.04, ease: EASE_OUT_EXPO }}
      onClick={onSelect}
      className="group text-left cursor-pointer focus-visible:outline-none active:scale-[0.99] transition-transform duration-150"
    >
      {/* Unobstructed 16:9 Film Frame */}
      <div className="relative aspect-video rounded-lg overflow-hidden bg-[#101013] border border-line group-hover:border-line-strong transition-colors duration-200">
        <img
          src={thumb}
          alt={project.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.025] transition-[opacity,transform] duration-400 ease-out"
        />

        <div className="absolute inset-0 bg-[#08080a]/20 group-hover:bg-[#08080a]/10 transition-colors duration-200 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#08080a]/70 backdrop-blur-md border border-white/25 flex items-center justify-center text-[#f2f0eb] opacity-90 group-hover:opacity-100 group-hover:scale-105 group-hover:bg-[#f2f0eb] group-hover:text-[#08080a] group-hover:border-transparent transition-[transform,background-color,color,opacity] duration-200 ease-out">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        </div>

        {project.duration && (
          <span className="absolute bottom-3 right-3 font-mono text-[11px] tabular-nums px-2 py-0.5 rounded bg-[#08080a]/75 backdrop-blur-sm text-[#f2f0eb]/90">
            {project.duration}
          </span>
        )}
      </div>

      {/* Clean Editorial Caption Below Frame */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <h4 className="text-base sm:text-[17px] font-medium text-fg group-hover:text-accent transition-colors">
          {project.title}
        </h4>
        {project.year && (
          <span className="font-mono text-[11px] text-muted tabular-nums shrink-0">
            {project.year}
          </span>
        )}
      </div>

      <p className="mt-1 text-xs text-muted">
        <span>{project.client}</span>
        {!project.client.toLowerCase().includes(project.category.toLowerCase()) && (
          <>
            <span className="mx-1.5 opacity-40">·</span>
            <span>{project.category}</span>
          </>
        )}
        {showDistinctRole && (
          <>
            <span className="mx-1.5 opacity-40">·</span>
            <span className="text-fg-secondary">{project.role}</span>
          </>
        )}
        {project.metric && (
          <>
            <span className="mx-1.5 opacity-40">·</span>
            <span className="text-fg-secondary">{project.metric}</span>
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
      <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-[#101013] border border-line group-hover:border-line-strong transition-colors duration-200">
        <img
          src={thumb}
          alt={project.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.025] transition-[opacity,transform] duration-400 ease-out"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/90 via-transparent to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-[#08080a]/65 backdrop-blur-md border border-white/25 flex items-center justify-center text-[#f2f0eb] group-hover:scale-105 group-hover:bg-[#f2f0eb] group-hover:text-[#08080a] group-hover:border-transparent transition-[transform,background-color,color] duration-200 ease-out">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-3 inset-x-3.5 flex items-center justify-between gap-2 font-mono text-[10px] text-[#f2f0eb]/85 tabular-nums">
          <span>{project.platform || project.category}</span>
          {project.duration && <span>{project.duration}</span>}
        </div>
      </div>

      {/* Caption below vertical frame */}
      <div className="mt-3">
        <h4 className="text-sm font-medium text-fg leading-snug line-clamp-2 group-hover:text-accent transition-colors">
          {project.title}
        </h4>
        <p className="mt-0.5 text-xs text-muted truncate">
          {project.client}
          {project.metric ? ` · ${project.metric}` : ""}
        </p>
      </div>
    </motion.button>
  );
}
