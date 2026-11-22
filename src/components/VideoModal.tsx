"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import type { VideoProject } from "@/data/portfolio";
import { getYouTubeEmbedUrl } from "@/lib/video";

interface VideoModalProps {
  project: VideoProject | null;
  playlist: VideoProject[];
  onClose: () => void;
  onNavigate: (next: VideoProject) => void;
}

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function VideoModal({
  project,
  playlist,
  onClose,
  onNavigate,
}: VideoModalProps) {
  const currentIndex = project
    ? playlist.findIndex((item) => item.id === project.id)
    : -1;
  const hasMultiple = currentIndex !== -1 && playlist.length > 1;

  const goPrev = () => {
    if (!hasMultiple) return;
    const prevIdx = (currentIndex - 1 + playlist.length) % playlist.length;
    onNavigate(playlist[prevIdx]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % playlist.length;
    onNavigate(playlist[nextIdx]);
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  const embedUrl = project ? getYouTubeEmbedUrl(project.youtubeUrl, true) : null;
  const isVertical = project?.format === "short-form";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#050507]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full rounded-xl border border-white/[0.1] bg-[#0e0e11] shadow-2xl overflow-hidden my-auto ${
              isVertical ? "max-w-4xl" : "max-w-5xl"
            }`}
          >
            {/* Top Utility Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-[#101013]">
              <div className="flex items-center gap-3 font-mono text-[11px] text-[#8c8a84] tabular-nums">
                <span>
                  {project.format === "short-form" ? "9:16 Vertical" : "16:9 Widescreen"}
                </span>
                <span className="text-white/20">/</span>
                <span>{project.category}</span>
                <span className="text-white/20">/</span>
                <span>{project.duration}</span>
              </div>

              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <div className="flex items-center gap-1 mr-2">
                    <span className="font-mono text-[11px] text-[#8c8a84] tabular-nums mr-1.5">
                      {currentIndex + 1} / {playlist.length}
                    </span>
                    <button
                      type="button"
                      onClick={goPrev}
                      className="w-7 h-7 rounded-md border border-white/[0.1] flex items-center justify-center text-[#f2f0eb]/80 hover:text-white hover:border-white/25 active:scale-95 transition-[color,border-color,transform] cursor-pointer"
                      aria-label="Previous video"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="w-7 h-7 rounded-md border border-white/[0.1] flex items-center justify-center text-[#f2f0eb]/80 hover:text-white hover:border-white/25 active:scale-95 transition-[color,border-color,transform] cursor-pointer"
                      aria-label="Next video"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="w-7 h-7 rounded-md border border-white/[0.1] flex items-center justify-center text-[#f2f0eb]/80 hover:text-white hover:border-white/25 active:scale-95 transition-[color,border-color,transform] cursor-pointer"
                  aria-label="Close video player"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={
                isVertical ? "grid grid-cols-1 md:grid-cols-[340px_1fr]" : "flex flex-col"
              }
            >
              {/* Player */}
              <div
                className={`bg-black flex items-center justify-center ${
                  isVertical ? "p-4 sm:p-6 md:border-r border-white/[0.08]" : ""
                }`}
              >
                <div
                  className={
                    isVertical
                      ? "w-full max-w-[290px] aspect-[9/16] rounded-lg overflow-hidden bg-[#08080a]"
                      : "w-full aspect-video bg-[#08080a]"
                  }
                >
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={project.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-[#8c8a84] p-6">
                      Invalid YouTube URL configured for this project.
                    </div>
                  )}
                </div>
              </div>

              {/* Project Sheet */}
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-medium text-[#f2f0eb] tracking-[-0.02em]">
                      {project.title}
                    </h3>
                    {project.metric && (
                      <span className="font-mono text-xs text-[#d9a85b] tabular-nums">
                        {project.metric}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-[#8c8a84]">
                    {project.client} · {project.role} · {project.year}
                  </p>

                  <p className="mt-4 text-sm text-[#f2f0eb]/80 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Deliverables & Tools */}
                  <div className="mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8c8a84] mb-2">
                        Deliverables
                      </p>
                      <ul className="space-y-1 text-xs text-[#f2f0eb]/85">
                        {project.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8c8a84] mb-2">
                        Tools Used
                      </p>
                      <p className="text-xs text-[#f2f0eb]/85 leading-relaxed">
                        {project.tools.join(" · ")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="hidden sm:inline font-mono text-[11px] text-[#8c8a84]">
                    {hasMultiple ? "← / → to browse · Esc to close" : "Esc to close"}
                  </span>
                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#f2f0eb] hover:text-[#d9a85b] transition-colors ml-auto"
                  >
                    Watch on YouTube
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
