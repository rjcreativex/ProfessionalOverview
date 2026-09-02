import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/cards/project-card";
import { Section } from "@/components/layout/section";
import { projects } from "@/content/projects";
import { createMetadata } from "@/lib/metadata";

import styles from "./projects.module.css";

export const metadata = createMetadata({
  title: "Projects",
  description: "Selected professional projects and case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  if (projects.length === 0) notFound();

  return (
    <Section
      id="project-archive"
      eyebrow="Portfolio archive"
      title="All Projects"
      description="A complete selection of projects, outcomes, and technical case studies."
      containerClassName={styles.page}
    >
      <div className={styles.grid} data-count={projects.length}>
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </Section>
  );
}
