/**
 * SITE CONFIG — edit this file to make the template your own.
 *
 * Everything user-facing on the landing page reads from here:
 *   • business name / tagline / meta
 *   • phone, address, hours, social links
 *   • services grid
 *   • "why choose us" reasons
 *   • how-it-works steps
 *   • testimonials
 *   • FAQ
 *   • form endpoint (also configurable via NEXT_PUBLIC_QUOTE_ENDPOINT)
 *
 * After editing, save and reload — no code changes needed.
 */

export type IconName =
  | "oil"
  | "brake"
  | "ac"
  | "tire"
  | "diag"
  | "battery"
  | "trans"
  | "susp"
  | "shield"
  | "family"
  | "check"
  | "van"
  | "wrench"
  | "phone"
  | "pin"
  | "clock"
  | "mail"
  | "star"
  | "arrow"
  | "plus"
  | "minus";

export type Service = {
  title: string;
  desc: string;
  icon: IconName;
};

export type Reason = {
  title: string;
  desc: string;
  icon: IconName;
};

export type Step = {
  title: string;
  desc: string;
};

export type Testimonial = {
  name: string;
  town: string;
  stars: number;
  text: string;
  vehicle: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type Hour = [string, string];

export const site = {
  /* ────────── Business identity ────────── */
  name: "Arvin Auto & Tire Co.",
  short: "Arvin Auto",
  initial: "A", // single letter shown in the top-bar logo tile
  tagline: "Honest auto repair in the Valley since 2008.",
  metaDescription:
    "Family-owned auto repair serving Arvin, Lamont, and South Bakersfield. Honest estimates, fair prices, and same-day callbacks.",
  url: "https://example.com", // your production URL — used for og:url/canonical
  establishedLabel: "Est. 2008 · Arvin, CA",
  footerLine: "© 2026 ARVIN AUTO & TIRE CO. · BUILT BY THE FAMILY",
  footerSub: "ASE CERTIFIED · BAR REG #ARD00123456",

  /* ────────── Contact ────────── */
  phoneDisplay: "(661) 555-0184",
  phoneHref: "tel:+16615550184",
  email: "shop@arvinauto.example",
  address1: "1284 Bear Mountain Blvd",
  address2: "Arvin, CA 93203",
  hours: [
    ["Mon – Fri", "7:30am – 6:00pm"],
    ["Saturday", "8:00am – 2:00pm"],
    ["Sunday", "Closed"],
  ] as Hour[],
  openStatus: "Open today · 7:30 AM – 6:00 PM",
  // Optional: paste a Google Maps embed URL (https://www.google.com/maps/embed?...)
  // to replace the stylized map placeholder with a real map.
  mapEmbedUrl: "",

  /* ────────── Hero ────────── */
  hero: {
    headline: ["Your car,", "fixed right —", "by neighbors", "you can trust."],
    // The 3rd line is rendered in brand italic — index 2 in `headline` above.
    italicLineIndex: 2,
    description:
      "Family-owned auto repair serving Arvin, Lamont, and South Bakersfield. Honest estimates, fair prices, and a phone call back the same day.",
    primaryCta: "Get a free estimate",
    trustStrip: [
      { stat: "18+", label: "Years\nin Arvin" },
      { stat: "ASE", label: "Certified\nmechanics" },
      { stat: "12mo", label: "Repair\nwarranty" },
    ],
  },

  /* ────────── Services ────────── */
  servicesHeading: ["Repairs done right", "the first time."],
  servicesSub:
    "From a quick oil change to major engine work — we handle it all in one shop.",
  notSureCopy: {
    title: "Not sure what's wrong?",
    desc: "Tell us what you're hearing — we'll figure it out.",
    cta: "Ask us →",
  },
  services: [
    { title: "Oil & fluids", desc: "Full-service oil change", icon: "oil" },
    { title: "Brakes", desc: "Pads, rotors & inspection", icon: "brake" },
    { title: "A/C & cooling", desc: "Stay cool through Valley summers", icon: "ac" },
    { title: "Tires & alignment", desc: "New tires, rotation, balancing", icon: "tire" },
    { title: "Check engine", desc: "Computer diagnostics", icon: "diag" },
    { title: "Batteries & electric", desc: "Starters, alternators, wiring", icon: "battery" },
    { title: "Transmission", desc: "Service, repair & fluid flush", icon: "trans" },
    { title: "Suspension & steering", desc: "Struts, shocks, ball joints", icon: "susp" },
  ] as Service[],

  /* ────────── Why choose us ────────── */
  whyHeading: ["We treat your car", "like it's our own."],
  whyLabel: "Why folks come back",
  why: [
    {
      icon: "shield",
      title: "Honest estimates, upfront",
      desc: "We walk you through every line. No surprises when you pick up.",
    },
    {
      icon: "family",
      title: "Family-owned since 2008",
      desc: "Same family, same shop, same neighbors. We're not going anywhere.",
    },
    {
      icon: "check",
      title: "ASE-certified mechanics",
      desc: "Real training, real experience — on the cars Valley families actually drive.",
    },
    {
      icon: "van",
      title: "Free local shuttle",
      desc: "We'll drop you off anywhere in Arvin or south Bakersfield while we work.",
    },
    {
      icon: "wrench",
      title: "12-mo / 12k-mi warranty",
      desc: "Every repair backed in writing. If something's not right, we make it right.",
    },
  ] as Reason[],

  /* ────────── How it works ────────── */
  howHeading: "Three steps, no run-around.",
  steps: [
    {
      title: "Tell us what's up",
      desc: "Send a quick note, a photo, or even a video of the noise. Most of our customers do it from the parking lot.",
    },
    {
      title: "Get a clear quote",
      desc: "We'll call you back the same day with a plain-English estimate. No mystery fees.",
    },
    {
      title: "Drive away fixed",
      desc: "Most jobs are done same-day or next-day. We text you when it's ready and walk you through what we did.",
    },
  ] as Step[],

  /* ────────── Quote form ────────── */
  form: {
    heading: "Tell us what's going on.",
    sub: "Takes about a minute. We'll text or call you back today — we promise no missed follow-ups.",
    submitCta: "Request my estimate",
    privacyNote: "No spam — we use your number to follow up, that's it.",
    successHeading: (firstName: string) => `Thanks, ${firstName || "friend"}!`,
    successBody:
      "We got your message. Someone from the shop will reach out before close of business today.",
    /**
     * POST endpoint. Reads NEXT_PUBLIC_QUOTE_ENDPOINT at runtime if set,
     * otherwise falls back to the value below. Supports any service that
     * accepts a JSON body: Formspree, Zapier, Make, n8n, Google Apps Script
     * Sheets webhook, or your own email webhook.
     */
    endpoint: process.env.NEXT_PUBLIC_QUOTE_ENDPOINT ?? "",
    serviceOptions: [
      "Not sure — please diagnose",
      "Oil change / fluids",
      "Brakes",
      "A/C or heater",
      "Tires or alignment",
      "Check engine light",
      "Battery / electrical",
      "Transmission",
      "Suspension / steering",
      "Something else",
    ],
  },

  /* ────────── Testimonials ────────── */
  reviewsHeading: ["4.9 out of 5,", "across 380+ reviews."],
  reviewsLabel: "Neighbors talking",
  testimonials: [
    {
      name: "Maria L.",
      town: "Arvin",
      stars: 5,
      text: "Took my Civic in for brakes — they showed me everything before they fixed anything. Half the price the dealer quoted me. I won't go anywhere else.",
      vehicle: "2014 Honda Civic",
    },
    {
      name: "Ramon V.",
      town: "Lamont",
      stars: 5,
      text: "Truck broke down on a Friday. They had me back on the road by Saturday afternoon. Good honest people.",
      vehicle: "2007 Ford F-150",
    },
    {
      name: "Jenna B.",
      town: "Bakersfield",
      stars: 5,
      text: "First mechanic I've trusted in years. They actually explained what was wrong instead of talking down to me.",
      vehicle: "2019 Toyota RAV4",
    },
  ] as Testimonial[],

  /* ────────── FAQ ────────── */
  faqHeading: ["Good answers,", "plain English."],
  faqLabel: "Common questions",
  faqs: [
    {
      q: "Do you offer free estimates?",
      a: "Yes — for most repairs we can give you a ballpark over the phone or by text, and a written estimate after a 15-minute look at the vehicle. Diagnostics that need scan tools may be a small fee, but we tell you up front.",
    },
    {
      q: "How long will my repair take?",
      a: "Most jobs (brakes, batteries, A/C recharges, oil) are same-day. Bigger jobs like transmission service or timing belts usually take 1–2 days. We'll give you a clear timeline before we start.",
    },
    {
      q: "Do you work on my make and model?",
      a: "We service all major makes — domestic, Japanese, Korean, and most European. If we can't help, we'll tell you who to call. No run-around.",
    },
    {
      q: "Do you offer warranty on repairs?",
      a: "Every repair is backed by a 12-month / 12,000-mile written warranty. If something we touched isn't right, bring it back — we'll make it right at no charge.",
    },
    {
      q: "What payment do you accept?",
      a: "Cash, all major cards, Apple Pay, and Google Pay. We also offer 0% financing on repairs over $499 through Synchrony Car Care.",
    },
  ] as Faq[],

  /* ────────── Contact ────────── */
  contactHeading: ["We're right off", "Bear Mountain."],
  contactLabel: "Come on by",
  contactCta: "Call the shop",

  /* ────────── Sticky call ────────── */
  stickyCall: {
    eyebrow: "Tap to call",
    pill: "Open now",
  },
} as const;

export type Site = typeof site;
