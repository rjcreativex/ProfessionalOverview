import { LinkButton } from "@/components/ui/link-button";
import { ROUTES, SECTION_IDS, sectionHref } from "@/lib/routes";

import styles from "../hero-section.module.css";

export function HeroActions({ resumePath, hasProjects, hasContact }: { resumePath?: string; hasProjects: boolean; hasContact: boolean }) {
  return (
    <div className={styles.actions}>
      {hasProjects ? <LinkButton href={sectionHref(SECTION_IDS.projects)} size="lg">View Projects</LinkButton> : null}
      {resumePath ? <LinkButton href={ROUTES.resume} variant="secondary" size="lg">Download Résumé</LinkButton> : null}
      {hasContact ? <LinkButton href={sectionHref(SECTION_IDS.contact)} variant={hasProjects ? "tertiary" : "primary"}>Let&apos;s Talk <span className={styles.actionArrow} aria-hidden="true">→</span></LinkButton> : null}
    </div>
  );
}
