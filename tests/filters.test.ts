import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import {
  countProjectsByCategory,
  filterProjects,
  getProjectTags,
} from "@/lib/content/filters";

describe("project filters", () => {
  it("filters by category", () => {
    const labs = filterProjects(projects, {
      category: "lab",
      query: "",
      tag: null,
    });

    expect(labs.length).toBeGreaterThan(0);
    expect(labs.every((project) => project.category === "lab")).toBe(true);
  });

  it("searches title, stack, and tags", () => {
    const results = filterProjects(projects, {
      category: "all",
      query: "nginx",
      tag: null,
    });

    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((project) =>
        [...project.stack, ...project.tags, project.title]
          .join(" ")
          .toLowerCase()
          .includes("nginx"),
      ),
    ).toBe(true);
  });

  it("filters by exact tag", () => {
    const tag = getProjectTags(projects)[0];
    const results = filterProjects(projects, {
      category: "all",
      query: "",
      tag,
    });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((project) => project.tags.includes(tag))).toBe(true);
  });

  it("counts categories from data", () => {
    const counts = countProjectsByCategory(projects);
    expect(counts.all).toBe(projects.length);
    expect(counts.production + counts["live-demo"] + counts.lab).toBe(
      projects.length,
    );
  });
});
