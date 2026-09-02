import { BentoCard } from "@/components/cards/bento-card";
import type { Metric } from "@/types/portfolio";
import { OverviewIcon } from "@/components/ui/overview-icon";

import styles from "@/components/sections/professional-overview-section.module.css";

export function MetricCard({ metric, emphasis = false }: { metric: Metric; emphasis?: boolean }) {
  return (
    <BentoCard className={styles.metricCard} variant={emphasis ? "feature" : "metric"}>
      <div className={styles.cardTopline}>
        <span className={`${styles.iconBadge} ${emphasis ? styles.iconBadgeLight : ""}`}>
          <OverviewIcon name={emphasis ? "briefcase" : "calendar"} />
        </span>
        <p className={emphasis ? styles.labelLight : styles.label}>{metric.label}</p>
      </div>
      <p className={styles.metricValue}>{metric.value}</p>
    </BentoCard>
  );
}
