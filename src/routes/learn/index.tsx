import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { getAllLearnPages } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { generateBreadcrumbSchema, generateGraphSchema, SITE_URL } from "@/lib/schema";

const TITLE = "Learn: customer retention guides for Kenyan businesses | Invonics";
const DESCRIPTION =
  "Sourced guides on keeping customers coming back: retention metrics, loyalty examples from Kenya and abroad, and how LuckLotter flags overdue regulars.";

export const Route = createFileRoute("/learn/")({
  loader: () => getAllLearnPages(),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/learn") }],
  }),
  component: LearnIndex,
});

function LearnIndex() {
  const pages = Route.useLoaderData();

  const jsonLd = generateGraphSchema([
    {
      "@type": "CollectionPage",
      name: "Learn: Invonics Technologies",
      description: DESCRIPTION,
      url: absoluteUrl("/learn"),
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: pages.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(`/learn/${p.slug}`),
          name: p.title,
        })),
      },
    },
    generateBreadcrumbSchema([
      { name: "Home", item: absoluteUrl("/") },
      { name: "Learn", item: absoluteUrl("/learn") },
    ]),
  ]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.25em] text-primary mb-4">● Learn</div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-gradient leading-[1.04] max-w-3xl mb-6">
              Keep the customers you already earned.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Sourced, practical guides on customer retention for Kenyan barbershops, salons, cafés,
              restaurants and shops. Every figure links to where it came from.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {pages.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link
                  to="/learn/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col rounded-2xl border border-border/60 bg-card p-8 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                    {p.eyebrow}
                  </div>
                  <h2 className="mt-4 font-display text-2xl text-foreground leading-snug group-hover:text-primary motion-safe:transition-colors">
                    {p.title}
                  </h2>
                  <p className="mt-4 flex-1 text-muted-foreground leading-relaxed">{p.summary}</p>
                  <div className="mt-6 text-sm font-semibold text-primary">
                    Read · {p.readingMinutes} min →
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
