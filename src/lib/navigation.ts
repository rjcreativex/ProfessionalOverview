import type { NavigationItem } from "@/types/portfolio";
import { SECTION_IDS, sectionHref } from "@/lib/routes";

export const PRIMARY_NAVIGATION: readonly NavigationItem[] = [
  { label: "Overview", href: sectionHref(SECTION_IDS.overview) },
  { label: "About", href: sectionHref(SECTION_IDS.about) },
  { label: "Skills", href: sectionHref(SECTION_IDS.skills) },
  { label: "Experience", href: sectionHref(SECTION_IDS.experience) },
  { label: "Projects", href: sectionHref(SECTION_IDS.projects) },
  { label: "Contact", href: sectionHref(SECTION_IDS.contact) },
] as const;

export function navigationPath(href: NavigationItem["href"]): string {
  return href.startsWith("#") ? `/${href}` : href;
}
