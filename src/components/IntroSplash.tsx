"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";
import { BrandLogo } from "@/components/BrandLogo";

const CINEMA_EASE = [0.76, 0, 0.24, 1] as const;
const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

const SESSION_KEY = "bh_intro_seen";

interface IntroSplashProps {
  replayKey?: number;
}

export function IntroSplash({ replayKey = 0 }: IntroSplashProps) {
  const [visible, setVisible] = useState(true);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isManualReplay = replayKey > 0;

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || (!isManualReplay && alreadySeen)) {
      setVisible(false);
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      dismiss();
    }, 1950);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [replayKey]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinema-intro"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.78, ease: CINEMA_EASE }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] bg-[#160c05] text-[#f8f3ea] flex flex-col items-center justify-center select-none cursor-pointer overflow-hidden"
          aria-label="Opening title sequence"
        >
          {/* Single-hue golden-amber landscape with slow Ken Burns drift */}
          <motion.img
            src="/intro-landscape.jpg"
            alt=""
            initial={{ scale: 1.09, opacity: 0.72 }}
            animate={{ scale: 1.01, opacity: 0.92 }}
            transition={{ duration: 2.1, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
            aria-hidden="true"
          />

          {/* Warm espresso cinema vignette for editorial contrast */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(22, 12, 5, 0.28) 0%, rgba(16, 8, 3, 0.64) 62%, rgba(10, 5, 2, 0.86) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Top letterbox cue */}
          <div className="pointer-events-none relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-8 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#f8f3ea]/75 uppercase">
            <span>{PORTFOLIO.profile.monogram} STUDIO</span>
            <span className="tabular-nums">24FPS · 4K</span>
          </div>

          {/* Center Custom Animated BH Playhead Emblem */}
          <div className="relative z-10 my-auto flex flex-col items-center px-6">
            <div className="relative w-28 h-28 flex items-center justify-center rounded-2xl bg-[#160c05]/50 backdrop-blur-md border border-[#f8f3ea]/15 shadow-2xl">
              <BrandLogo
                animated
                className="w-20 h-20"
                primaryColor="#fdf9f2"
                accentColor="#f3c178"
              />
            </div>

            {/* Name Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 10, letterSpacing: "0.34em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.22em" }}
              transition={{ duration: 0.7, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="mt-7 text-xs sm:text-sm font-medium uppercase text-[#fdf9f2] drop-shadow-sm"
            >
              {PORTFOLIO.profile.name}
            </motion.p>

            {/* Hairline Progress Rule */}
            <div className="mt-4 w-32 h-[1px] bg-[#f8f3ea]/25 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, delay: 0.28, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-[#f3c178]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.58 }}
              className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f8f3ea]/80"
            >
              {PORTFOLIO.profile.role}
            </motion.p>
          </div>

          {/* Quiet Skip Hint */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="relative z-10 pb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f8f3ea]/70"
          >
            Click anywhere to skip
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
