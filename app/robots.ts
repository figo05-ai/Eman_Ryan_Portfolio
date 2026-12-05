import type { MetadataRoute } from "next";
import { isPreviewBuild, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewBuild) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
      host: siteUrl,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
