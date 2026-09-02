import { LinkButton } from "@/components/ui/link-button";
import { SectionShell } from "@/components/layout/section";
import { projects } from "@/content/projects";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <SectionShell containerClassName={styles.content} aria-labelledby="not-found-heading">
      <p className={styles.code}>404</p>
      <h1 id="not-found-heading" className={styles.title}>This page is not available.</h1>
      <p className={styles.description}>
        The address may have changed, or this content has not been published.
      </p>
      <div className={styles.actions}>
        <LinkButton href="/">Return home</LinkButton>
        {projects.length > 0 ? <LinkButton href="/projects" variant="secondary">View projects</LinkButton> : null}
      </div>
    </SectionShell>
  );
}
