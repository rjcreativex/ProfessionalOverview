import type { MetadataRoute } from "next";

import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/utils";
import { projectPath, ROUTES } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(ROUTES.home),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  if (projects.length > 0) {
    routes.push(
      { url: absoluteUrl(ROUTES.projects), changeFrequency: "monthly", priority: 0.8 },
      ...projects.map((project) => ({
        url: absoluteUrl(projectPath(project.slug)),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    );
  }

  if (profile?.resumePath) {
    routes.push({ url: absoluteUrl(ROUTES.resume), changeFrequency: "monthly", priority: 0.6 });
  }

  return routes;
}
