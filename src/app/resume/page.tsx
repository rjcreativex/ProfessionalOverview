import { notFound } from "next/navigation";

import { LinkButton } from "@/components/ui/link-button";
import { Container } from "@/components/layout/container";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { skillCategories } from "@/content/skills";
import { createMetadata } from "@/lib/metadata";

import styles from "./resume.module.css";

export const metadata = createMetadata({
  title: "Résumé",
  description: "Professional experience, capabilities, and education.",
  path: "/resume",
});

export default function ResumePage() {
  if (!profile?.resumePath) notFound();

  return (
    <Container className={styles.resume}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>Résumé</p><h1>{profile.name}</h1><p className={styles.role}>{profile.role}</p><p>{profile.summary}</p></div>
        <LinkButton href={profile.resumePath}>Download PDF</LinkButton>
      </header>

      {experiences.length > 0 ? <section><h2>Experience</h2><div className={styles.entries}>{experiences.map((item) => <article key={item.id}><header><h3>{item.role}</h3><p>{item.company}</p><p><time>{item.startDate}</time> – <time>{item.endDate ?? "Present"}</time></p></header><p>{item.summary}</p><ul>{item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul></article>)}</div></section> : null}
      {skillCategories.length > 0 ? <section><h2>Skills</h2><div className={styles.entries}>{skillCategories.map((category) => <article key={category.id}><h3>{category.title}</h3><p>{category.skills.map((skill) => skill.name).join(" · ")}</p></article>)}</div></section> : null}
      {education.length > 0 ? <section><h2>Education</h2><div className={styles.entries}>{education.map((item) => <article key={`${item.institution}-${item.degree}`}><h3>{item.degree}</h3><p>{item.institution}</p>{item.startYear || item.endYear ? <p>{item.startYear ? <time dateTime={item.startYear}>{item.startYear}</time> : null}{item.startYear && item.endYear ? " – " : null}{item.endYear ? <time dateTime={item.endYear}>{item.endYear}</time> : null}</p> : null}</article>)}</div></section> : null}
    </Container>
  );
}
