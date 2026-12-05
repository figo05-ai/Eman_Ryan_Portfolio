import type { Project, SiteProfile } from "@/lib/content/schema";
import { absoluteUrl, siteDescription, siteName, siteRole } from "@/lib/site";

function socialUrls(profile: SiteProfile) {
  return [
    profile.contact.github,
    profile.contact.linkedin,
    profile.contact.telegram,
    profile.contact.facebook,
  ].filter((value): value is string => Boolean(value));
}

export function personJsonLd(profile: SiteProfile) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.displayName,
    jobTitle: profile.role,
    description: siteDescription,
    url: absoluteUrl("/"),
    knowsAbout: [
      "Cloud infrastructure",
      "DevOps",
      "DevSecOps",
      "Linux",
      "Docker",
      "CI/CD",
      "AWS",
      "Nginx",
      "Runtime security",
      "Observability",
    ],
    sameAs: socialUrls(profile),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteName} — ${siteRole}`,
    description: siteDescription,
    url: absoluteUrl("/"),
  };
}

export function projectJsonLd(project: Project, profile: SiteProfile) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortSummary,
    url: absoluteUrl(`/work/${project.slug}`),
    author: {
      "@type": "Person",
      name: profile.displayName,
      jobTitle: profile.role,
      url: absoluteUrl("/"),
    },
    image: project.imageUrl ?? undefined,
    keywords: [...project.stack, ...project.tags].join(", "),
    genre: project.category,
    inLanguage: "en",
  };
}
