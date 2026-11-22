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
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Metadata Line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/[0.08]"
        >
          <div className="inline-flex items-center gap-2.5 text-xs text-[#f2f0eb]/85">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d9a85b]" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <div className="font-mono text-[11px] text-[#8c8a84] tabular-nums">
            {profile.location}
          </div>
        </motion.div>

        {/* Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="lg:col-span-8"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.035em] leading-[1.03] text-[#f2f0eb]">
              {profile.headline.prefix}{" "}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-[#f2f0eb]">
                {profile.headline.emphasis}
              </span>{" "}
              {profile.headline.suffix}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 space-y-6"
          >
            <p className="text-sm sm:text-[15px] text-[#8c8a84] leading-relaxed">
              {profile.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onPlayShowreel(showreel)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#f2f0eb] text-[#08080a] pl-4 pr-5 py-2.5 text-xs font-medium hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Showreel</span>
                <span className="font-mono text-[11px] text-[#08080a]/60 tabular-nums">
                  {showreel.duration}
                </span>
              </button>

              <a
                href="#work"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-4 py-2.5 text-xs font-medium text-[#f2f0eb]/90 hover:border-white/25 hover:text-white active:scale-[0.97] transition-[border-color,color,transform] duration-150 ease-out"
              >
                Selected Work
                <ArrowDown className="w-3.5 h-3.5 text-[#8c8a84]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Cinema Showreel Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-12 sm:mt-16"
        >
          <button
            type="button"
            onClick={() => onPlayShowreel(showreel)}
            className="group relative block w-full aspect-[16/9] sm:aspect-[21/9] rounded-lg overflow-hidden bg-[#101013] border border-white/[0.09] text-left cursor-pointer active:scale-[0.995] transition-transform duration-200 ease-out focus-visible:outline-none"
            aria-label={`Play ${showreel.title}`}
          >
            <img
              src={reelThumb}
              alt={showreel.title}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.02] transition-[opacity,transform] duration-500 ease-out"
            />

            {/* Subtle Cinema Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/90 via-[#08080a]/15 to-transparent" />

            {/* Center Play Trigger */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/25 bg-[#08080a]/60 backdrop-blur-md flex items-center justify-center text-[#f2f0eb] group-hover:scale-105 group-hover:bg-[#f2f0eb] group-hover:text-[#08080a] group-hover:border-transparent transition-[transform,background-color,color] duration-200 ease-out">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
            </div>

            {/* Quiet Bottom Bar */}
            <div className="absolute bottom-4 sm:bottom-5 inset-x-5 sm:inset-x-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#d9a85b]">
                  Showreel · {showreel.year}
                </p>
                <p className="text-base sm:text-lg font-medium text-[#f2f0eb] mt-0.5">
                  {showreel.title}
                </p>
              </div>
              <span className="font-mono text-xs text-[#f2f0eb]/75 tabular-nums">
                {showreel.duration} · {showreel.metric}
              </span>
            </div>
          </button>
        </motion.div>

        {/* Editorial Credits / Metrics Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/[0.08]"
        >
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#f2f0eb] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#8c8a84]">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
