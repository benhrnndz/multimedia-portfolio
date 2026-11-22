"use client";

import { motion } from "framer-motion";
import { Play, ArrowDown } from "lucide-react";
import { PORTFOLIO, type VideoProject } from "@/data/portfolio";
import { getVideoThumbnail } from "@/lib/video";

interface HeroProps {
  onPlayShowreel: (project: VideoProject) => void;
}

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function Hero({ onPlayShowreel }: HeroProps) {
  const { profile, showreel } = PORTFOLIO;
  const reelThumb = getVideoThumbnail(showreel.youtubeUrl, showreel.thumbnail);

  return (
    <>
      {/* FULL-VIEWPORT LANDING SCREEN */}
      <section className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10">
        {/* Top Metadata Line */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line"
          >
            <div className="inline-flex items-center gap-2.5 text-xs text-fg-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <div className="font-mono text-[11px] text-muted tabular-nums">
              {profile.location}
            </div>
          </motion.div>
        </div>

        {/* Centerpiece Editorial Title Block */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full my-auto py-12 sm:py-16">
          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-6"
            >
              {profile.name} · {profile.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-6xl lg:text-[78px] font-medium tracking-[-0.035em] leading-[1.02] text-fg"
            >
              {profile.headline.prefix}{" "}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-fg">
                {profile.headline.emphasis}
              </span>{" "}
              {profile.headline.suffix}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="mt-7 text-base sm:text-lg text-muted max-w-2xl leading-relaxed"
            >
              {profile.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onPlayShowreel(showreel)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] pl-5 pr-6 py-3 text-xs sm:text-sm font-medium hover:bg-[var(--btn-hover)] active:scale-[0.97] transition-[background-color,color,transform] duration-150 ease-out cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Showreel</span>
                <span className="font-mono text-[11px] opacity-65 tabular-nums">
                  {showreel.duration}
                </span>
              </button>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-xs sm:text-sm font-medium text-fg hover:bg-wash active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out whitespace-nowrap"
              >
                Explore Selected Work
                <ArrowDown className="w-3.5 h-3.5 text-muted" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue & Quick Credits */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="pt-5 border-t border-line flex items-center justify-between gap-4"
          >
            <a
              href="#showreel"
              className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-fg transition-colors"
            >
              <span className="inline-flex flex-col items-center">
                <ArrowDown className="w-3.5 h-3.5 text-accent group-hover:translate-y-0.5 transition-transform" />
              </span>
              <span>Scroll to explore</span>
            </a>

            <div className="hidden sm:flex items-center gap-6 font-mono text-[11px] text-muted tabular-nums">
              <span>16:9 Long-Form</span>
              <span className="opacity-35">/</span>
              <span>9:16 Short-Form</span>
              <span className="opacity-35">/</span>
              <span>Color &amp; Sound</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SHOWREEL & METRICS SECTION (First scroll stop) */}
      <section id="showreel" className="py-16 sm:py-24 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <button
              type="button"
              onClick={() => onPlayShowreel(showreel)}
              className="group relative block w-full aspect-[16/9] sm:aspect-[21/9] rounded-lg overflow-hidden bg-[#101013] border border-line text-left cursor-pointer active:scale-[0.995] transition-transform duration-200 ease-out focus-visible:outline-none"
              aria-label={`Play ${showreel.title}`}
            >
              <img
                src={reelThumb}
                alt={showreel.title}
                className="w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-[1.02] transition-[opacity,transform] duration-500 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/90 via-[#08080a]/15 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/30 bg-[#08080a]/60 backdrop-blur-md flex items-center justify-center text-[#f2f0eb] group-hover:scale-105 group-hover:bg-[#f2f0eb] group-hover:text-[#08080a] group-hover:border-transparent transition-[transform,background-color,color] duration-200 ease-out">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>

              <div className="absolute bottom-4 sm:bottom-5 inset-x-5 sm:inset-x-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e2b46d]">
                    Showreel · {showreel.year}
                  </p>
                  <p className="text-base sm:text-lg font-medium text-[#f2f0eb] mt-0.5">
                    {showreel.title}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#f2f0eb]/80 tabular-nums">
                  {showreel.duration} · {showreel.metric}
                </span>
              </div>
            </button>
          </motion.div>

          {/* Editorial Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-line">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-fg tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
