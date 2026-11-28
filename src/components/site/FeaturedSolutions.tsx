import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { ArrowOrb, ChapterIndex, Eyebrow, chapterProps } from "./Chapter";
import registryShot from "@/assets/work/school-asset-registry.jpg";
import lucklotterShot from "@/assets/work/lucklotter-overview.webp";

type FeaturedSolution = {
  id: string;
  tag: string;
  title: string;
  pitch: string;
  metric: string;
  img: string;
  imgW: number;
  imgH: number;
  imgAlt: string;
  reverse: boolean;
  // In-page anchor, so old URLs can redirect straight to this solution.
  anchor?: string;
  caseStudySlug?: string;
  // Invite-only products link to their early-access form instead of a demo.
  earlyAccessUrl?: string;
  imgNote?: string;
};

const solutions: FeaturedSolution[] = [
  {
    id: "01",
    tag: "School Systems · AssetFlow",
    title: "Stop losing what you already paid for.",
    pitch:
      "Schools and institutions lose real money every year to equipment that goes missing or quietly disappears off the books, and no one is able to say exactly what happened or when. AssetFlow gives administrators a complete, always-current picture of everything the school owns, from the day it's bought to the day it's retired. The result is fewer unexplained losses, tighter budgets, and a level of accountability schools have never had before.",
    metric: "Full visibility · fewer unexplained losses",
    img: registryShot,
    imgW: 1000,
    imgH: 625,
    imgAlt: "AssetFlow asset registry dashboard — Invonics Technologies",
    caseStudySlug: "school-asset-inventory-system",
    reverse: false,
  },
  {
    id: "02",
    tag: "Client Engagement · LuckLotter",
    title: "Bring your regulars back before they drift away.",
    pitch:
      "Every business has regulars who quietly stop coming, and most owners only notice months later. LuckLotter learns each customer's normal visit rhythm from your sales or booking records, flags the regulars who have gone quiet, and lines up a win-back offer for each one, ready to send by SMS or WhatsApp. Your team redeems the offer at the till, and the dashboard shows exactly who came back. Built first for salons, barbershops and spas, and now opening to cafes, restaurants and food joints.",
    metric: "Beauty and food businesses · invite-only pilot",
    img: lucklotterShot,
    imgW: 1400,
    imgH: 778,
    imgAlt: "LuckLotter dashboard showing how many flagged regulars came back after an offer",
    imgNote: "Demo business and data",
    anchor: "lucklotter",
    earlyAccessUrl: "https://lucklotter.vercel.app/pilot?src=invonics-site",
    reverse: true,
  },
];

function monogram(tag: string): string {
  const product = tag.split("·").pop()?.trim() ?? tag;
  return (
    product
      .split(/\s+/)
      .filter((w) => /^[A-Za-z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || "IN"
  );
}

export function FeaturedSolutions() {
  return (
    <section {...chapterProps("04")} className="chapter relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="flex items-end gap-5">
            <ChapterIndex n="04" />
            <Eyebrow className="mb-2">Flagship solutions</Eyebrow>
          </div>
        </Reveal>
        <Reveal variant="mask" className="mt-10 max-w-4xl">
          <h2 className="headline-lux text-gradient text-4xl md:text-5xl lg:text-6xl">
            Systems built around one outcome: protecting your revenue.
          </h2>
        </Reveal>

        <div className="mt-24 space-y-32 md:mt-32 md:space-y-48">
          {solutions.map((s) => (
            <div key={s.id} id={s.anchor} className="scroll-mt-28">
              <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10">
                <Reveal
                  variant={s.reverse ? "right" : "left"}
                  className={
                    s.reverse ? "md:order-2 md:col-span-7 md:col-start-6" : "md:col-span-7"
                  }
                >
                  {s.img ? (
                    <div className="device-frame">
                      <div className="device-core">
                        <img
                          src={s.img}
                          alt={s.imgAlt}
                          loading="lazy"
                          decoding="async"
                          width={s.imgW}
                          height={s.imgH}
                          className="h-full w-full object-cover object-top"
                        />
                        {s.imgNote && (
                          <span className="absolute bottom-3 right-3 rounded-full bg-background/80 px-3 py-1 text-[11px] text-muted-foreground">
                            {s.imgNote}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="device-frame">
                      <div className="device-core grid aspect-[16/10] place-items-center bg-gradient-to-br from-secondary/70 via-background to-background">
                        <span className="select-none font-display text-6xl font-semibold text-gradient">
                          {monogram(s.tag)}
                        </span>
                      </div>
                    </div>
                  )}
                </Reveal>

                <Reveal
                  delay={120}
                  className={
                    s.reverse ? "md:order-1 md:col-span-5" : "md:col-span-4 md:col-start-9"
                  }
                >
                  <div className="text-xs tracking-wide text-muted-foreground">
                    <span className="tabular-nums text-primary">{s.id}</span>
                    <span className="mx-2 opacity-40">/</span>
                    {s.tag}
                  </div>
                  <h3 className="headline-lux mt-5 text-3xl text-foreground md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="body-lux mt-6 text-base leading-relaxed text-muted-foreground">
                    {s.pitch}
                  </p>
                  <div className="mt-6 text-xs tracking-wide text-primary">{s.metric}</div>
                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                    {s.earlyAccessUrl && (
                      <a
                        href={s.earlyAccessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-lux group"
                      >
                        <ArrowOrb />
                        <span>Request early access</span>
                      </a>
                    )}
                    {s.caseStudySlug && (
                      <Link
                        to="/portfolio/$slug"
                        params={{ slug: s.caseStudySlug }}
                        className="cta-lux group"
                      >
                        <ArrowOrb />
                        <span>View case study</span>
                      </Link>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
