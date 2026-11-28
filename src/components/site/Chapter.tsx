import type { ReactNode } from "react";

// Home page chapters. Each numbered section carries data-chapter so ChapterRail can follow
// it, and shows its number as a faint numeral beside the heading. The numeral is decorative
// (aria-hidden), so headings and their text stay exactly as they were for search engines.

export function chapterProps(n: string) {
  return { "data-chapter": n } as const;
}

export function ChapterIndex({ n, className = "" }: { n: string; className?: string }) {
  return (
    <span aria-hidden className={`chapter-index ${className}`}>
      {n}
    </span>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`eyebrow ${className}`}>{children}</div>;
}

export function ArrowOrb({ solid = false }: { solid?: boolean }) {
  return (
    <span aria-hidden className={`cta-orb ${solid ? "cta-orb--solid" : ""}`}>
      <svg
        className="h-3.5 w-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
