import type { Components } from "react-markdown";
import { createElement } from "react";

// Hand-rolled markdown typography — no @tailwindcss/typography plugin installed,
// so headings/lists/code inside the rendered markdown are styled via descendant selectors.
export const ARTICLE_PROSE_CLASSES =
  "[&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-4 " +
  "[&_h3]:font-display [&_h3]:text-xl [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:mb-3 " +
  "[&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_p]:mb-5 " +
  "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ul]:text-muted-foreground [&_ul]:space-y-2 " +
  "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_ol]:text-muted-foreground [&_ol]:space-y-2 " +
  "[&_strong]:text-foreground [&_strong]:font-semibold " +
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 " +
  "[&_code]:bg-secondary [&_code]:text-foreground [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[0.85em] " +
  "[&_pre]:bg-secondary [&_pre]:border [&_pre]:border-border/60 [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:mb-6 " +
  "[&_pre_code]:bg-transparent [&_pre_code]:p-0 " +
  "[&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground [&_blockquote]:mb-5 " +
  "[&_table]:w-full [&_table]:text-sm [&_th]:border-b [&_th]:border-border [&_th]:text-left [&_th]:py-2 [&_th]:pr-4 [&_th]:text-foreground " +
  "[&_td]:border-b [&_td]:border-border/60 [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top [&_td]:text-muted-foreground " +
  "[&_hr]:border-border [&_hr]:my-8";

/**
 * Shared react-markdown overrides for long-form pages (blog posts, /learn pages).
 * Tables scroll sideways on small screens instead of breaking the layout, and
 * external links open in a new tab.
 */
export const markdownComponents: Components = {
  table: ({ node: _node, ...props }) =>
    createElement(
      "div",
      { className: "mb-6 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" },
      createElement("table", props),
    ),
  a: ({ node: _node, href, ...props }) => {
    const external = typeof href === "string" && /^https?:\/\//.test(href);
    return createElement("a", {
      href,
      ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
      ...props,
    });
  },
};
