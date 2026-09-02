import { Tag } from "@/components/ui/tag";
import { TechnologyBrandIcon } from "@/components/ui/technology-brand-icon";

import styles from "./technology-tags.module.css";

export function TechnologyTags({ technologies, label = "Technologies used" }: { technologies: readonly string[]; label?: string }) {
  if (technologies.length === 0) return null;

  return (
    <ul className={styles.list} aria-label={label}>
      {technologies.map((technology) => <li key={technology}><Tag className={styles.technologyTag}><TechnologyBrandIcon className={styles.brandIcon} name={technology} /><span>{technology}</span></Tag></li>)}
    </ul>
  );
}
