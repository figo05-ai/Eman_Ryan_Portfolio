import { cache } from "react";
import { z } from "zod";
import { certifications as localCertifications } from "@/content/certifications";
import { projects as localProjects } from "@/content/projects";
import { siteProfile as localSiteProfile } from "@/content/site";
import { skillGroups as localSkillGroups } from "@/content/skills";
import { stories as localStories } from "@/content/stories";
import {
  certificationSchema,
  projectSchema,
  siteProfileSchema,
  skillGroupSchema,
  storySchema,
  type Certification,
  type Project,
  type SiteProfile,
  type SkillGroup,
  type Story,
} from "@/lib/content/schema";
import { isPreviewBuild } from "@/lib/site";

const useFirestore = process.env.CONTENT_SOURCE === "firestore";

async function getDb() {
  if (!useFirestore) return null;

  const { getFirebaseAdmin } = await import("@/lib/firebase/admin");
  const admin = getFirebaseAdmin();
  return admin?.db ?? null;
}

function warnInvalid(collectionName: string, id: string, error: unknown) {
  console.warn(
    `[content] Ignoring invalid ${collectionName} document "${id}".`,
    error,
  );
}

async function readCollection<T>(
  collectionName: string,
  schema: z.ZodType<T>,
  getId: (data: Record<string, unknown>, documentId: string) => string,
  fallback: T[],
): Promise<T[]> {
  const db = await getDb();
  if (!db) return fallback;

  try {
    const snapshot = await db.collection(collectionName).get();
    const items: T[] = [];

    snapshot.forEach((document) => {
      const data = document.data() as Record<string, unknown>;
      const parsed = schema.safeParse({
        ...data,
        id: getId(data, document.id),
      });

      if (parsed.success) {
        items.push(parsed.data);
      } else {
        warnInvalid(collectionName, document.id, parsed.error.flatten());
      }
    });

    return items;
  } catch (error) {
    console.error(
      `[content] Firestore read failed for "${collectionName}". Falling back to local seed content.`,
      error,
    );
    return fallback;
  }
}

function sortProjects(projects: Project[]) {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.featured && b.featured) {
      return (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99);
    }
    return a.order - b.order;
  });
}

export const getAllProjects = cache(async (): Promise<Project[]> => {
  return sortProjects(
    await readCollection(
      "projects",
      projectSchema,
      (data, documentId) =>
        typeof data.slug === "string" ? data.slug : documentId,
      localProjects,
    ),
  );
});

export const getProjects = cache(async (): Promise<Project[]> => {
  const all = await getAllProjects();
  return isPreviewBuild
    ? all
    : all.filter((project) => project.publishApproved);
});

export const getFeaturedProjects = cache(async (): Promise<Project[]> => {
  const projects = await getProjects();
  const featured = projects.filter((project) => project.featured);
  if (featured.length >= 3) return featured.slice(0, 3);
  const filler = projects.filter((project) => !project.featured);
  return [...featured, ...filler].slice(0, 3);
});

export const getProjectBySlug = cache(
  async (slug: string): Promise<Project | null> => {
    const projects = await getProjects();
    return projects.find((project) => project.slug === slug) ?? null;
  },
);

export const getProjectSlugs = cache(async (): Promise<string[]> => {
  const projects = await getProjects();
  return projects.map((project) => project.slug);
});

export const getCertifications = cache(async (): Promise<Certification[]> => {
  const all = await readCollection(
    "certifications",
    certificationSchema,
    (data, documentId) =>
      typeof data.id === "string" ? data.id : documentId,
    localCertifications,
  );

  return all
    .filter(
      (certification) =>
        isPreviewBuild || certification.publishApproved,
    )
    .sort((a, b) => a.order - b.order);
});

export const getCertificationById = cache(
  async (id: string): Promise<Certification | null> => {
    const certifications = await getCertifications();
    return certifications.find((certification) => certification.id === id) ?? null;
  },
);

export const getStories = cache(async (): Promise<Story[]> => {
  const all = await readCollection(
    "stories",
    storySchema,
    (data, documentId) =>
      typeof data.slug === "string" ? data.slug : documentId,
    localStories,
  );

  return all
    .filter((story) => isPreviewBuild || story.publishApproved)
    .sort((a, b) => a.order - b.order);
});

export const getSkillGroups = cache(async (): Promise<SkillGroup[]> => {
  const all = await readCollection(
    "skillGroups",
    skillGroupSchema,
    (data, documentId) =>
      typeof data.id === "string" ? data.id : documentId,
    localSkillGroups,
  );

  return all.sort((a, b) => a.order - b.order);
});

export const getSiteProfile = cache(async (): Promise<SiteProfile> => {
  const db = await getDb();
  if (!db) return localSiteProfile;

  try {
    const document = await db.collection("site").doc("profile").get();
    if (!document.exists) return localSiteProfile;

    const parsed = siteProfileSchema.safeParse(document.data());
    if (!parsed.success) {
      warnInvalid("site", "profile", parsed.error.flatten());
      return localSiteProfile;
    }
    return parsed.data;
  } catch (error) {
    console.error(
      "[content] Firestore read failed for site profile. Falling back to local seed content.",
      error,
    );
    return localSiteProfile;
  }
});
