"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";

const CINEMA_EASE = [0.76, 0, 0.24, 1] as const;
const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function IntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Respect reduced motion preference immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1650);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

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
          transition={{ duration: 0.72, ease: CINEMA_EASE }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] bg-[#08080a] text-[#f2f0eb] flex flex-col items-center justify-center select-none cursor-pointer"
          aria-label="Opening title sequence"
        >
          {/* Subtle top/bottom letterbox hairline cues */}
          <div className="pointer-events-none absolute top-8 inset-x-8 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#8c8a84] uppercase">
            <span>{PORTFOLIO.profile.monogram} STUDIO</span>
            <span className="tabular-nums">24FPS</span>
          </div>

          {/* Center Emblem & Title */}
          <div className="flex flex-col items-center">
            {/* Precision Drawn Aperture Frame + Monogram */}
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg
                viewBox="0 0 80 80"
                className="absolute inset-0 w-full h-full"
                fill="none"
                aria-hidden="true"
              >
                <motion.rect
                  x="1"
                  y="1"
                  width="78"
                  height="78"
                  rx="14"
                  stroke="rgba(242, 240, 235, 0.22)"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                />
                <motion.rect
                  x="9"
                  y="9"
                  width="62"
                  height="62"
                  rx="8"
                  stroke="#d9a85b"
                  strokeOpacity="0.6"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT_EXPO }}
                />
              </svg>

              <motion.span
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="font-serif italic text-3xl tracking-tight text-[#f2f0eb]"
              >
                {PORTFOLIO.profile.monogram}
              </motion.span>
            </div>

            {/* Name Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 10, letterSpacing: "0.34em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.22em" }}
              transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="mt-6 text-xs sm:text-sm font-medium uppercase text-[#f2f0eb]"
            >
              {PORTFOLIO.profile.name}
            </motion.p>

            {/* Hairline Progress Rule */}
            <div className="mt-4 w-28 h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, delay: 0.25, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-[#d9a85b]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8c8a84]"
            >
              {PORTFOLIO.profile.role}
            </motion.p>
          </div>

          {/* Quiet Skip Hint */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 0.4, delay: 0.65 }}
            className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8c8a84]"
          >
            Click anywhere to skip
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
