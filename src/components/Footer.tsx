import { PORTFOLIO } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#989690]">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[#e2b46d] tracking-widest">
            {PORTFOLIO.profile.monogram}
          </span>
          <span>
            © {year} {PORTFOLIO.profile.name}. All rights reserved.
          </span>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#989690]/80">
          Edited with precision · 16:9 &amp; 9:16
        </div>
      </div>
    </footer>
  );
}
