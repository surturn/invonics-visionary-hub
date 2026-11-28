import { useEffect, useState } from "react";

// Fixed 01..NN rail on the right edge (wide screens only, see .chapter-rail in styles.css).
// It follows the [data-chapter] sections with an IntersectionObserver, never a scroll
// listener. Purely decorative: hidden from assistive tech and not focusable, because the
// nav already offers the real navigation.
export function ChapterRail() {
  const [chapters, setChapters] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Map<string, number>();
    let io: IntersectionObserver | null = null;

    const observe = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
      setChapters(sections.map((el) => el.dataset.chapter!).filter(Boolean));
      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const n = (entry.target as HTMLElement).dataset.chapter!;
            if (entry.isIntersecting) visible.set(n, entry.intersectionRatio);
            else visible.delete(n);
          }
          // The chapter crossing the middle band of the screen wins.
          const current = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
          if (current) setActive(current[0]);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 1] },
      );
      sections.forEach((el) => io!.observe(el));
    };

    // Lazy sections mount after hydration, so re-observe whenever the chapter count changes.
    let lastCount = -1;
    const sync = () => {
      const count = document.querySelectorAll("[data-chapter]").length;
      if (count === lastCount) return;
      lastCount = count;
      observe();
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });

    return () => {
      io?.disconnect();
      mo.disconnect();
    };
  }, []);

  if (chapters.length === 0) return null;

  return (
    <div className="chapter-rail" aria-hidden>
      {chapters.map((n) => (
        <span key={n} className="chapter-rail__tick" data-active={n === active}>
          {n}
        </span>
      ))}
    </div>
  );
}
