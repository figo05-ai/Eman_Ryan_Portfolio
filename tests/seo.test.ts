import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { siteProfile } from "@/content/site";
import { externalLinkRel, isSocialProfileChannel } from "@/lib/contact";
import {
  pageMetadata,
  personId,
  profilePageJsonLd,
  profilePageId,
  projectJsonLd,
  siteGraphJsonLd,
  websiteId,
} from "@/lib/seo";
import { siteAlternateNames } from "@/lib/site";

type GraphNode = {
  "@type"?: string;
  "@id"?: string;
  name?: string;
  alternateName?: string[];
  knowsLanguage?: { name: string }[];
  sameAs?: string[];
  mainEntityOfPage?: { "@id": string };
  publisher?: { "@id": string };
};

describe("structured data", () => {
  const graph = siteGraphJsonLd(siteProfile)[
    "@graph"
  ] as unknown as GraphNode[];
  const person = graph.find((node) => node["@type"] === "Person");
  const website = graph.find((node) => node["@type"] === "WebSite");

  it("builds a linked Person and WebSite graph", () => {
    expect(website?.["@id"]).toBe(websiteId);
    expect(person?.["@id"]).toBe(personId);
    expect(website?.publisher).toEqual({ "@id": personId });
    expect(person?.mainEntityOfPage).toEqual({ "@id": profilePageId });
  });

  it("consolidates public, alternate, and Arabic names on the Person", () => {
    expect(person?.name).toBe("Eman Ryan");
    expect(person?.alternateName).toEqual([...siteAlternateNames]);
    expect(person?.alternateName).toContain("Eman Alaa");
    expect(person?.alternateName).toContain("إيمان ريان");
    expect(person?.alternateName).toContain("إيمان علاء");
  });

  it("links social profiles and language identity", () => {
    expect(person?.sameAs).toEqual([
      "https://github.com/emanryandev",
      "https://www.linkedin.com/in/eman-alaa-685207398",
    ]);
    expect(
      person?.knowsLanguage?.map((language) => language.name),
    ).toEqual(["English", "Arabic"]);
  });

  it("describes the home page as a ProfilePage for the Person", () => {
    const profilePage = profilePageJsonLd(siteProfile);
    expect(profilePage["@type"]).toBe("ProfilePage");
    expect(profilePage.mainEntity).toEqual({ "@id": personId });
    expect(profilePage.about).toEqual({ "@id": personId });
    expect(profilePage.inLanguage).toBe("en");
  });

  it("references the canonical Person from project entities", () => {
    const project = projectJsonLd(projects[0]);
    expect(project.author).toEqual({ "@id": personId });
    expect(project.creator).toEqual({ "@id": personId });
    expect(project.isPartOf).toEqual({ "@id": websiteId });
    expect(project.url).toMatch(new RegExp(`/work/${projects[0].slug}$`));
  });
});

describe("metadata and social identity links", () => {
  it("sets canonical, Open Graph, and Twitter fields from one helper", () => {
    const metadata = pageMetadata({
      title: "Cloud & DevSecOps Projects",
      description: "Selected work.",
      path: "/work",
    });

    expect(metadata.title).toBe("Cloud & DevSecOps Projects");
    expect(metadata.alternates?.canonical).toBe("/work");
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      url: "/work",
      title: "Cloud & DevSecOps Projects — Eman Ryan",
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: "Cloud & DevSecOps Projects — Eman Ryan",
    });
  });

  it("marks social profile links with rel=me only", () => {
    expect(isSocialProfileChannel("github")).toBe(true);
    expect(isSocialProfileChannel("linkedin")).toBe(true);
    expect(isSocialProfileChannel("email")).toBe(false);
    expect(externalLinkRel("github")).toBe("me noopener noreferrer");
    expect(externalLinkRel("email")).toBe("noopener noreferrer");
  });
});
