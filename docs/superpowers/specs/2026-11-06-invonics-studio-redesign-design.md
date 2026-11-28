# Invonics site redesign: software studio positioning

Date: 2026-11-06. Repo: invonics-visionary-hub (TanStack Start on a Cloudflare Worker, live at https://invonicstechnologies.com). Status: draft for approval.

## Intent and why

Invonics Technologies is a Kenyan software studio. It audits a business, then builds the product that fits what the audit finds. The work serves two goals:

1. Earn more revenue, or get more out of the client base the business already has.
2. Help the business account for the assets it owns, so it loses less, is more accountable and, where possible, runs more efficiently.

The site must sell the studio, not a product. Two products exist as proof of the method:

- LuckLotter (live at https://lucklotter.invonicstechnologies.com, invite-only, rolling out to its first pilot users). An AI retention tool: it learns each customer's visit rhythm from till or booking data, flags regulars who go quiet and sends a win-back offer. Built first for barbershops, salons and spas, and it can serve other businesses.
- AssetFlow (https://assetflow.invonicstechnologies.com, a role-based school asset and inventory system). It is parked for maintenance.

LuckLotter and AssetFlow are showcases of the studio's work. They are not the headline. The owner also wants LuckLotter pushed hard, so it gets the most prominent product treatment and the only early-access call to action, but the story stays about Invonics.

Why now: the site today positions Invonics as a broad agency with five undeployed or dropped portfolio items. LuckLotter is entering market validation and the owner wants the site to look and read like a premium studio that knows its craft.

## Goals

- Reposition the whole site as a software studio for Kenyan businesses, with the audit-then-build method as the core story.
- Feature exactly two products: LuckLotter and AssetFlow, each shown with real product screens.
- Redo the visual design to a premium, calm, product-led look (see Design direction).
- Keep or improve SEO performance. This is a standing major goal: no lost rankings from removed pages, correct canonicals, structured data, sitemap and llms files all consistent with the new content.
- Remove the featured-work carousel from the home page.

## Non-goals

- No new services or offerings beyond what the site already lists. Do not promise anything that is not already offered or built (a standing rule from the owner).
- No changes to the LuckLotter or AssetFlow apps themselves.
- No new analytics or tracking beyond the existing Meta Pixel (id 1586978133200396) and Metricool.
- No blog rewrite beyond fixing links and references to removed items.

## Anti-goals (a failure even if it technically works)

- A site that still reads as a general agency or lists the dropped systems anywhere, including search results, the sitemap, llms files, structured data and internal links.
- Stock imagery or decorative filler in place of real product screens.
- Product names in the first line of the home hero. The hero is about the studio.
- Ranking loss from removed URLs returning 404.
- Claims not backed by the products (no invented customer counts, results or testimonials).

## Decisions made with the owner

Positioning and content
- The hero and storytelling are purely about what Invonics does. Wording is the builder's call within the intent above. Say the audit-then-build method, the two goals, and Kenyan businesses.
- Home page order (owner confirmed the principle, order is the working proposal): hero, the method (audit, then build), LuckLotter showcase, AssetFlow showcase, services as a smaller "work with us" block, contact.
- The primary navigation call to action is "Book a business audit", linking to the existing cal.com booking already used on the site.
- "Request early access" appears only inside the LuckLotter section and on the LuckLotter page. It is not in the nav or on other pages.
- Early access links to the existing pilot form at https://lucklotter.vercel.app/pilot. Keep its `src` query parameter so the source of each request stays traceable (for example `?src=invonics-site`). The pilot page also helps the owner learn which business types want the product most once social promotion starts.
- LuckLotter is presented as for barbershops, salons and spas first, and able to serve other businesses too.
- Services stay as a secondary way to hire Invonics: AI and workflow automation, custom software and web platforms, business management systems, SEO and digital visibility, and brand design. Motion design is removed everywhere, including the "Brand design and motion graphics" service name and copy. Whether the brand design service itself stays is the builder's reading: keep it as "Brand design" without motion (owner said only "drop motion design"; flagged for confirmation in review).

Removals
- Remove the accounting and finance system, the event RSVP automation and the restaurant management system from portfolio, solutions, work pages, services copy, home page, nav, footer, search, sitemap, structured data, llms.txt and llms-full.txt, and the blog if referenced.
- Each removed URL gets a permanent (301) redirect to the closest live page. The builder chooses the mapping and records it.
- The featured-work carousel on the home page is deleted, not hidden.

AssetFlow
- AssetFlow is "back soon". The site's own AssetFlow links point to a maintenance page on the main site (owner confirmed: "the site's links"). The subdomain assetflow.invonicstechnologies.com itself is not changed by this project.
- The AssetFlow page on the main site is short and honest: what it is, that it is under maintenance, and how to get in touch. No live demo link while it is parked.

LuckLotter
- A full LuckLotter page on the site with real screens from the product (the dashboard, a flagged-customer view and the till). Source screens from the LuckLotter project at `C:\Users\semutryr\Desktop\Projects\LuckLotter` and its marketing repo `surturn/lucklotter-marketing-hq` (assets in `02_PRODUCT_KNOWLEDGE` and the reel). Use the demo business "Okoro Barbers" data. Do not show real customer data and do not label the demo as real clients.
- Describe only capabilities the product has today. Per the LuckLotter project notes: cadence-based detection of quiet regulars, win-back offers, SMS as the channel (live in sandbox, real delivery pending), a till screen for offer codes, CSV import, an opt-out and unsubscribe flow. The marketing repo flags "it writes the win-back offer for you" as unconfirmed, so avoid that phrasing.
- The app is invite-only, so no "log in" or "try it" link is needed. Early access is the only action.

Design direction
- Reference sites the owner likes: twelvelabs.io, parloa.com, buzzabout.ai. Shared traits: one neutral background, near-black text, a single accent colour, large calm headlines, generous white space, soft corners (about 6 to 18px), pill or softly rounded buttons, and real product visuals.
- Palette: Invonics' existing blue is the one accent. LuckLotter's blue (`#2949BD`) comes from Invonics, so the two sit in the same family. Amber is LuckLotter-only and does not appear on studio pages. Neutrals: a warm off-white page, white cards with a hairline border, near-black text. The current tokens live in `src/styles.css` (primary `oklch(0.55 0.2 250)` on a warm `oklch(0.985 0.005 90)` background in light mode, and a brighter blue on near-black in dark mode).
- Light theme is the default for first-time visitors. Dark stays as a user toggle. The existing inline theme script in `src/routes/__root.tsx` currently defaults to dark and must change to default light.
- Type: Geist for body and UI (the owner's references and the LuckLotter app use it). A restrained display treatment for headlines. The builder chooses the display face and justifies it.
- Motion: subtle, transform and opacity only, under 300ms, respecting `prefers-reduced-motion`.

## Constraints

- Stack: TanStack Start, React, Tailwind, deployed as a Cloudflare Worker (`wrangler.jsonc`, `src/server.ts`). Keep it. Keep Docker Compose friendliness in mind but do not set up other hosting.
- Existing integrations stay working: Meta Pixel in the root shell, Metricool tracker, cal.com booking, contact form routing, the HTTPS redirect in `src/server.ts`, and the `scripts/generate-seo.ts` step that builds the sitemap and llms files (must be updated, not bypassed).
- Production is the short domain https://invonicstechnologies.com. Canonical, og:url and og:image must be absolute on that domain. Keep the branded 404.
- Commit messages and PR text carry no AI attribution.
- Secrets never go in the repo.
- Verification before calling any step done: run the site, drive it at 390x844 and 1440x900 with real clicks, check screenshots, console, network and images, and check the live URL with a cache-busting query after deploy. If Playwright is unavailable in the session, say so and use the Chrome browser tools or report what was not verified.
- Build must pass and a pre-existing type error in `src/components/site/MotionSystem.tsx` is known and may be left or fixed.

## Left to the builder

- Exact headline and body copy, within the intent and the "no invented claims" rule.
- Display typeface choice, spacing scale and component styling within the direction above.
- The redirect mapping for removed URLs, and any structured data changes (Organization, SoftwareApplication or Product for the two products, Service for services).
- Page structure beyond the pages named here, and what to do with `/portfolio`, `/work`, `/solutions` routes (the owner's earlier decision: `/work` is canonical for portfolio-style content; the builder confirms this still fits with two products).
- Image optimisation and capturing the product screens.
- The plan, task order and how to ship in reviewable steps. Suggested: content and removals with redirects first, then the visual system, then pages, then SEO files and verification.

## Open items to confirm with the owner

- Brand design service: keep as "Brand design" without motion (builder's reading).
- Whether the three removed products (accounting, event RSVP, restaurant) should also come out of any social or marketing material outside this repo. Out of scope here.

## Calls made by the author after the builder check (mark: author's call)

- Deploys: a merge to `main` goes live on Cloudflare within minutes (observed on PRs #13 and #14). There is no staging Worker. Ship in reviewable slices as PRs. Removals and their 301 redirects ship in the same slice as the replacement pages, never before them, to avoid an SEO dip. The owner's standing rule applies: each merge is approved before it happens.
- Early-access URL: `https://lucklotter.vercel.app/pilot` is the current live pilot form (marketing repo, Vercel, Tally form `7XbZPP`). Keep it as a single constant so it is a one-line change if it moves to the branded domain.
- LuckLotter screens: capture them from the local LuckLotter stack (`docker compose up`, `SEED_ENABLED=true`, `SEED_TYPE=barbershop`, default seed login from its README). Check `02_PRODUCT_KNOWLEDGE` in the marketing repo for finished screenshots first. Never capture from the live invite-only app.
- Blog: code only. Do not edit Cosmic posts. Filter or redirect in code, and list any post that mentions a removed product so the owner can decide.
- `/work` versus `/portfolio`: builder decides and records the choice with the redirect map.
