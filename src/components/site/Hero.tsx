import { Magnetic } from "./MotionSystem";
import { ArrowOrb, ChapterIndex, Eyebrow, chapterProps } from "./Chapter";

export function Hero() {
  return (
    <section
      id="top"
      {...chapterProps("01")}
      className="chapter relative isolate overflow-hidden pt-28 pb-14 md:min-h-[100svh] md:pt-36 md:pb-16"
    >
      {/* One hero visual, like a product render. Same file, size and priority as before, so
          it stays the preloaded LCP image. */}
      <div className="hero-visual absolute inset-0 -z-10">
        <img
          src="/hero-bg.jpg"
          alt="Invonics Technologies software studio — Nairobi, Kenya"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width={1920}
          height={1080}
          className="hero-visual__img h-full w-full object-cover object-[70%_50%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/75 to-background/10 md:via-background/55" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-background to-transparent" />

      <div className="mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-between px-5 md:min-h-[calc(100svh-13rem)]">
        <div className="flex flex-1 flex-col justify-center">
          <div className="flex items-end gap-5">
            <ChapterIndex n="01" />
            <Eyebrow className="mb-2">Software studio · Nairobi, Kenya</Eyebrow>
          </div>

          <div className="mt-8 max-w-4xl md:mt-10">
            <h1 className="sr-only">
              Custom Software Development & AI Automation Company in Nairobi, Kenya
            </h1>
            <h2 className="headline-lux hero-mask text-gradient text-[12vw] sm:text-6xl md:text-7xl lg:text-[5.75rem]">
              Software That Fits How You Actually Work.
            </h2>
            <p className="body-lux hero-rise mt-8 text-base leading-relaxed text-muted-foreground md:text-lg">
              Your business probably already runs on a system, and maybe even a few of them. The
              problem is, they rarely fit your day-to-day operations. We close that gap by
              connecting and customising what you already have. We only build from scratch when your
              current software can&rsquo;t be saved. Fewer losses, faster operations, and full
              visibility.
            </p>

            <div className="hero-rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 [--rise-delay:120ms]">
              <Magnetic
                href="https://cal.com/invonics-booking/30min"
                className="group inline-flex items-center gap-4 rounded-full bg-foreground py-1.5 pl-6 pr-1.5 text-sm font-medium text-background transition-transform duration-150 active:scale-[0.97]"
              >
                <span>Book a Strategy Call</span>
                <ArrowOrb solid />
              </Magnetic>
              <a href="#work" className="cta-lux group">
                <ArrowOrb />
                <span>Explore Our Solutions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-rise mt-16 grid grid-cols-1 gap-6 border-t border-border/70 pt-6 sm:grid-cols-3 md:mt-20 [--rise-delay:240ms]">
          <SpecLine k="Discipline" v="Software · Infra · Brand" />
          <SpecLine k="Sectors" v="Schools · Hospitality · Enterprise" />
          <SpecLine k="Coverage" v="Nairobi · Kenya-wide" />
        </div>
      </div>
    </section>
  );
}

function SpecLine({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground">{k}</div>
      <div className="mt-1.5 text-sm text-foreground">{v}</div>
    </div>
  );
}
