import { BentoCard } from "@/components/cards/bento-card";

import styles from "@/components/sections/professional-overview-section.module.css";

export function OverviewSummaryCard({ summary }: { summary: string }) {
  return (
    <BentoCard className={styles.summaryCard}>
      <p className={styles.label}>Professional summary</p>
      <h3 className={styles.summaryHeading}>Career perspective and professional value</h3>
      <p className={styles.summary}>{summary}</p>
    </BentoCard>
  );
}
