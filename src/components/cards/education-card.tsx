import { BentoCard } from "@/components/cards/bento-card";
import { OverviewIcon } from "@/components/ui/overview-icon";
import type { Education } from "@/types/portfolio";

import styles from "./credential-card.module.css";

export function EducationCard({ education }: { education: Education }) {
  return <BentoCard as="article" className={styles.card}><div className={styles.cardTopline}><span className={styles.iconBadge} aria-hidden="true"><OverviewIcon name="education" /></span><p className={styles.label}>Education</p><span className={styles.credentialType}>Academic</span></div><div className={styles.cardContent}><h3>{education.degree}</h3><p className={styles.issuer}>{education.institution}</p>{education.startYear || education.endYear ? <p className={styles.date}>{education.startYear ? <time dateTime={education.startYear}>{education.startYear}</time> : null}{education.startYear && education.endYear ? " — " : null}{education.endYear ? <time dateTime={education.endYear}>{education.endYear}</time> : null}</p> : null}{education.field ? <p>{education.field}</p> : null}{education.honors?.length ? <ul>{education.honors.map((honor) => <li key={honor}>{honor}</li>)}</ul> : null}</div></BentoCard>;
}
