import { Reveal } from "./Reveal";
import { ChapterIndex, Eyebrow, chapterProps } from "./Chapter";

export function Vision() {
  return (
    <section
      id="vision"
      {...chapterProps("09")}
      className="chapter relative isolate flex min-h-[90svh] items-center overflow-hidden py-32 md:py-48"
    >
      {/* The hero render returns as a quiet light source. Lazy, so it never competes with LCP. */}
      <div className="vision-light absolute inset-0 -z-10">
        <img
          src="/hero-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          width={1920}
          height={1080}
          className="h-full w-full object-cover object-[30%_50%] opacity-60"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/40 to-background" />

      <div className="mx-auto w-full max-w-7xl px-5">
        <Reveal>
          <div className="flex items-end gap-5">
            <ChapterIndex n="09" />
            <Eyebrow className="mb-2">Our motto</Eyebrow>
          </div>
        </Reveal>
        <Reveal variant="mask" className="mt-10 max-w-5xl">
          <h2 className="headline-lux text-5xl sm:text-6xl md:text-7xl lg:text-[6rem]">
            <span className="text-gradient">Engineering Your </span>
            <span className="text-gradient-accent">Tomorrow, Today.</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="body-lux mt-10 text-base leading-relaxed text-muted-foreground md:text-lg">
            We believe software should fit your business, not the other way around. By building
            custom systems that adapt to how you actually work, we're engineering a smarter future
            for schools, hotels, and growing organizations across Kenya and East Africa.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
