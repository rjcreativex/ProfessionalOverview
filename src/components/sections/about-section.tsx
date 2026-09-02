import { Section } from "@/components/layout/section";
import { AboutNarrative } from "@/components/sections/about/about-narrative";
import { AboutVisual } from "@/components/sections/about/about-visual";
import { ValueList } from "@/components/sections/about/value-list";
import type { About } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

import styles from "./about-section.module.css";

export function AboutSection({ about }: { about: About | null }) {
  if (!about) return null;

  return <Section id={SECTION_IDS.about} eyebrow="Background" title="About Me"><div className={styles.grid}><AboutVisual visual={about.visual} /><div className={styles.content}><AboutNarrative paragraphs={about.narrative} /><ValueList values={about.values} /></div></div></Section>;
}
