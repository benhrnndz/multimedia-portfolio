"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Clock, Wrench, CheckCircle2 } from "lucide-react";
import type { VideoProject } from "@/data/portfolio";
import { getYouTubeEmbedUrl } from "@/lib/video";

interface VideoModalProps {
  project: VideoProject | null;
  onClose: () => void;
}

export function VideoModal({ project, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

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
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#050507]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full rounded-2xl border border-white/10 bg-[#0e0e12] shadow-2xl overflow-hidden my-auto ${
              isVertical ? "max-w-4xl" : "max-w-5xl"
            }`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#070709]/80 border border-white/15 flex items-center justify-center text-[#f5f3ee] hover:bg-[#e2b46d] hover:text-[#070709] transition-colors cursor-pointer"
              aria-label="Close video player"
            >
              <X className="w-4 h-4" />
            </button>

            <div className={isVertical ? "grid grid-cols-1 md:grid-cols-[340px_1fr]" : "flex flex-col"}>
              {/* Video Player Area */}
              <div
                className={`bg-black flex items-center justify-center ${
                  isVertical ? "p-4 sm:p-6 md:border-r border-white/[0.08]" : ""
                }`}
              >
                <div
                  className={
                    isVertical
                      ? "w-full max-w-[290px] aspect-[9/16] rounded-xl overflow-hidden bg-[#070709]"
                      : "w-full aspect-video bg-[#070709]"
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
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-[#989690]">
                      <p className="text-sm">Invalid YouTube URL configured for this project.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#e2b46d]/15 border border-[#e2b46d]/35 text-[#e2b46d]">
                      {project.format === "short-form" ? "9:16 Short-Form" : "16:9 Long-Form"}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-white/[0.05] text-[#989690]">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#989690] ml-1">
                      <Clock className="w-3 h-3" />
                      {project.duration}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#f5f3ee] tracking-tight pr-8">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#e2b46d]">
                    {project.client} · {project.role}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-[#989690] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5f3ee]/80 mb-2.5">
                      Deliverables
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.deliverables.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#989690]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#e2b46d] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Row */}
                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center flex-wrap gap-2">
                    <Wrench className="w-3.5 h-3.5 text-[#989690]" />
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#f5f3ee]/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#e2b46d] hover:underline"
                  >
                    Open on YouTube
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
