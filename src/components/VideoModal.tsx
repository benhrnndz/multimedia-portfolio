"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronLeft, ChevronRight, Loader2, ArrowUpRight } from "lucide-react";
import type { VideoProject } from "@/data/portfolio";
import { getVideoEmbedUrl, getVideoSourceLabel } from "@/lib/video";

interface VideoModalProps {
  project: VideoProject | null;
  playlist: VideoProject[];
  onClose: () => void;
  onNavigate: (next: VideoProject) => void;
  onRequestSimilar: (project: VideoProject) => void;
}

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function VideoModal({
  project,
  playlist,
  onClose,
  onNavigate,
  onRequestSimilar,
}: VideoModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
  }, [project?.id]);

  const currentIndex = project
    ? playlist.findIndex((item) => item.id === project.id)
    : -1;
  const hasMultiple = currentIndex !== -1 && playlist.length > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    const prevIdx = (currentIndex - 1 + playlist.length) % playlist.length;
    onNavigate(playlist[prevIdx]);
  }, [hasMultiple, currentIndex, playlist, onNavigate]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % playlist.length;
    onNavigate(playlist[nextIdx]);
  }, [hasMultiple, currentIndex, playlist, onNavigate]);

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
  }, [project, onClose, goPrev, goNext]);

  const embedUrl = project ? getVideoEmbedUrl(project.youtubeUrl, true) : null;
  const sourceLabel = project ? getVideoSourceLabel(project.youtubeUrl) : "YouTube";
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
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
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
            className={`relative w-full rounded-xl border border-line-strong bg-elevated shadow-2xl overflow-hidden my-auto ${
              isVertical ? "max-w-4xl" : "max-w-5xl"
            }`}
          >
            {/* Top Utility Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-line bg-surface">
              <div className="flex items-center gap-3 font-mono text-[11px] text-muted tabular-nums">
                <span>
                  {project.format === "short-form" ? "9:16 Vertical" : "16:9 Widescreen"}
                </span>
                <span className="opacity-35">/</span>
                <span>{project.category}</span>
                {project.duration && (
                  <>
                    <span className="opacity-35">/</span>
                    <span>{project.duration}</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <div className="flex items-center gap-1 mr-2">
                    <span className="font-mono text-[11px] text-muted tabular-nums mr-1.5">
                      {currentIndex + 1} / {playlist.length}
                    </span>
                    <button
                      type="button"
                      onClick={goPrev}
                      className="w-7 h-7 rounded-md border border-line flex items-center justify-center text-fg-secondary hover:text-fg hover:border-line-strong active:scale-95 transition-[color,border-color,transform] cursor-pointer"
                      aria-label="Previous video"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="w-7 h-7 rounded-md border border-line flex items-center justify-center text-fg-secondary hover:text-fg hover:border-line-strong active:scale-95 transition-[color,border-color,transform] cursor-pointer"
                      aria-label="Next video"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="w-7 h-7 rounded-md border border-line flex items-center justify-center text-fg-secondary hover:text-fg hover:border-line-strong active:scale-95 transition-[color,border-color,transform] cursor-pointer"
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
              {/* Player (always dark cinema surround) */}
              <div
                className={`bg-black flex items-center justify-center ${
                  isVertical ? "p-4 sm:p-6 md:border-r border-line" : ""
                }`}
              >
                <div
                  className={
                    isVertical
                      ? "relative w-full max-w-[290px] aspect-[9/16] rounded-lg overflow-hidden bg-[#08080a]"
                      : "relative w-full aspect-video bg-[#08080a]"
                  }
                >
                  {embedUrl ? (
                    <>
                      {!iframeLoaded && (
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[#08080a] text-[#8c8a84]">
                          <Loader2 className="w-5 h-5 animate-spin text-[#d9a85b]" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                            Loading player
                          </span>
                        </div>
                      )}
                      <iframe
                        src={embedUrl}
                        title={project.title}
                        onLoad={() => setIframeLoaded(true)}
                        className={`relative z-10 w-full h-full transition-opacity duration-300 ${
                          iframeLoaded ? "opacity-100" : "opacity-0"
                        }`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-[#8c8a84] p-6">
                      Invalid video URL configured for this project.
                    </div>
                  )}
                </div>
              </div>

              {/* Project Sheet */}
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-medium text-fg tracking-[-0.02em]">
                      {project.title}
                    </h3>
                    {project.metric && (
                      <span className="font-mono text-xs text-accent tabular-nums">
                        {project.metric}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-muted">
                    {project.client} · {project.role}
                    {project.year ? ` · ${project.year}` : ""}
                  </p>

                  <p className="mt-4 text-sm text-fg-secondary leading-relaxed">
                    {project.description}
                  </p>

                  {/* Deliverables & Tools */}
                  <div className="mt-6 pt-5 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-2">
                        Deliverables
                      </p>
                      <ul className="space-y-1 text-xs text-fg-secondary">
                        {project.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-2">
                        Tools Used
                      </p>
                      <p className="text-xs text-fg-secondary leading-relaxed">
                        {project.tools.join(" · ")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onRequestSimilar(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] px-4 py-2 text-xs font-medium hover:bg-[var(--btn-hover)] active:scale-[0.97] transition-[background-color,color,transform] duration-150 ease-out cursor-pointer"
                  >
                    <span>Request a similar edit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-4 ml-auto">
                    <span className="hidden lg:inline font-mono text-[11px] text-muted">
                      {hasMultiple ? "← / → browse · Esc close" : "Esc close"}
                    </span>
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
                    >
                      Watch on {sourceLabel}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
