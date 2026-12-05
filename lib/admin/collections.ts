import type { ZodTypeAny } from "zod";
import { siteProfile } from "@/content/site";
import {
  certificationSchema,
  projectSchema,
  siteProfileSchema,
  skillGroupSchema,
  storySchema,
  type Project,
} from "@/lib/content/schema";

type IdMode = "slug" | "id" | "fixed";

type CollectionConfig = {
  label: string;
  singular: string;
  schema: ZodTypeAny;
  titleField: string;
  idMode: IdMode;
  fixedId?: string;
  supportsPublish: boolean;
  publicPath: (id: string) => string;
};

export const adminCollections = {
  projects: {
    label: "Projects",
    singular: "project",
    schema: projectSchema,
    titleField: "title",
    idMode: "slug",
    supportsPublish: true,
    publicPath: (id: string) => `/work/${id}`,
  },
  certifications: {
    label: "Certifications",
    singular: "certification",
    schema: certificationSchema,
    titleField: "title",
    idMode: "id",
    supportsPublish: true,
    publicPath: () => "/certifications",
  },
  stories: {
    label: "Engineer stories",
    singular: "story",
    schema: storySchema,
    titleField: "title",
    idMode: "slug",
    supportsPublish: true,
    publicPath: () => "/stories",
  },
  skillGroups: {
    label: "Skill groups",
    singular: "skill group",
    schema: skillGroupSchema,
    titleField: "title",
    idMode: "id",
    supportsPublish: false,
    publicPath: () => "/about#expertise",
  },
  site: {
    label: "Site profile",
    singular: "site profile",
    schema: siteProfileSchema,
    titleField: "displayName",
    idMode: "fixed",
    fixedId: "profile",
    supportsPublish: false,
    publicPath: () => "/",
  },
} satisfies Record<string, CollectionConfig>;

export type AdminCollectionName = keyof typeof adminCollections;

export function isAdminCollection(
  value: string,
): value is AdminCollectionName {
  return value in adminCollections;
}

export function getAdminCollection(collection: string) {
  return isAdminCollection(collection)
    ? adminCollections[collection]
    : null;
}

export function getCollectionTitle(
  collection: AdminCollectionName,
  data: Record<string, unknown>,
) {
  const config = adminCollections[collection];
  const value = data[config.titleField];
  return typeof value === "string" && value.trim()
    ? value
    : "Untitled";
}

export function getCollectionId(
  collection: AdminCollectionName,
  data: Record<string, unknown>,
  fallback = "",
) {
  const config = adminCollections[collection];
  if (config.idMode === "fixed") return config.fixedId ?? fallback;
  const field = config.idMode === "slug" ? "slug" : "id";
  return typeof data[field] === "string" ? data[field] : fallback;
}

const projectTemplate: Project = {
  slug: "new-project",
  title: "New project",
  shortSummary:
    "Replace this with a one or two sentence summary of the project.",
  category: "lab",
  featured: false,
  order: 99,
  collaborationType: "personal",
  role: "Your role",
  stack: ["Docker"],
  tags: ["Lab"],
  visual: "app",
  imageUrl: null,
  imageAlt: "",
  gallery: [],
  statusNote: "Owner verification pending.",
  problem:
    "Describe the problem this project addressed and why it mattered.",
  approach:
    "Describe the approach, the constraints, and the decisions you made.",
  tradeoffs: [],
  outcomes: [],
  architecture: {
    kind: "logical",
    caption: "Logical architecture for this project.",
    layers: [
      { id: "client", label: "Clients" },
      { id: "app", label: "Application" },
    ],
    nodes: [
      {
        id: "visitors",
        label: "Visitors",
        layer: "client",
        description: "Who uses the system.",
      },
      {
        id: "app",
        label: "Application",
        layer: "app",
        description: "The runtime being described.",
      },
    ],
    edges: [{ from: "visitors", to: "app" }],
  },
  sections: {
    context: true,
    architecture: true,
    challenge: true,
    outcomes: true,
    proof: true,
    gallery: true,
    takeaways: true,
  },
  customSections: [],
  codeSamples: [],
  ops: {
    security: "Describe the security boundary.",
    backups: "Describe the backup and restore path.",
    releases: "Describe the release path.",
    monitoring: "Describe the signals.",
    limitations: "State what is not claimed.",
  },
  takeaways: [],
  publishApproved: false,
  verification: "pending",
};

const certificationTemplate = {
  id: "new-certification",
  title: "New certification",
  issuer: "Issuer",
  category: "devops",
  credentialType: "course",
  learningOutcome:
    "Describe what the credential covered and what you can apply.",
  fileUrl: null,
  verifyUrl: null,
  imageUrl: null,
  imageAlt: "",
  status: "pending",
  publishApproved: false,
  order: 99,
};

const storyTemplate = {
  slug: "new-story",
  title: "New engineer story",
  summary: "A short summary of the incident or engineering problem.",
  problem: "Describe the problem, without client secrets.",
  decision: "Describe the decision and the trade-offs.",
  outcome: "Describe the observed or documented outcome.",
  lesson: "State the lesson in one sentence.",
  tags: ["Engineering"],
  publishApproved: false,
  order: 99,
};

const skillGroupTemplate = {
  id: "new-skill-group",
  title: "New skill group",
  description: "Describe what this group of tools is used for.",
  items: [
    {
      name: "Tool",
      appliedIn: [],
      note: "Learning path or where it was applied",
    },
  ],
  order: 99,
};

export function getNewTemplate(collection: AdminCollectionName) {
  switch (collection) {
    case "projects":
      return projectTemplate;
    case "certifications":
      return certificationTemplate;
    case "stories":
      return storyTemplate;
    case "skillGroups":
      return skillGroupTemplate;
    case "site":
      return siteProfile;
  }
}

