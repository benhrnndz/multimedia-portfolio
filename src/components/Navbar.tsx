"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Skills & Tools", href: "#skills" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#070709]/85 backdrop-blur-xl border-b border-white/[0.07] py-3.5"
          : "bg-gradient-to-b from-[#070709]/90 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={PORTFOLIO.profile.name}
        >
          <span className="w-9 h-9 rounded-full border border-[#e2b46d]/40 bg-[#e2b46d]/10 flex items-center justify-center font-mono text-xs tracking-widest text-[#e2b46d] group-hover:bg-[#e2b46d] group-hover:text-[#070709] transition-colors duration-300">
            {PORTFOLIO.profile.monogram}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#f5f3ee]">
              {PORTFOLIO.profile.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#989690]">
              Video Editor
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#989690] hover:text-[#f5f3ee] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] text-[#070709] px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-[#e2b46d] transition-colors duration-300"
          >
            Hire Me
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-[#f5f3ee] hover:border-white/25 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0b0b0f]/95 backdrop-blur-xl border-b border-white/[0.08] px-6 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base text-[#f5f3ee]/90 hover:text-[#e2b46d] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e2b46d] text-[#070709] px-5 py-3 text-sm font-semibold"
          >
            Let&apos;s Work Together
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
