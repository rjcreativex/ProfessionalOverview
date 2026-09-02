import styles from "../hero-section.module.css";
import { HeroGraphic } from "./hero-graphic";

export function HeroVisual({ name, role }: { name?: string; role?: string }) {
  const monogram = name?.trim().charAt(0).toUpperCase() || "P";

  return (
    <aside className={styles.visual} aria-label="Professional profile summary">
      <div className={styles.visualGlow} aria-hidden="true" />
      <div className={styles.visualGrid} aria-hidden="true" />
      <HeroGraphic />
      <div className={styles.visualTop}>
        <div className={styles.monogram} aria-hidden="true">{monogram}</div>
        <span className={styles.visualNumber}>Portfolio / 2026</span>
      </div>
      <div className={styles.visualContent}>
        <p>{name ?? "Professional identity"}</p>
        <strong>{role ?? "Role and specialization"}</strong>
      </div>
      <div className={styles.visualFooter}>
        <span>Selected work</span>
        <span>Experience</span>
        <span>Capabilities</span>
      </div>
    </aside>
  );
}
