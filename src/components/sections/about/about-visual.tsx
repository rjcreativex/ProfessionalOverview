import Image from "next/image";

import type { About } from "@/types/portfolio";

import styles from "../about-section.module.css";

export function AboutVisual({ visual }: { visual?: About["visual"] }) {
  if (visual) {
    return <div className={styles.visual}><Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} sizes="(max-width: 768px) 100vw, 40vw" /></div>;
  }

  return (
    <div className={styles.abstractVisual} aria-hidden="true">
      <span className={styles.visualIndex}>01 / Perspective</span>
      <span className={styles.visualMark}>A</span>
      <span className={styles.visualCaption}>Ideas · Systems · People</span>
    </div>
  );
}
