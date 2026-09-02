import { BentoCard } from "@/components/cards/bento-card";
import { OverviewIcon } from "@/components/ui/overview-icon";

import styles from "@/components/sections/professional-overview-section.module.css";

export function CurrentFocusCard({ currentFocus }: { currentFocus: string }) {
  return (
    <BentoCard className={styles.focusCard}>
      <div className={styles.cardTopline}>
        <span className={styles.iconBadge}><OverviewIcon name="focus" /></span>
        <p className={styles.label}>Current focus</p>
      </div>
      <h3 className={styles.cardHeading}>{currentFocus}</h3>
    </BentoCard>
  );
}
