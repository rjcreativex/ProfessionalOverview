import styles from "./section-header.module.css";

type SectionHeaderProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeader({ id, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
