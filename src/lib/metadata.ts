import type { Metadata } from "next";

import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  image,
  siteName = SITE_NAME,
}: {
  title?: string;
  description?: string;
  path?: `/${string}` | "/";
  image?: string;
  siteName?: string;
} = {}): Metadata {
  const pageTitle = title ?? siteName;
  const url = new URL(path, SITE_URL);

  return {
    metadataBase: new URL(SITE_URL),
    title: title ?? SITE_NAME,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: pageTitle,
      description,
      siteName,
      url,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
