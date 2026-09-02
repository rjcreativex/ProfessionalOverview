import { BentoCard } from "@/components/cards/bento-card";
import { Tag } from "@/components/ui/tag";

import styles from "@/components/sections/professional-overview-section.module.css";

export function StrengthsCard({ strengths }: { strengths: readonly string[] }) {
  return (
    <BentoCard className={styles.strengthsCard} variant="muted">
      <p className={styles.label}>Core strengths</p>
      <h3 className={styles.cardHeading}>Capabilities that shape the work</h3>
      <ul className={styles.strengthList}>
        {strengths.map((strength) => <li key={strength}><Tag>{strength}</Tag></li>)}
      </ul>
    </BentoCard>
  );
}
