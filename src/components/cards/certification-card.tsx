import { BentoCard } from "@/components/cards/bento-card";
import { CredentialLink } from "@/components/ui/credential-link";
import { OverviewIcon } from "@/components/ui/overview-icon";
import { formatPortfolioDate } from "@/lib/dates";
import type { Certification } from "@/types/portfolio";

import styles from "./credential-card.module.css";

export function CertificationCard({ certification }: { certification: Certification }) {
  return <BentoCard as="article" className={`${styles.card} ${styles.certificationCard}`}><div className={styles.cardTopline}><span className={styles.iconBadge} aria-hidden="true"><OverviewIcon name="certificate" /></span><p className={styles.label}>Certification</p><span className={styles.credentialType}>Professional</span></div><div className={styles.cardContent}><h3>{certification.name}</h3><p className={styles.issuer}>{certification.issuer}</p>{certification.issuedAt ? <p className={styles.date}><time dateTime={certification.issuedAt}>{formatPortfolioDate(certification.issuedAt)}</time></p> : null}{certification.credentialUrl ? <CredentialLink href={certification.credentialUrl} /> : null}</div></BentoCard>;
}
