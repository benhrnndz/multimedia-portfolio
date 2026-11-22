"use client";

import { motion } from "framer-motion";
import { Play, ArrowDownRight, Sparkles } from "lucide-react";
import { PORTFOLIO, type VideoProject } from "@/data/portfolio";
import { getVideoThumbnail } from "@/lib/video";

interface HeroProps {
  onPlayShowreel: (project: VideoProject) => void;
}

export function Hero({ onPlayShowreel }: HeroProps) {
  const { profile, showreel } = PORTFOLIO;
  const reelThumb = getVideoThumbnail(showreel.youtubeUrl, showreel.thumbnail);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 overflow-hidden">
      {/* Ambient cinematic lighting */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(226,180,109,0.55) 0%, rgba(184,139,71,0.12) 45%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-10"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5f3ee]/85">
              {profile.availability}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#989690]">
            <span>{profile.location}</span>
            <span className="text-white/20">•</span>
            <span>24FPS · 4K MASTER</span>
          </div>
        </motion.div>

        {/* Main Editorial Headline */}
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="text-4xl sm:text-6xl lg:text-[74px] font-semibold tracking-[-0.03em] leading-[1.03] text-[#f5f3ee]"
          >
            {profile.headline.prefix}{" "}
            <span className="font-serif italic font-normal text-[#e2b46d] tracking-normal">
              {profile.headline.emphasis}
            </span>{" "}
            {profile.headline.suffix}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mt-6 text-base sm:text-lg text-[#989690] max-w-2xl leading-relaxed"
          >
            {profile.subheadline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onPlayShowreel(showreel)}
              className="group inline-flex items-center gap-3 rounded-full bg-[#e2b46d] text-[#070709] pl-5 pr-6 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#f0c888] transition-all duration-300 cursor-pointer shadow-[0_0_40px_rgba(226,180,109,0.22)]"
            >
              <span className="w-7 h-7 rounded-full bg-[#070709] text-[#e2b46d] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              Watch Showreel
              <span className="font-mono text-[11px] opacity-75">{showreel.duration}</span>
            </button>

            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] text-[#f5f3ee] px-6 py-3.5 text-sm font-medium hover:border-[#e2b46d]/50 hover:bg-white/[0.06] transition-all duration-300"
            >
              Explore Selected Work
              <ArrowDownRight className="w-4 h-4 text-[#e2b46d]" />
            </a>
          </motion.div>
        </div>

        {/* Cinema Showreel Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.32 }}
          className="mt-14"
        >
          <button
            type="button"
            onClick={() => onPlayShowreel(showreel)}
            className="group relative block w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10 bg-[#0e0e12] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e2b46d]/60"
            aria-label={`Play ${showreel.title}`}
          >
            <img
              src={reelThumb}
              alt={showreel.title}
              className="w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-[1.03] transition-all duration-700"
            />

            {/* Cinema Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-[#070709]/30" />

            {/* Subtle Viewfinder Corners */}
            <div className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-white/35" />
            <div className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-white/35" />
            <div className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-white/35" />
            <div className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-white/35" />

            {/* Top Viewfinder Metadata */}
            <div className="absolute top-5 left-7 right-7 flex items-center justify-between font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/75">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                REEL · {showreel.year}
              </span>
              <span className="hidden sm:inline">TC 00:00:{showreel.duration.replace(":", ":")}</span>
            </div>

            {/* Center Play Reticle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#e2b46d]/60 bg-[#070709]/65 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-[#e2b46d] group-hover:text-[#070709] text-[#f5f3ee] transition-all duration-500 shadow-2xl">
                <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-1" />
              </div>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-5 left-7 right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b46d] flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  Featured Showreel
                </p>
                <p className="text-lg sm:text-xl font-medium text-[#f5f3ee] mt-0.5">
                  {showreel.title}
                </p>
              </div>
              <span className="font-mono text-xs text-white/75">
                {showreel.metric}
              </span>
            </div>
          </button>
        </motion.div>

        {/* Credibility Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/[0.08] pt-8"
        >
          {profile.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f3ee]">
                {stat.value}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#989690]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
