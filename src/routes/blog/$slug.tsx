import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ARTICLE_PROSE_CLASSES, markdownComponents } from "@/lib/prose";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { absoluteUrl } from "@/lib/site";
import { generateBreadcrumbSchema, generateGraphSchema, SITE_URL } from "@/lib/schema";
import { fetchPost } from "../../server/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await fetchPost({ data: params.slug });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Invonics` },
          ...(loaderData.metadata.excerpt
            ? [{ name: "description", content: loaderData.metadata.excerpt }]
            : []),
          { property: "og:title", content: loaderData.title },
          ...(loaderData.metadata.excerpt
            ? [{ property: "og:description", content: loaderData.metadata.excerpt }]
            : []),
          ...(loaderData.metadata.cover_image?.imgix_url
            ? [{ property: "og:image", content: loaderData.metadata.cover_image.imgix_url }]
            : []),
        ]
      : [],
    links: loaderData ? [{ rel: "canonical", href: absoluteUrl(`/blog/${loaderData.slug}`) }] : [],
  }),
  component: BlogPost,
});

function BlogPost() {
  const post = Route.useLoaderData();

  const blogPostingSchema = {
    "@type": "BlogPosting",
    headline: post.title,
    ...(post.metadata.excerpt ? { description: post.metadata.excerpt } : {}),
    ...(post.metadata.cover_image?.imgix_url ? { image: post.metadata.cover_image.imgix_url } : {}),
    ...(post.published_at ? { datePublished: post.published_at } : {}),
    author: {
      "@type": "Person",
      name: "Sydney Kamau",
    },
    publisher: {
      "@type": "Organization",
      name: "Invonics Technologies",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.jpeg`,
      },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    url: absoluteUrl(`/blog/${post.slug}`),
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: absoluteUrl("/") },
    { name: "Blog", item: absoluteUrl("/blog") },
    { name: post.title, item: absoluteUrl(`/blog/${post.slug}`) },
  ]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateGraphSchema([blogPostingSchema, breadcrumbSchema])),
        }}
      />
      <Nav />
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-5">
          <Reveal>
            <Link
              to="/blog"
              className="text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              ← Back to Blog
            </Link>

            {post.published_at && (
              <time className="mt-6 block text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {new Date(post.published_at).toLocaleDateString("en-GB", {
                  timeZone: "Africa/Nairobi",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            )}
            <h1 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1]">
              {post.title}
            </h1>

            {post.metadata.cover_image?.imgix_url && (
              <img
                src={`${post.metadata.cover_image.imgix_url}?w=1200&auto=format`}
                alt={post.title}
                loading="eager"
                decoding="async"
                width={1200}
                height={675}
                className="mt-8 aspect-[16/9] w-full rounded-2xl border border-border/60 object-cover"
              />
            )}
          </Reveal>

          <Reveal delay={100}>
            <div className={`mt-10 ${ARTICLE_PROSE_CLASSES}`}>
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {post.metadata.content || ""}
              </ReactMarkdown>
            </div>
          </Reveal>
        </article>
      </main>
      <Footer />
    </div>
  );
}
