import type { LearnPage } from "../../types/content";
import body from "./customer-retention.md?raw";

const page: LearnPage = {
  kind: "wiki",
  title: "Customer retention: a field guide for Kenyan businesses",
  slug: "customer-retention",
  seoTitle: "Customer Retention in Kenya: Guide, Metrics, Examples",
  metaDescription:
    "What customer retention is, why it matters, how Naivas, Java House, Starbucks and Sephora keep customers, the metrics to track, and how Kenyan businesses use M-Pesa and WhatsApp to bring regulars back.",
  summary:
    "A sourced reference on customer retention for Kenyan businesses: the evidence, local and global loyalty examples, fixed timers versus per-customer cadence, metrics, micro-surveys and data consent.",
  eyebrow: "Wiki · Customer retention",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  readingMinutes: 11,
  body,
  faqs: [
    {
      q: "What is customer retention?",
      a: "Customer retention is the share of your existing customers who keep buying from you over a period of time. It is usually measured as ((customers at the end − new customers gained) ÷ customers at the start) × 100.",
    },
    {
      q: "Why is customer retention important for small businesses in Kenya?",
      a: "Regulars carry most small businesses. Research by Gupta, Lehmann and Stuart found that a 1% gain in retention raised customer value by roughly 3% to 7%, far more than an equal cut in acquisition cost. In Kenya, where most payments run through M-Pesa, a returning customer can be recognised by their phone number without a card or an app.",
    },
    {
      q: "What is the difference between a fixed timer and per-customer cadence?",
      a: "A fixed timer flags every customer as lapsed after the same gap, such as six weeks. Per-customer cadence learns how often each person usually returns and flags them when they are overdue against their own rhythm, so a fortnightly barbershop regular is flagged sooner than a client who comes every eight weeks.",
    },
    {
      q: "Which channel works best for retention messages in Kenya?",
      a: "WhatsApp, with SMS as a fallback. About 53.9% of Kenyans use WhatsApp, while 91% of adults have mobile money and only 46% own a smartphone, so SMS still reaches customers WhatsApp cannot.",
    },
    {
      q: "Are unredeemed loyalty points a liability?",
      a: "Yes. Under IFRS 15, unredeemed points are carried as a contract liability until they are used. Quickmart shoppers held about KES 139 million in unredeemed points at the end of 2025.",
    },
  ],
  cta: {
    heading: "See which of your regulars are going quiet",
    body: "LuckLotter learns each customer's visit rhythm from phone numbers and M-Pesa payments, then flags the regulars who are overdue so you can bring them back by WhatsApp or SMS.",
    label: "Book a free live demo",
    href: "https://cal.com/invonics-booking/30min",
  },
  related: [
    {
      slug: "why-kenyan-businesses-need-lucklotter",
      label: "Why Kenyan businesses need LuckLotter",
    },
  ],
};

export default page;
