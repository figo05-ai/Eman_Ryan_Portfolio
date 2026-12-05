import type { Project, ProjectCategory } from "@/lib/content/schema";

export type ProjectFilter = {
  category: ProjectCategory | "all";
  query: string;
  tag: string | null;
};

export const defaultProjectFilter: ProjectFilter = {
  category: "all",
  query: "",
  tag: null,
};

export function filterProjects(
  projects: Project[],
  filter: ProjectFilter,
): Project[] {
  const query = filter.query.trim().toLowerCase();

  return projects.filter((project) => {
    if (filter.category !== "all" && project.category !== filter.category) {
      return false;
    }

    if (filter.tag && !project.tags.includes(filter.tag)) {
      return false;
    }

    if (!query) return true;

    const haystack = [
      project.title,
      project.shortSummary,
      project.role,
      ...project.stack,
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function getProjectTags(projects: Project[]): string[] {
  return Array.from(new Set(projects.flatMap((project) => project.tags))).sort(
    (a, b) => a.localeCompare(b),
  );
}

export function countProjectsByCategory(projects: Project[]) {
  return projects.reduce<Record<ProjectCategory | "all", number>>(
    (counts, project) => {
      counts.all += 1;
      counts[project.category] += 1;
      return counts;
    },
    { all: 0, production: 0, "live-demo": 0, lab: 0 },
  );
}

export function isProjectCategory(value: string): value is ProjectCategory {
  return ["production", "live-demo", "lab"].includes(value);
}
