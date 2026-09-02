import { BentoCard } from "@/components/cards/bento-card";
import { OverviewIcon } from "@/components/ui/overview-icon";

import styles from "@/components/sections/professional-overview-section.module.css";

export function OverviewSummaryCard({ summary }: { summary: string }) {
  return (
    <BentoCard className={styles.summaryCard}>
      <div className={styles.cardTopline}>
        <span className={styles.iconBadge}><OverviewIcon name="architecture" /></span>
        <p className={styles.label}>Professional summary</p>
      </div>
      <div className={styles.summaryContent}>
        <h3 className={styles.summaryHeading}>Career perspective and professional value</h3>
        <p className={styles.summary}>{summary}</p>
      </div>
      <div className={styles.orbitScene} aria-hidden="true">
        <span className={styles.orbitCore}><OverviewIcon name="architecture" /></span>
        <span className={`${styles.orbit} ${styles.orbitOne}`}><i /></span>
        <span className={`${styles.orbit} ${styles.orbitTwo}`}><i /></span>
        <span className={`${styles.orbit} ${styles.orbitThree}`}><i /></span>
      </div>
    </BentoCard>
  );
}
