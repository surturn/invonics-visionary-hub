import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry),
    );
  }
  return serverEntryPromise;
}

function brandedErrorResponse(): Response {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// vercel.json used to declare these but was dead config on this host (site
// actually runs on Cloudflare Workers, see wrangler.jsonc) — Screaming Frog
// confirmed 0% of live responses actually carried them. Applied for real here.
//
// CSP hosts, cross-checked against what the site actually loads:
//   - fonts.googleapis.com / fonts.gstatic.com: Google Fonts <link> in __root.tsx
//   - tracker.metricool.com: analytics snippet injected in __root.tsx (script, XHR, and the c3po.jpg tracking pixel, hence img-src)
//   - connect.facebook.net / www.facebook.com: Meta Pixel (script, beacon, noscript image) in __root.tsx
//   - *.cosmicjs.com: blog cover images served from Cosmic's imgix CDN (src/routes/blog/index.tsx)
//   - challenges.cloudflare.com: Turnstile on the contact form (script and its iframe)
const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://tracker.metricool.com https://connect.facebook.net https://challenges.cloudflare.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https://*.cosmicjs.com https://www.facebook.com https://tracker.metricool.com",
    "connect-src 'self' https://tracker.metricool.com https://www.facebook.com https://connect.facebook.net https://challenges.cloudflare.com",
    "frame-src 'self' https://challenges.cloudflare.com",
  ].join("; "),
};

// Response.body is a live stream for normal SSR pages — rebuild the Response
// around the same (unread) stream rather than cloning, so this doesn't
// buffer/break streaming SSR. Header-only change, body passes through as-is.
function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function isCatastrophicSsrErrorBody(body: string, responseStatus: number): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return brandedErrorResponse();
}

// The zone does not force HTTPS, so plain-http requests used to get a 200 and
// Google crawled http:// copies of pages. Local dev (wrangler/vite) stays on http.
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

function httpsRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.protocol !== "http:" || LOCAL_HOSTS.has(url.hostname)) return null;
  url.protocol = "https:";
  return Response.redirect(url.toString(), 301);
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = httpsRedirect(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(brandedErrorResponse());
    }
  },
};
