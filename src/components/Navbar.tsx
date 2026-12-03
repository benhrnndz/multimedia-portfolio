"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "services", label: "Services", href: "#services" },
  { id: "skills", label: "Suite & Craft", href: "#skills" },
  { id: "about", label: "About", href: "#about" },
];

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section as visitor scrolls
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.15, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 260) setActiveSection("");
    };
    window.addEventListener("scroll", handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopReset);
    };
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,padding] duration-300 ease-out ${
        scrolled
          ? "bg-[var(--nav-bg)] backdrop-blur-md border-b border-line py-3.5"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus-visible:outline-none shrink-0"
          aria-label={PORTFOLIO.profile.name}
        >
          <BrandLogo className="w-7 h-7 text-fg transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium tracking-[-0.01em] text-fg transition-colors">
              {PORTFOLIO.profile.name}
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-muted">
              / {PORTFOLIO.profile.role}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-[13px] transition-colors duration-200 whitespace-nowrap ${
                  isActive ? "text-fg font-medium" : "text-muted hover:text-fg"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] px-4 py-2 text-xs font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 no-underline hover:bg-[var(--btn-hover)] active:scale-[0.97] transition-[background-color,color,transform] duration-150 ease-out"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 -mr-2 text-fg active:scale-95 transition-transform cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Timeline Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className={`pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px] bg-accent/80 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-line px-5 py-6 space-y-4"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between text-base transition-colors ${
                    isActive ? "text-fg font-medium" : "text-fg/80 hover:text-accent"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] px-5 py-2.5 text-sm font-medium no-underline active:scale-[0.98] transition-transform"
            >
              Get in touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
