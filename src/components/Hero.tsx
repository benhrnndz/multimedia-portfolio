"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function Hero() {
  const { profile } = PORTFOLIO;

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12">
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
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] px-5 py-3 text-xs sm:text-sm font-medium hover:bg-[var(--btn-hover)] active:scale-[0.97] transition-[background-color,color,transform] duration-150 ease-out whitespace-nowrap no-underline"
            >
              <span>Explore Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-5 py-3 text-xs sm:text-sm font-medium text-fg hover:bg-wash active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out whitespace-nowrap"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metrics Strip & Scroll Cue */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 pb-6 border-t border-line"
        >
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-fg tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.48 }}
          className="pt-4 border-t border-line flex items-center justify-between gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-fg transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-accent group-hover:translate-y-0.5 transition-transform" />
            <span>Scroll to selected work</span>
          </a>

          <div className="hidden sm:flex items-center gap-5 font-mono text-[11px] text-muted">
            <span>DaVinci Resolve</span>
            <span className="opacity-35">/</span>
            <span>CapCut Pro</span>
            <span className="opacity-35">/</span>
            <span>Write · Direct · Edit</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
