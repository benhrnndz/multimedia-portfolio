"use client";

import { ArrowUp, RotateCcw } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-3 tabular-nums">
          <span>
            © {year} {PORTFOLIO.profile.name}
          </span>
          <span className="opacity-35">·</span>
          <span className="font-mono text-[11px] text-muted/80">
            {PORTFOLIO.profile.location}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted hover:text-fg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Replay intro</span>
          </button>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted hover:text-fg transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3 text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
}
