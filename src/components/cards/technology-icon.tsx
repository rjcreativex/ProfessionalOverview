import Image from "next/image";
import type { CSSProperties } from "react";
import { getTechnologyBrand, TechnologyBrandIcon } from "@/components/ui/technology-brand-icon";

import styles from "./skill-category-card.module.css";

export function TechnologyIcon({ src, name }: { src?: string; name: string }) {
  const brand = getTechnologyBrand(name);
  const brandStyle = { "--brand-color": brand.color } as CSSProperties;

  return (
    <span className={styles.iconScene} data-technology={name} style={brandStyle} aria-hidden="true">
      <span className={styles.iconTile}>
        {src ? <Image className={styles.icon} src={src} alt="" width={28} height={28} /> : <TechnologyBrandIcon className={styles.brandIcon} name={name} />}
      </span>
    </span>
  );
}
