export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = "Eman Ryan";
export const siteRole = "Cloud & DevSecOps Engineer";
export const siteDescription =
  "Eman Ryan is a Cloud & DevSecOps Engineer focused on reliable deployments, infrastructure automation, runtime security, and observability.";

export const isPreviewBuild =
  process.env.NEXT_PUBLIC_SITE_STAGE !== "production";

// Canonical bilingual identity for the site owner. Keep these names aligned
// across visible copy, metadata, and the JSON-LD Person entity.
export const arabicIdentity = {
  name: "إيمان ريان",
  alternateName: "إيمان علاء",
  role: "مهندسة كلاود و DevSecOps",
} as const;

export const siteAlternateNames = [
  "Eman Alaa",
  arabicIdentity.name,
  arabicIdentity.alternateName,
] as const;

export const navItems = [
  { href: "/work", label: "Work", match: ["/work", "/labs"] },
  { href: "/about#expertise", label: "Expertise", match: ["/about"] },
  {
    href: "/certifications",
    label: "Certifications",
    match: ["/certifications"],
  },
  { href: "/about", label: "About", match: ["/about"] },
  { href: "/contact", label: "Contact", match: ["/contact"] },
] as const;

export const workLinks = [
  { href: "/work", label: "All work" },
  { href: "/work?type=production", label: "Production" },
  { href: "/work?type=live-demo", label: "Live demos" },
  { href: "/labs", label: "Labs" },
] as const;

export const footerLinks = [
  {
    title: "Work",
    links: [
      { href: "/work", label: "All work" },
      { href: "/work?type=production", label: "Production" },
      { href: "/work?type=live-demo", label: "Live demos" },
      { href: "/labs", label: "Labs" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About" },
      { href: "/about#expertise", label: "Expertise" },
      { href: "/certifications", label: "Certifications" },
      { href: "/stories", label: "Engineer stories" },
    ],
  },
  {
    title: "Documents",
    links: [
      { href: "/resume", label: "CV & downloads" },
      { href: "/resume#cover-letter", label: "Cover letter" },
      { href: "/contact", label: "Contact" },
    ],
  },
] as const;

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
