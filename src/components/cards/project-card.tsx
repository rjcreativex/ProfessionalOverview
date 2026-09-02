import Image from "next/image";
import Link from "next/link";

import { ProjectLinks } from "@/components/cards/project-links";
import { TechnologyTags } from "@/components/ui/technology-tags";
import type { Project } from "@/types/portfolio";
import { projectPath } from "@/lib/routes";

import styles from "./project-card.module.css";

export function ProjectCard({ project, headingLevel = "h2", layout = "default" }: { project: Project; headingLevel?: "h2" | "h3"; layout?: "default" | "featured" }) {
  const href = projectPath(project.slug);
  const Heading = headingLevel;

  return (
    <article className={styles.card} data-layout={layout}>
      <Link className={styles.visualLink} href={href} tabIndex={-1} aria-hidden="true">
        <Image
          className={styles.image}
          src={project.image.src}
          alt=""
          width={project.image.width}
          height={project.image.height}
          sizes={layout === "featured" ? "(max-width: 768px) 100vw, 56vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"}
        />
      </Link>
      <div className={styles.content}>
        <p className={styles.category}>{project.category}</p>
        <Heading className={styles.title}>
          <Link href={href}>{project.title}</Link>
        </Heading>
        {project.outcome ? <p className={styles.outcome}>{project.outcome}</p> : null}
        <p className={styles.description}>{project.description}</p>
        <TechnologyTags technologies={project.technologies} label={`${project.title} technologies`} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
