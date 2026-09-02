import { ProjectCard } from "@/components/cards/project-card";
import { Section } from "@/components/layout/section";
import type { Project } from "@/types/portfolio";
import { LinkButton } from "@/components/ui/link-button";
import { ROUTES, SECTION_IDS } from "@/lib/routes";

import styles from "./featured-projects-section.module.css";

export function FeaturedProjectsSection({ projects }: { projects: readonly Project[] }) {
  const featuredProjects = projects.filter((project) => project.featured);
  if (featuredProjects.length === 0) return null;

  return (
    <Section id={SECTION_IDS.projects} eyebrow="Selected work" title="Featured Projects" description="Selected projects demonstrating outcomes, decisions, and technical execution.">
      <div className={styles.grid} data-count={featuredProjects.length}>
        {featuredProjects.map((project, index) => <div className={index === 0 ? styles.featured : styles.supporting} key={project.slug}><ProjectCard project={project} headingLevel="h3" layout={index === 0 ? "featured" : "default"} /></div>)}
      </div>
      <div className={styles.actions}><LinkButton href={ROUTES.projects} variant="secondary">View All Projects</LinkButton></div>
    </Section>
  );
}
