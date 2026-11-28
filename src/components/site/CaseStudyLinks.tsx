import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { ArrowOrb, Eyebrow } from "./Chapter";
import { getAllPortfolioItems } from "@/lib/content";

// Plain crawlable links to every case study. The cinematic
// Work rail above is visual-only, so without this the deeper pages were only
// reachable through /portfolio.
export function CaseStudyLinks() {
  const projects = getAllPortfolioItems();

  return (
    <section className="relative pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <Eyebrow className="mb-6">Case studies</Eyebrow>
          <h2 className="headline-lux mb-10 text-3xl text-foreground md:text-4xl">
            Read how each project was built.
          </h2>
        </Reveal>
        <ul className="border-t border-border/70">
          {projects.map((project) => (
            <li key={project.slug} className="border-b border-border/70">
              <Link
                to="/portfolio/$slug"
                params={{ slug: project.slug }}
                className="group flex items-center justify-between gap-6 py-6 transition-colors md:py-8"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10">
                  <span className="text-xs tracking-wide text-primary md:w-40">
                    {project.industry}
                  </span>
                  <h3 className="font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-primary md:text-2xl">
                    {project.title}
                  </h3>
                </div>
                <span className="cta-lux">
                  <ArrowOrb />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link to="/portfolio" className="cta-lux group">
            <ArrowOrb />
            <span>All work</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
