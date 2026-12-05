import type { ZodType } from "zod";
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

const errors: string[] = [];
const warnings: string[] = [];

function validateCollection<T>(
  name: string,
  schema: ZodType<T>,
  values: unknown[],
) {
  values.forEach((value, index) => {
    const result = schema.safeParse(value);
    if (result.success) return;
    result.error.issues.forEach((issue) => {
      errors.push(
        `${name}[${index}] ${issue.path.map(String).join(".") || "(root)"}: ${issue.message}`,
      );
    });
  });
}

validateCollection("projects", projectSchema, projects);
validateCollection("certifications", certificationSchema, certifications);
validateCollection("stories", storySchema, stories);
validateCollection("skillGroups", skillGroupSchema, skillGroups);

const siteResult = siteProfileSchema.safeParse(siteProfile);
if (!siteResult.success) {
  siteResult.error.issues.forEach((issue) => {
    errors.push(
      `siteProfile ${issue.path.join(".") || "(root)"}: ${issue.message}`,
    );
  });
}

const projectSlugs = new Set(projects.map((project) => project.slug));
if (projectSlugs.size !== projects.length) {
  errors.push("Project slugs must be unique.");
}

const certificationIds = new Set(certifications.map((item) => item.id));
if (certificationIds.size !== certifications.length) {
  errors.push("Certification ids must be unique.");
}

const storySlugs = new Set(stories.map((story) => story.slug));
if (storySlugs.size !== stories.length) {
  errors.push("Story slugs must be unique.");
}

const featured = projects.filter((project) => project.featured);
if (featured.length !== 3) {
  warnings.push(
    `Expected 3 featured projects; found ${featured.length}. The homepage uses the first three.`,
  );
}

for (const project of projects) {
  for (const story of stories.filter(
    (item) => item.projectSlug === project.slug,
  )) {
    if (!story.publishApproved && story.projectSlug) {
      warnings.push(
        `Story "${story.slug}" links to "${project.slug}" but is not approved for publication.`,
      );
    }
  }
}

for (const story of stories) {
  if (story.projectSlug && !projectSlugs.has(story.projectSlug)) {
    errors.push(
      `Story "${story.slug}" references unknown project "${story.projectSlug}".`,
    );
  }
}

for (const group of skillGroups) {
  for (const item of group.items) {
    for (const slug of item.appliedIn) {
      if (!projectSlugs.has(slug)) {
        errors.push(
          `Skill "${item.name}" references unknown project "${slug}".`,
        );
      }
    }
  }
}

for (const certification of certifications) {
  if (certification.status === "pending" && certification.publishApproved) {
    errors.push(
      `Certification "${certification.id}" is pending but marked publishApproved.`,
    );
  }
}

const counts = projects.reduce<Record<string, number>>((accumulator, project) => {
  accumulator[project.category] = (accumulator[project.category] ?? 0) + 1;
  return accumulator;
}, {});

console.log("Content validation");
console.log("------------------");
console.log(`Projects:       ${projects.length} (${Object.entries(counts).map(([key, value]) => `${key}: ${value}`).join(", ")})`);
console.log(`Certifications: ${certifications.length}`);
console.log(`Stories:        ${stories.length}`);
console.log(`Skill groups:   ${skillGroups.length}`);
console.log(`Featured:       ${featured.length}`);

for (const warning of warnings) {
  console.warn(`WARN: ${warning}`);
}

if (errors.length) {
  for (const error of errors) {
    console.error(`FAIL: ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log("PASS: all content records match the schema and cross-references.");
}
