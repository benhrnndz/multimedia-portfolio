import { PORTFOLIO } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
        <span className="tabular-nums">
          © {year} {PORTFOLIO.profile.name}
        </span>
        <span className="font-mono text-[11px] text-muted/80">
          {PORTFOLIO.profile.location}
        </span>
      </div>
    </footer>
  );
}
