"use client";

import { motion } from "framer-motion";

interface BrandLogoProps {
  className?: string;
  animated?: boolean;
  /** Override stroke colors (e.g. for dark intro splash over amber landscape) */
  primaryColor?: string;
  accentColor?: string;
}

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/**
 * Custom geometric "BH" monogram where the left stem of the "H" doubles
 * as a cinema timeline playhead slicing cleanly beside the sculpted "B".
 */
export function BrandLogo({
  className = "w-8 h-8",
  animated = false,
  primaryColor = "currentColor",
  accentColor = "var(--accent)",
}: BrandLogoProps) {
  if (!animated) {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* B — Vertical stem */}
        <path
          d="M 20 24 L 20 72"
          stroke={primaryColor}
          strokeWidth="5"
          strokeLinecap="square"
        />
        {/* B — Upper bowl with editorial waist cut */}
        <path
          d="M 20 24 L 34 24 C 41.2 24 44.8 28.2 44.8 35.2 C 44.8 42 40.8 46 33.8 46 L 26.5 46"
          stroke={primaryColor}
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
        {/* B — Lower bowl */}
        <path
          d="M 26.5 50 L 35.2 50 C 42.8 50 46.5 54.3 46.5 61 C 46.5 67.8 42.4 72 34.8 72 L 20 72"
          stroke={primaryColor}
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="round"
        />

        {/* H — Crossbar & right pillar */}
        <path
          d="M 55 48 L 76 48"
          stroke={primaryColor}
          strokeWidth="5"
          strokeLinecap="square"
        />
        <path
          d="M 76 24 L 76 72"
          stroke={primaryColor}
          strokeWidth="5"
          strokeLinecap="square"
        />

        {/* Timeline Playhead (acts as left stem of H) */}
        <path d="M 50.5 14 L 59.5 14 L 55 20.5 Z" fill={accentColor} />
        <path
          d="M 55 20 L 55 76"
          stroke={accentColor}
          strokeWidth="4.6"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* B — Vertical stem */}
      <motion.path
        d="M 20 24 L 20 72"
        stroke={primaryColor}
        strokeWidth="4.5"
        strokeLinecap="square"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
      />
      {/* B — Upper bowl */}
      <motion.path
        d="M 20 24 L 34 24 C 41.2 24 44.8 28.2 44.8 35.2 C 44.8 42 40.8 46 33.8 46 L 26.5 46"
        stroke={primaryColor}
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
      />
      {/* B — Lower bowl */}
      <motion.path
        d="M 26.5 50 L 35.2 50 C 42.8 50 46.5 54.3 46.5 61 C 46.5 67.8 42.4 72 34.8 72 L 20 72"
        stroke={primaryColor}
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT_EXPO }}
      />

      {/* Timeline Playhead Cap */}
      <motion.path
        d="M 50.5 14 L 59.5 14 L 55 20.5 Z"
        fill={accentColor}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.26, ease: EASE_OUT_EXPO }}
      />
      {/* Timeline Playhead Line (left stem of H) */}
      <motion.path
        d="M 55 20 L 55 76"
        stroke={accentColor}
        strokeWidth="4.2"
        strokeLinecap="square"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.28, ease: EASE_OUT_EXPO }}
      />

      {/* H — Crossbar */}
      <motion.path
        d="M 55 48 L 76 48"
        stroke={primaryColor}
        strokeWidth="4.5"
        strokeLinecap="square"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.42, ease: EASE_OUT_EXPO }}
      />
      {/* H — Right stem */}
      <motion.path
        d="M 76 24 L 76 72"
        stroke={primaryColor}
        strokeWidth="4.5"
        strokeLinecap="square"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.36, ease: EASE_OUT_EXPO }}
      />
    </svg>
  );
}
