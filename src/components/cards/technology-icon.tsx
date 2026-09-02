import Image from "next/image";

import styles from "./skill-category-card.module.css";

const technologyMarks: Record<string, string> = {
  "Next.js": "N",
  React: "⚛",
  TypeScript: "TS",
  "CSS Modules": "CSS",
  "Design Tokens": "DT",
  "Responsive CSS Grid": "#",
  "WCAG 2.2": "AA",
  "Core Web Vitals": "CW",
  "Semantic HTML": "</>",
};

export function TechnologyIcon({ src, name }: { src?: string; name: string }) {
  const mark = technologyMarks[name] ?? name.slice(0, 2).toUpperCase();

  return (
    <span className={styles.iconScene} data-technology={name} aria-hidden="true">
      <span className={styles.iconTile}>
        {src ? <Image className={styles.icon} src={src} alt="" width={28} height={28} /> : <span className={`${styles.iconFallback} ${mark.length > 2 ? styles.compactMark : ""}`}>{mark}</span>}
      </span>
    </span>
  );
}
