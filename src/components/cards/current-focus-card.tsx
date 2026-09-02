import { BentoCard } from "@/components/cards/bento-card";

import styles from "@/components/sections/professional-overview-section.module.css";

export function CurrentFocusCard({ currentFocus }: { currentFocus: string }) {
  return (
    <BentoCard className={styles.focusCard}>
      <p className={styles.label}>Current focus</p>
      <h3 className={styles.cardHeading}>{currentFocus}</h3>
    </BentoCard>
  );
}
