import type { MetadataRoute } from "next";

import { IS_INDEXABLE_DEPLOYMENT, SITE_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(IS_INDEXABLE_DEPLOYMENT ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
