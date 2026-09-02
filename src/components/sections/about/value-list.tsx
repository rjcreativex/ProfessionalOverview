import type { About } from "@/types/portfolio";

import styles from "../about-section.module.css";

export function ValueList({ values }: { values: About["values"] }) {
  if (values.length === 0) return null;

  return <ul className={styles.values}>{values.map((value) => <li key={value.title}><strong>{value.title}</strong><span>{value.description}</span></li>)}</ul>;
}
