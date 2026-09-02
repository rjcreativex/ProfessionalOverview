import { Tag } from "@/components/ui/tag";

import styles from "./technology-tags.module.css";

export function TechnologyTags({ technologies, label = "Technologies used" }: { technologies: readonly string[]; label?: string }) {
  if (technologies.length === 0) return null;

  return (
    <ul className={styles.list} aria-label={label}>
      {technologies.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}
    </ul>
  );
}
