/**
 * Global, environment-driven site configuration.
 * Every external touchpoint (URL, contact endpoint, WhatsApp, GA) is read
 * from NEXT_PUBLIC_* env vars with safe fallbacks so the site builds anywhere.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cybromines.com";

export const siteConfig = {
  name: "Cybromines",
  legalName: "Cybromines Private Limited",
  // Trailing slash trimmed for consistent canonical/OG URLs.
  url: rawUrl.replace(/\/$/, ""),
  description:
    "Cybromines is an AI software solutions company. We build AI agents and automation, IoT solutions, custom software and mobile apps, and business systems like ERP and CRM.",
  tagline: "One AI-native partner for every system your business runs on",
  email: "hello@cybromines.com",
  salesEmail: "sales@cybromines.com",
  careersEmail: "careers@cybromines.com",
  phone: "+91 97461 71462",
  phoneHref: "+919746171462",
  address: {
    line1: "Karthika Tower, 2nd Floor",
    line2: "YMCA Junction",
    city: "Alappuzha",
    state: "Kerala",
    postalCode: "688001",
    country: "India",
    countryCode: "IN",
  },
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919746171462",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  // Live Email Agent (CEA) web app — the "Try it free / Launch app" target.
  emailAgentUrl:
    process.env.NEXT_PUBLIC_EMAIL_AGENT_URL ?? "https://cea.cybromines.com",
  // Search-engine ownership verification (set per provider in env).
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
  bingSiteVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
  // E-E-A-T signals used in structured data — edit to your real values.
  foundingYear: "2022", // MCA incorporation year (CIN U72900KL2022PTC074360)
  /** Primary language(s) the business operates in. */
  availableLanguages: ["en", "ar"],
  /** Markets served — used in Service/Organization schema (international). */
  areaServed: ["AE", "SA", "QA", "KW", "OM", "BH", "IN", "GB", "US"],
  /** Topics the company is an authority on (schema knowsAbout). */
  knowsAbout: [
    "Enterprise Resource Planning",
    "Customer Relationship Management",
    "Point of Sale systems",
    "Inventory Management",
    "Production Management",
    "Property Management",
    "Queue Management",
    "AI agents",
    "Business process automation",
    "WhatsApp Business API",
    "Custom software development",
  ],
  // Only list profiles that exist. Empty string = hidden from footer and schema
  // sameAs (dead sameAs links weaken the brand entity in Google).
  social: {
    linkedin: "", // page not created yet
    x: "https://x.com/cybromines",
    github: "https://github.com/cybromines-tech",
    youtube: "",
    devto: "https://dev.to/cybromines",
    quora: "https://www.quora.com/profile/Cybromines",
    facebook: "https://www.facebook.com/cybromines.tech",
  },
  // Default OG image is generated at build by app/opengraph-image.tsx.
  ogImage: "/opengraph-image",
} as const;

export type SiteConfig = typeof siteConfig;

/** Absolute URL for an ASSET (file with extension, e.g. /icon.svg) — no trailing slash. */
export function absoluteUrl(path = "") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean === "/" ? "" : clean}`;
}

/**
 * Canonical URL for a PAGE route. trailingSlash is on, so pages resolve at
 * `/path/` — canonical, OG url, and JSON-LD page references must match exactly
 * to avoid duplicate-content signals.
 */
export function pageUrl(path = "/") {
  if (!path || path === "/") return `${siteConfig.url}/`;
  const clean = (path.startsWith("/") ? path : `/${path}`).replace(/\/+$/, "");
  return `${siteConfig.url}${clean}/`;
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
