import { Reveal } from "./Reveal";
import { ChapterIndex, Eyebrow, chapterProps } from "./Chapter";

export function Belief() {
  return (
    <section
      id="belief"
      {...chapterProps("02")}
      className="chapter relative flex min-h-[80svh] items-center overflow-hidden py-32 md:py-48"
    >
      <div className="mx-auto w-full max-w-7xl px-5">
        <Reveal>
          <div className="flex items-end gap-5">
            <ChapterIndex n="02" />
            <Eyebrow className="mb-2">What we believe</Eyebrow>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal variant="mask" className="lg:col-span-9">
            <h2 className="headline-lux text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem]">
              <span className="text-gradient">Software should fit the business. </span>
              <span className="text-gradient-accent">Not the other way around.</span>
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <p className="body-lux text-base leading-relaxed text-muted-foreground md:text-lg">
              Most organisations aren&rsquo;t short on software. They&rsquo;re short on software
              that actually fits them. And most have quietly learned to work around the gap instead
              of demanding better. We exist to close that gap for schools, hospitality groups, and
              growing businesses across Kenya and East Africa.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
