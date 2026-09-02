export const SITE_NAME = "Professional Portfolio";
export const SITE_LANGUAGE = "en";
export const SITE_DESCRIPTION =
  "A professional portfolio presenting experience, capabilities, and selected work.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const hasValidSiteUrl = Boolean(configuredSiteUrl && /^https?:\/\//.test(configuredSiteUrl));
export const SITE_URL = hasValidSiteUrl ? configuredSiteUrl!.replace(/\/$/, "") : "http://localhost:3000";
export const IS_INDEXABLE_DEPLOYMENT = hasValidSiteUrl && (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production");
