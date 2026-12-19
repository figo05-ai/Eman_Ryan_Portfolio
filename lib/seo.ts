import type { Metadata } from "next";
import type { Project, SiteProfile } from "@/lib/content/schema";
import {
  absoluteUrl,
  arabicIdentity,
  siteAlternateNames,
  siteDescription,
  siteName,
  siteRole,
  siteUrl,
} from "@/lib/site";

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;
export const profilePageId = `${siteUrl}/#profile`;

const defaultOgImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${siteName} — ${siteRole}`,
};

function socialUrls(profile: SiteProfile) {
  return [
    profile.contact.github,
    profile.contact.linkedin,
    profile.contact.telegram,
    profile.contact.facebook,
  ].filter((value): value is string => Boolean(value));
}

function toAbsolute(value: string) {
  return /^https?:\/\//.test(value) ? value : absoluteUrl(value);
}

function normalizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function personNode(profile: SiteProfile) {
  const sameAs = socialUrls(profile);
  const image = profile.portraitUrl
    ? toAbsolute(profile.portraitUrl)
    : absoluteUrl(defaultOgImage.url);

  return {
    "@type": "Person",
    "@id": personId,
    name: profile.displayName,
    alternateName: [...siteAlternateNames],
    jobTitle: profile.role,
    description: siteDescription,
    url: absoluteUrl("/"),
    image,
    ...(profile.contact.email ? { email: profile.contact.email } : {}),
    ...(profile.contact.phone
      ? { telephone: normalizePhone(profile.contact.phone) }
      : {}),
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
      "Infrastructure as Code",
      "Release engineering",
    ],
    knowsLanguage: [
      {
        "@type": "Language",
        name: "English",
        alternateName: "الإنجليزية",
      },
      {
        "@type": "Language",
        name: "Arabic",
        alternateName: "العربية",
      },
    ],
    sameAs,
    mainEntityOfPage: { "@id": profilePageId },
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: absoluteUrl("/"),
    name: siteName,
    alternateName: [
      `${siteName} Portfolio`,
      `${siteName} — ${siteRole}`,
      arabicIdentity.name,
    ],
    description: siteDescription,
    inLanguage: "en",
    publisher: { "@id": personId },
    author: { "@id": personId },
    copyrightHolder: { "@id": personId },
  };
}

export function personJsonLd(profile: SiteProfile) {
  return {
    "@context": "https://schema.org",
    ...personNode(profile),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    ...websiteNode(),
  };
}

export function siteGraphJsonLd(profile: SiteProfile) {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteNode(), personNode(profile)],
  };
}

export function profilePageJsonLd(profile: SiteProfile) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": profilePageId,
    url: absoluteUrl("/"),
    name: `${profile.displayName} — ${profile.role}`,
    description: siteDescription,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    mainEntity: { "@id": personId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(defaultOgImage.url),
      width: defaultOgImage.width,
      height: defaultOgImage.height,
      caption: defaultOgImage.alt,
    },
  };
}

export function projectJsonLd(project: Project) {
  const url = absoluteUrl(`/work/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: project.title,
    description: project.shortSummary,
    url,
    mainEntityOfPage: url,
    author: { "@id": personId },
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
    image: project.imageUrl ? toAbsolute(project.imageUrl) : undefined,
    keywords: [...project.stack, ...project.tags].join(", "),
    genre: project.category,
    inLanguage: "en",
  };
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image = defaultOgImage.url,
  imageAlt,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} — ${siteName}`;
  const alt = imageAlt ?? fullTitle;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      url: path,
      siteName: `${siteName} — ${siteRole}`,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: defaultOgImage.width,
          height: defaultOgImage.height,
          alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
