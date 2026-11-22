"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
    setMounted(true);

    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next: Theme = theme === "dark" ? "light" : "dark";

    // Enable synchronized crossfade across all elements for 400ms
    root.classList.add("theme-transitioning");
    root.classList.toggle("light", next === "light");
    root.classList.toggle("dark", next === "dark");
    setTheme(next);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, 420);

    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative w-8 h-8 rounded-full border border-line flex items-center justify-center text-muted hover:text-fg hover:border-line-strong active:scale-95 transition-[color,border-color,transform] duration-150 ease-out cursor-pointer overflow-hidden shrink-0"
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted && (
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
            transition={{ duration: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="flex items-center justify-center"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
