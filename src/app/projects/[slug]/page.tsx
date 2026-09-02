import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Tag } from "@/components/ui/tag";
import { ProjectLinks } from "@/components/cards/project-links";
import { TechnologyTags } from "@/components/ui/technology-tags";
import { getProjectBySlug, projects } from "@/content/projects";
import { createMetadata } from "@/lib/metadata";
import { isProjectSlug } from "@/lib/validation";
import { projectPath } from "@/lib/routes";

import styles from "./project-detail.module.css";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isProjectSlug(slug)) return {};
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return createMetadata({
    title: project.seo?.title ?? project.title,
    description: project.seo?.description ?? project.description,
    path: projectPath(project.slug),
    image: project.seo?.image,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  if (!isProjectSlug(slug)) notFound();
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const details = project.details;

  return (
    <article>
      <header className={styles.hero}>
        <Container className={styles.heroContent}>
          <p className={styles.category}>{project.category}</p>
          <h1 className={styles.title}>{project.title}</h1>
          {project.outcome ? <p className={styles.outcome}>{project.outcome}</p> : null}
          <p className={styles.description}>{project.description}</p>
          <div className={styles.tags}>{project.technologies.map((item) => <Tag key={item}>{item}</Tag>)}</div>
        </Container>
      </header>

      <Container className={styles.body}>
        <Image className={styles.image} src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 1280px) 100vw, 1200px" priority />
        {details?.problem ? <CaseStudySection title="Problem"><p>{details.problem}</p></CaseStudySection> : null}
        {details?.context ? <CaseStudySection title="Context"><p>{details.context}</p></CaseStudySection> : null}
        {details?.role ? <CaseStudySection title="Role"><p>{details.role}</p></CaseStudySection> : null}
        {details?.goals?.length ? <CaseStudySection title="Goals"><ul>{details.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></CaseStudySection> : null}
        {details?.process ? <CaseStudySection title="Process"><p>{details.process}</p></CaseStudySection> : null}
        {details?.architecture ? <CaseStudySection title="Architecture & Design"><p>{details.architecture}</p></CaseStudySection> : null}
        {details?.implementation ? <CaseStudySection title="Implementation"><p>{details.implementation}</p></CaseStudySection> : null}
        {details?.challenges?.length ? <CaseStudySection title="Challenges"><ul>{details.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul></CaseStudySection> : null}
        {details?.solution ? <CaseStudySection title="Solution"><p>{details.solution}</p></CaseStudySection> : null}
        {details?.results?.length ? <CaseStudySection title="Results"><ul>{details.results.map((result) => <li key={result}>{result}</li>)}</ul></CaseStudySection> : null}
        {details?.lessonsLearned?.length ? <CaseStudySection title="Lessons Learned"><ul>{details.lessonsLearned.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul></CaseStudySection> : null}
        {project.technologies.length > 0 ? <CaseStudySection title="Technology Stack"><TechnologyTags technologies={project.technologies} /></CaseStudySection> : null}
        {project.liveUrl || project.repositoryUrl ? <CaseStudySection title="Project Links"><ProjectLinks project={project} includeCaseStudy={false} /></CaseStudySection> : null}
      </Container>
    </article>
  );
}

function CaseStudySection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className={styles.section}><h2>{title}</h2>{children}</section>;
}
