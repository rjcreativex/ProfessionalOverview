import { BentoCard } from "@/components/cards/bento-card";
import { SkillItem } from "@/components/cards/skill-item";
import type { SkillCategory } from "@/types/portfolio";

import styles from "./skill-category-card.module.css";

export function SkillCategoryCard({ category, index, featured = false }: { category: SkillCategory; index: number; featured?: boolean }) {
  return <BentoCard as="article" className={[styles.card, featured && styles.featured].filter(Boolean).join(" ")} variant={featured ? "metric" : "default"}><header className={styles.header}><span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><p>{category.skills.length} capabilities</p><h3>{category.title}</h3></div></header><ul>{category.skills.map((skill) => <SkillItem key={skill.name} skill={skill} />)}</ul></BentoCard>;
}
