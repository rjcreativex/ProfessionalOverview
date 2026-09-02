import { BentoCard } from "@/components/cards/bento-card";
import type { Metric } from "@/types/portfolio";

import styles from "@/components/sections/professional-overview-section.module.css";

export function MetricCard({ metric, emphasis = false }: { metric: Metric; emphasis?: boolean }) {
  return (
    <BentoCard className={styles.metricCard} variant={emphasis ? "feature" : "metric"}>
      <p className={emphasis ? styles.labelLight : styles.label}>{metric.label}</p>
      <p className={styles.metricValue}>{metric.value}</p>
    </BentoCard>
  );
}
