import styles from "../hero-section.module.css";

export function HeroGraphic() {
  return (
    <div className={styles.graphicScene} aria-hidden="true">
      <div className={styles.orbitRing} />
      <div className={`${styles.orbitRing} ${styles.orbitRingTwo}`} />
      <div className={styles.coreGlow} />
      <div className={styles.cube}>
        <span className={styles.cubeFront} />
        <span className={styles.cubeBack} />
        <span className={styles.cubeRight} />
        <span className={styles.cubeLeft} />
        <span className={styles.cubeTop} />
        <span className={styles.cubeBottom} />
      </div>
      <span className={`${styles.satellite} ${styles.satelliteOne}`} />
      <span className={`${styles.satellite} ${styles.satelliteTwo}`} />
      <span className={`${styles.satellite} ${styles.satelliteThree}`} />
    </div>
  );
}
