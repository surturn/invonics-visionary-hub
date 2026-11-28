import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Website inquiries land as rows in the Notion "Inbound" database (Sydney OS), Source
// "Website form", Status "New". The Notion integration only needs access to that one
// database. Secrets live in Cloudflare (wrangler secret put), never in the repo:
//   NOTION_INBOUND_TOKEN        Notion internal integration secret
//   TURNSTILE_SECRET_KEY        Cloudflare Turnstile secret (optional but recommended)
// Not secret, can be a plain var: NOTION_INBOUND_DATABASE_ID (defaults to the Inbound db).
const DEFAULT_INBOUND_DATABASE_ID = "4260119ef8e981e991adefbbccd9f1b4";
const NOTION_VERSION = "2022-06-28";

export const inquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(1500),
  // Honeypot: real people never see or fill this field.
  website: z.string().max(200).optional().or(z.literal("")),
  turnstileToken: z.string().max(4096).optional().or(z.literal("")),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryResult = { ok: true } | { ok: false; reason: "spam" | "unavailable" };

function env(name: string): string | undefined {
  const v = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env?.[name];
  return v && v.trim() ? v.trim() : undefined;
}

function tomorrowInNairobi(): string {
  const now = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(now);
}

const text = (content: string) => ({ rich_text: [{ type: "text", text: { content } }] });

export function buildInboundPage(data: Inquiry, databaseId: string) {
  const properties: Record<string, unknown> = {
    Name: { title: [{ type: "text", text: { content: data.name } }] },
    Email: { email: data.email },
    Source: { select: { name: "Website form" } },
    Status: { select: { name: "New" } },
    Message: text(data.message),
    "Follow up by": { date: { start: tomorrowInNairobi() } },
  };
  if (data.company) properties.Business = text(data.company);
  if (data.phone) properties.Phone = { phone_number: data.phone };
  return { parent: { database_id: databaseId }, properties };
}

async function verifyTurnstile(token: string, secret: string, ip?: string | null) {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  if (!res.ok) return false;
  const out = (await res.json()) as { success?: boolean };
  return out.success === true;
}

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }): Promise<InquiryResult> => {
    // Bots that fill the hidden field get a quiet "ok" so they learn nothing.
    if (data.website) return { ok: true };

    const turnstileSecret = env("TURNSTILE_SECRET_KEY");
    if (turnstileSecret) {
      const passed = data.turnstileToken
        ? await verifyTurnstile(data.turnstileToken, turnstileSecret)
        : false;
      if (!passed) return { ok: false, reason: "spam" };
    }

    const token = env("NOTION_INBOUND_TOKEN");
    if (!token) {
      console.error("inquiry: NOTION_INBOUND_TOKEN is not set");
      return { ok: false, reason: "unavailable" };
    }

    const databaseId = env("NOTION_INBOUND_DATABASE_ID") ?? DEFAULT_INBOUND_DATABASE_ID;
    let res: Response;
    try {
      res = await fetch("https://api.notion.com/v1/pages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Notion-Version": NOTION_VERSION,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildInboundPage(data, databaseId)),
      });
    } catch {
      console.error("inquiry: could not reach Notion");
      return { ok: false, reason: "unavailable" };
    }
    if (!res.ok) {
      // Log the status and Notion's error code only, never the visitor's details.
      let code = "";
      try {
        code = ((await res.json()) as { code?: string }).code ?? "";
      } catch {
        // ignore
      }
      console.error(`inquiry: Notion returned ${res.status} ${code}`);
      return { ok: false, reason: "unavailable" };
    }
    return { ok: true };
  });
