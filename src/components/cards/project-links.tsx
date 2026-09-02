import Link from "next/link";

import { ExternalLink } from "@/components/ui/external-link";
import { projectPath } from "@/lib/routes";
import type { Project } from "@/types/portfolio";

import styles from "./project-links.module.css";

export function ProjectLinks({ project, includeCaseStudy = true }: { project: Project; includeCaseStudy?: boolean }) {
  if (!includeCaseStudy && !project.liveUrl && !project.repositoryUrl) return null;

  return (
    <div className={styles.links} aria-label={`${project.title} links`}>
      {includeCaseStudy ? <Link href={projectPath(project.slug)}>Read Case Study <span aria-hidden="true">→</span></Link> : null}
      {project.liveUrl ? <ExternalLink href={project.liveUrl}>View Live Project</ExternalLink> : null}
      {project.repositoryUrl ? <ExternalLink href={project.repositoryUrl}>View GitHub Repository</ExternalLink> : null}
    </div>
  );
}
