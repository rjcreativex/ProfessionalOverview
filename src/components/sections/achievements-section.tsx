import { AchievementCard } from "@/components/cards/achievement-card";
import { Section } from "@/components/layout/section";
import type { Achievement } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

import styles from "./achievements-section.module.css";

export function AchievementsSection({ achievements }: { achievements: readonly Achievement[] }) {
  if (achievements.length === 0) return null;
  return <Section id={SECTION_IDS.achievements} eyebrow="Recognition" title="Achievements"><div className={styles.grid}>{achievements.map((achievement, index) => <AchievementCard achievement={achievement} index={index} key={`${achievement.title}-${achievement.year ?? index}`} />)}</div></Section>;
}
