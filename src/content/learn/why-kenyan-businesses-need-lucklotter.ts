import type { LearnPage } from "../../types/content";
import body from "./why-kenyan-businesses-need-lucklotter.md?raw";

const page: LearnPage = {
  kind: "article",
  title: "Why Kenyan businesses need LuckLotter: catch regulars before they're gone",
  slug: "why-kenyan-businesses-need-lucklotter",
  seoTitle: "Why Kenyan Businesses Need LuckLotter | Invonics",
  metaDescription:
    "Regular customers rarely leave loudly. See what silent churn costs a Kenyan barbershop, café or boutique in KES, why 45-day timers miss it, and how LuckLotter flags overdue regulars by phone number and M-Pesa.",
  summary:
    "How silent churn drains Kenyan service businesses, why one inactivity timer fits nobody, and how LuckLotter's per-customer cadence detection catches overdue regulars, with a worked cost-of-churn example in KES.",
  eyebrow: "Article · LuckLotter",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  readingMinutes: 7,
  body,
  faqs: [
    {
      q: "What is LuckLotter?",
      a: "LuckLotter is a customer retention system by Invonics Technologies for Kenyan businesses. It recognises returning customers by phone number, learns how often each one usually comes back, and flags regulars who are overdue so the business can win them back by WhatsApp or SMS.",
    },
    {
      q: "How does LuckLotter know when a customer is overdue?",
      a: "It uses transparent rules, not a black-box model. From the gaps between a customer's visits it works out their usual rhythm, and it flags them when they go past it. Owners can read and adjust the rules.",
    },
    {
      q: "Do my customers need to download an app?",
      a: "No. Visits are recorded from phone numbers logged by staff at checkout, from M-Pesa payments matched to the customer, or by syncing with the booking or POS app the business already uses.",
    },
    {
      q: "Who owns the customer data?",
      a: "The business does. It can export or delete all of its data if it stops using LuckLotter, and customers should be asked before they receive marketing messages, in line with Kenya's Data Protection Act, 2019.",
    },
    {
      q: "Which businesses is LuckLotter for?",
      a: "Businesses whose customers come back on a rhythm: barbershops, salons, spas, cafés, restaurants, boutiques and small retailers, especially those that run on walk-ins and M-Pesa rather than bookings.",
    },
    {
      q: "How much revenue can silent churn cost?",
      a: "In a worked example, a barbershop with 300 regulars spending KES 600 every two weeks loses about KES 468,000 a year if one in ten regulars quietly drifts away. Each regular is worth about KES 15,600 a year.",
    },
  ],
  cta: {
    heading: "Find out which regulars you are losing",
    body: "Book a free live demo and we'll walk through LuckLotter with your own business in mind: how visits are captured, how overdue regulars are flagged, and how win-back messages go out.",
    label: "Book a free live demo",
    href: "https://cal.com/invonics-booking/30min",
  },
  related: [{ slug: "customer-retention", label: "Customer retention: a field guide" }],
};

export default page;
