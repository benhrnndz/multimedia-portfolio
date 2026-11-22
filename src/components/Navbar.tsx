"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Suite & Craft", href: "#skills" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted hover:text-fg transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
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
            className="p-2 -mr-2 text-fg active:scale-95 transition-transform"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-line px-5 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base text-fg hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] px-5 py-2.5 text-sm font-medium no-underline active:scale-[0.98] transition-transform"
          >
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
