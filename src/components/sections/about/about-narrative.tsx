import styles from "../about-section.module.css";

export function AboutNarrative({ paragraphs }: { paragraphs: readonly string[] }) {
  return <div className={styles.narrative}>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>;
}
