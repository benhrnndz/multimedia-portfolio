"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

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
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-out ${
        scrolled
          ? "bg-[#08080a]/85 backdrop-blur-md border-b border-white/[0.08] py-3.5"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-baseline gap-2.5 focus-visible:outline-none"
          aria-label={PORTFOLIO.profile.name}
        >
          <span className="text-sm font-medium tracking-[-0.01em] text-[#f2f0eb] group-hover:text-white transition-colors">
            {PORTFOLIO.profile.name}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[#8c8a84]">
            / {PORTFOLIO.profile.role}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-[#8c8a84] hover:text-[#f2f0eb] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#f2f0eb] text-[#08080a] px-4 py-2 text-xs font-medium tracking-[-0.01em] hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-[#f2f0eb] hover:text-white active:scale-95 transition-transform"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0c0c0f]/95 backdrop-blur-xl border-b border-white/[0.08] px-5 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base text-[#f2f0eb]/90 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#f2f0eb] text-[#08080a] px-5 py-2.5 text-sm font-medium active:scale-[0.98] transition-transform"
          >
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
