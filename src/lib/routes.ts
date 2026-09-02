import { isProjectSlug } from "@/lib/validation";

export const ROUTES = {
  home: "/",
  projects: "/projects",
  resume: "/resume",
} as const;

export const SECTION_IDS = {
  overview: "overview",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  education: "education",
  achievements: "achievements",
  contact: "contact",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];
export type SectionHref = `#${SectionId}`;

export function sectionHref(section: SectionId): SectionHref {
  return `#${section}`;
}

export function projectPath(slug: string): `/projects/${string}` {
  if (!isProjectSlug(slug)) {
    throw new Error(`Invalid project slug "${slug}". Use lowercase kebab-case.`);
  }

  return `/projects/${slug}`;
}
