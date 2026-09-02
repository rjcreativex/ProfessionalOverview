import { CurrentFocusCard } from "@/components/cards/current-focus-card";
import { MetricCard } from "@/components/cards/metric-card";
import { OverviewSummaryCard } from "@/components/cards/overview-summary-card";
import { StrengthsCard } from "@/components/cards/strengths-card";
import { Section } from "@/components/layout/section";
import type { ProfessionalOverview } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

import styles from "./professional-overview-section.module.css";

export function ProfessionalOverviewSection({ overview }: { overview: ProfessionalOverview | null }) {
  if (!overview) return null;

  return (
    <Section
      id={SECTION_IDS.overview}
      eyebrow="Professional snapshot"
      title="Professional Overview"
      description="Experience, core capabilities, and current professional direction at a glance."
    >
      <div className={styles.grid}>
        <OverviewSummaryCard summary={overview.summary} />
        {overview.metrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} emphasis={index === 0} />
        ))}
        <StrengthsCard strengths={overview.strengths} />
        <CurrentFocusCard currentFocus={overview.currentFocus} />
      </div>
    </Section>
  );
}
