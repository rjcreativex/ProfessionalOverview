import { BentoCard } from "@/components/cards/bento-card";
import type { Achievement } from "@/types/portfolio";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/external-link";

import styles from "./achievement-card.module.css";

export function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const link = achievement.link ? (/^https?:\/\//.test(achievement.link) ? <ExternalLink href={achievement.link}>View {achievement.title}</ExternalLink> : <Link href={achievement.link}>View {achievement.title}</Link>) : null;
  return <BentoCard as="article" variant={index === 1 ? "metric" : "default"}><span className={styles.index}>{achievement.icon ?? String(index + 1).padStart(2, "0")}</span><h3>{achievement.title}</h3><p>{achievement.description}</p>{achievement.year ? <time dateTime={achievement.year}>{achievement.year}</time> : null}{link}</BentoCard>;
}
