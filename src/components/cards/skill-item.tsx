import { TechnologyIcon } from "@/components/cards/technology-icon";
import type { Skill } from "@/types/portfolio";

import styles from "./skill-category-card.module.css";

export function SkillItem({ skill }: { skill: Skill }) {
  return <li className={styles.skill}><TechnologyIcon src={skill.icon} name={skill.name} /><span className={styles.skillName}>{skill.name}</span>{skill.level ? <span className={styles.level}><span className={styles.levelDot} aria-hidden="true" />{skill.level}</span> : null}</li>;
}
