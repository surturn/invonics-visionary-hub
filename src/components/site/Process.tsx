import { Reveal } from "./Reveal";
import { ChapterIndex, Eyebrow, chapterProps } from "./Chapter";

const steps = [
  {
    n: "01",
    t: "Challenge",
    d: "We start by questioning assumptions, both yours and ours. What do you actually need? What are you doing today that you shouldn't be? We push back before we build.",
  },
  {
    n: "02",
    t: "Discover",
    d: "We dig into the real pain, not just the symptoms. Interviews, system audits, and watching how your team actually works day-to-day, not how a process document says they should.",
  },
  {
    n: "03",
    t: "Simplify",
    d: "We strip away complexity until the problem is obvious. Most projects don't need more software. They need less, better connected.",
  },
  {
    n: "04",
    t: "Create",
    d: "We close the gap between what your business has and what it needs. Integrate first. Build new only when what you're on is genuinely beyond repair.",
  },
];

export function Process() {
  return (
    <section id="process" {...chapterProps("03")} className="chapter relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="flex items-end gap-5">
            <ChapterIndex n="03" />
            <Eyebrow className="mb-2">Process</Eyebrow>
          </div>
        </Reveal>
        <Reveal variant="mask" className="mt-10 max-w-4xl">
          <h2 className="headline-lux text-gradient text-4xl md:text-5xl lg:text-6xl">
            How we think about your problem, before we write a line of code.
          </h2>
        </Reveal>

        <ol className="mt-20 grid grid-cols-1 border-t border-border/70 md:mt-28 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              as="li"
              delay={i * 90}
              className="border-b border-border/70 py-8 md:border-b-0 md:border-l md:px-7 md:py-10 md:first:border-l-0 md:first:pl-0"
            >
              <div className="font-display text-sm tabular-nums text-primary">{s.n}</div>
              <div className="mt-6 font-display text-2xl tracking-tight text-foreground">{s.t}</div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
