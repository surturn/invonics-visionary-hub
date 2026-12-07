import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { getLearnPageBySlug } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { ARTICLE_PROSE_CLASSES, markdownComponents } from "@/lib/prose";
import {
  FOUNDER_NAME,
  generateBreadcrumbSchema,
  generateGraphSchema,
  SITE_URL,
} from "@/lib/schema";

export const Route = createFileRoute("/learn/$slug")({
  loader: ({ params }) => {
    const page = getLearnPageBySlug(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const { page } = loaderData;
    const url = absoluteUrl(`/learn/${page.slug}`);
    return {
      meta: [
        { title: page.seoTitle },
        { name: "description", content: page.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:title", content: page.title },
        { property: "og:description", content: page.metaDescription },
        { property: "og:url", content: url },
        { property: "article:published_time", content: page.datePublished },
        { property: "article:modified_time", content: page.dateModified },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: LearnPageView,
});

function LearnPageView() {
  const { page } = Route.useLoaderData();
  const url = absoluteUrl(`/learn/${page.slug}`);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: page.title,
      description: page.metaDescription,
      articleSection: page.kind === "wiki" ? "Reference" : "LuckLotter",
      datePublished: page.datePublished,
      dateModified: page.dateModified,
      inLanguage: "en-KE",
      author: { "@type": "Person", name: FOUNDER_NAME },
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntityOfPage: url,
      url,
      about: [
        { "@type": "Thing", name: "Customer retention" },
        ...(page.kind === "article"
          ? [
              {
                "@type": "SoftwareApplication",
                name: "LuckLotter",
                applicationCategory: "BusinessApplication",
              },
            ]
          : []),
      ],
    },
    generateBreadcrumbSchema([
      { name: "Home", item: absoluteUrl("/") },
      { name: "Learn", item: absoluteUrl("/learn") },
      { name: page.title, item: url },
    ]),
  ];
  if (page.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  const updated = new Date(`${page.dateModified}T00:00:00+03:00`).toLocaleDateString("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateGraphSchema(graph)) }}
      />
      <Nav />
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-5">
          <Reveal>
            <Link
              to="/learn"
              className="text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              ← All guides
            </Link>
            <div className="mt-6 text-xs uppercase tracking-[0.25em] text-primary">
              ● {page.eyebrow}
            </div>
            <h1 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1]">
              {page.title}
            </h1>
            <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Updated {updated} · {page.readingMinutes} min read
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className={`mt-10 ${ARTICLE_PROSE_CLASSES}`}>
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {page.body}
              </ReactMarkdown>
            </div>
          </Reveal>

          {page.faqs.length > 0 && (
            <section aria-labelledby="faq-heading" className="mt-14">
              <h2 id="faq-heading" className="font-display text-2xl text-foreground mb-6">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-border/60 rounded-2xl border border-border/60 bg-card">
                {page.faqs.map((f) => (
                  <details key={f.q} className="group px-6 py-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-foreground">
                      <span>{f.q}</span>
                      <span
                        aria-hidden
                        className="mt-0.5 text-primary motion-safe:transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {page.cta && (
            <section className="mt-14 relative overflow-hidden rounded-3xl border border-primary/20 bg-primary/5 p-8 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
              <div className="relative">
                <h2 className="font-display text-2xl md:text-3xl text-foreground">
                  {page.cta.heading}
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground leading-relaxed">
                  {page.cta.body}
                </p>
                <a
                  href={page.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 motion-safe:transition-transform motion-safe:hover:scale-105"
                >
                  {page.cta.label}
                </a>
              </div>
            </section>
          )}

          {page.related && page.related.length > 0 && (
            <nav aria-label="Related guides" className="mt-12">
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Keep reading
              </div>
              <ul className="space-y-2">
                {page.related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to="/learn/$slug"
                      params={{ slug: r.slug }}
                      className="font-semibold text-primary hover:underline underline-offset-4"
                    >
                      {r.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
