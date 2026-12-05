import { describe, expect, it } from "vitest";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";
import { siteProfile } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { stories } from "@/content/stories";
import {
  certificationSchema,
  projectSchema,
  siteProfileSchema,
  skillGroupSchema,
  storySchema,
} from "@/lib/content/schema";

describe("content records", () => {
  it("parses every project", () => {
    for (const project of projects) {
      expect(projectSchema.safeParse(project).success, project.slug).toBe(true);
    }
  });

  it("keeps project slugs unique", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("parses every certification", () => {
    for (const certification of certifications) {
      expect(
        certificationSchema.safeParse(certification).success,
        certification.id,
      ).toBe(true);
    }
  });

  it("parses every story and skill group", () => {
    for (const story of stories) {
      expect(storySchema.safeParse(story).success, story.slug).toBe(true);
    }
    for (const group of skillGroups) {
      expect(skillGroupSchema.safeParse(group).success, group.id).toBe(true);
    }
  });

  it("parses the site profile", () => {
    expect(siteProfileSchema.safeParse(siteProfile).success).toBe(true);
  });

  it("never marks a pending certification as published", () => {
    for (const certification of certifications) {
      if (certification.status === "pending") {
        expect(certification.publishApproved).toBe(false);
      }
    }
  });

  it("links stories and skills to real projects", () => {
    const projectSlugs = new Set(projects.map((project) => project.slug));

    for (const story of stories) {
      if (story.projectSlug) {
        expect(projectSlugs.has(story.projectSlug), story.slug).toBe(true);
      }
    }

    for (const group of skillGroups) {
      for (const item of group.items) {
        for (const slug of item.appliedIn) {
          expect(projectSlugs.has(slug), `${group.id}/${item.name}`).toBe(true);
        }
      }
    }
  });

  it("has exactly three featured projects", () => {
    expect(projects.filter((project) => project.featured)).toHaveLength(3);
  });
});
