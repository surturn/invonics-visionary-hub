import { Reveal } from "./Reveal";
import { ChapterIndex, Eyebrow, chapterProps } from "./Chapter";
import motion from "@/assets/showcase-motion.jpg";
import poster from "@/assets/showcase-poster.jpg";
import brand from "@/assets/showcase-brand.jpg";

export function Showcase() {
  return (
    <section {...chapterProps("08")} className="chapter relative py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="mb-10 flex items-end gap-5">
            <ChapterIndex n="08" />
            <Eyebrow className="mb-2">Creative studio</Eyebrow>
          </div>
          <h2 className="headline-lux text-gradient text-4xl md:text-5xl lg:text-6xl max-w-3xl">
            Visual systems with a sense of taste.
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-12 gap-4 md:gap-5">
          <Reveal className="col-span-12 md:col-span-5">
            <Tile img={motion} imgW={1024} imgH={1280} title="Motion Reel · 04" tag="Motion" tall />
          </Reveal>
          <Reveal delay={100} className="col-span-12 md:col-span-7 grid grid-rows-2 gap-4 md:gap-5">
            <Tile
              img={brand}
              imgW={1280}
              imgH={896}
              title="Identity System for Sirine"
              tag="Branding"
            />
            <div className="grid grid-cols-2 gap-4 md:gap-5">
              <Tile img={poster} imgW={900} imgH={1125} title="Poster Series" tag="Print" />
              <div className="rounded-3xl glass p-7 flex flex-col justify-between min-h-[220px]">
                <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  <span className="text-primary">●</span>&nbsp; Campaign
                </div>
                <div>
                  <div className="font-display text-2xl md:text-3xl text-foreground leading-tight">
                    “Made for the
                    <br />
                    <span className="text-gradient-accent">next decade.</span>”
                  </div>
                  <div className="mt-4 text-xs text-muted-foreground">
                    Anthem · Q3 brand campaign · 12 assets
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Tile({
  img,
  imgW,
  imgH,
  title,
  tag,
  tall = false,
}: {
  img: string;
  imgW: number;
  imgH: number;
  title: string;
  tag: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl glass ${
        tall ? "h-full min-h-[460px]" : "h-full min-h-[220px]"
      }`}
    >
      <img
        src={img}
        alt={`${title} — Invonics Technologies, Nairobi Kenya`}
        loading="lazy"
        decoding="async"
        width={imgW}
        height={imgH}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="text-[11px] uppercase tracking-[0.22em] text-primary/90">{tag}</div>
        <div className="mt-1 font-display text-lg text-foreground">{title}</div>
      </div>
    </div>
  );
}
