export function isSafeExternalUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "mailto:";
  } catch {
    return false;
  }
}

export function isProjectSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function isEmailAddress(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function assertUniqueProjectSlugs(slugs: readonly string[]): void {
  const seen = new Set<string>();

  for (const slug of slugs) {
    if (!isProjectSlug(slug)) {
      throw new Error(`Invalid project slug "${slug}". Use lowercase kebab-case.`);
    }

    if (seen.has(slug)) {
      throw new Error(`Duplicate project slug "${slug}".`);
    }

    seen.add(slug);
  }
}

type PublicProject = {
  title: string;
  slug: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  technologies: readonly string[];
  liveUrl?: string;
  repositoryUrl?: string;
};

export function assertValidProjects(projects: readonly PublicProject[]): void {
  assertUniqueProjectSlugs(projects.map((project) => project.slug));

  for (const project of projects) {
    if (!project.title.trim() || !project.description.trim()) throw new Error(`Project "${project.slug}" needs a title and description.`);
    if (project.image.width <= 0 || project.image.height <= 0) throw new Error(`Project "${project.slug}" needs positive image dimensions.`);
    if (!project.image.alt.trim() || /^(image|screenshot|project image)$/i.test(project.image.alt.trim())) throw new Error(`Project "${project.slug}" needs meaningful image alt text.`);
    if (project.technologies.length === 0) throw new Error(`Project "${project.slug}" needs at least one technology.`);
    for (const url of [project.liveUrl, project.repositoryUrl]) {
      if (url && !isSafeExternalUrl(url)) throw new Error(`Project "${project.slug}" contains an unsafe external URL.`);
    }
  }
}

export function assertValidSocialLinks(links: readonly { label: string; href: string; external: boolean }[]): void {
  const hrefs = new Set<string>();
  for (const link of links) {
    if (!link.label.trim()) throw new Error("Every social link needs a descriptive label.");
    if (!isSafeExternalUrl(link.href)) throw new Error(`Social link "${link.label}" must use HTTPS or mailto.`);
    if (hrefs.has(link.href)) throw new Error(`Duplicate social link "${link.href}".`);
    hrefs.add(link.href);
  }
}
