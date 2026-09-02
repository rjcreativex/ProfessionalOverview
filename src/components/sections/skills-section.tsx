import { SkillCategoryCard } from "@/components/cards/skill-category-card";
import { Section } from "@/components/layout/section";
import type { SkillCategory } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

import styles from "./skills-section.module.css";

export function SkillsSection({ categories }: { categories: readonly SkillCategory[] }) {
  if (categories.length === 0) return null;
  return <Section id={SECTION_IDS.skills} eyebrow="Capabilities" title="Skills & Technologies" description="A practical toolkit organized by the areas where it creates the most value."><div className={styles.grid}>{categories.map((category, index) => <div className={index === 0 ? styles.primary : styles.secondary} key={category.id}><SkillCategoryCard category={category} index={index} featured={index === 0} /></div>)}</div></Section>;
}
