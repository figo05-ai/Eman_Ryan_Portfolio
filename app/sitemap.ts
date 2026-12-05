import type { MetadataRoute } from "next";
import { getCertifications, getProjects } from "@/lib/content/repository";
import { siteUrl } from "@/lib/site";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, certifications] = await Promise.all([
    getProjects(),
    getCertifications(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/work",
    "/labs",
    "/certifications",
    "/about",
    "/resume",
    "/contact",
    "/stories",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/work" ? 0.9 : 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: project.featured ? 0.8 : 0.6,
  }));

  const certificationRoutes: MetadataRoute.Sitemap = certifications.map(
    (certification) => ({
      url: `${siteUrl}/certifications/${certification.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    }),
  );

  return [...staticRoutes, ...projectRoutes, ...certificationRoutes];
}
