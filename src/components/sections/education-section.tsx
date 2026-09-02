import { CertificationCard } from "@/components/cards/certification-card";
import { EducationCard } from "@/components/cards/education-card";
import { Section } from "@/components/layout/section";
import type { Certification, Education } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

import styles from "./education-section.module.css";

export function EducationSection({ education, certifications }: { education: readonly Education[]; certifications: readonly Certification[] }) {
  if (education.length === 0 && certifications.length === 0) return null;
  return <Section id={SECTION_IDS.education} eyebrow="Learning" title="Education & Certifications" description="Academic foundations and focused training that support my approach to modern software engineering."><div className={styles.grid}>{education.map((item) => <EducationCard key={`${item.institution}-${item.degree}`} education={item} />)}{certifications.map((item) => <CertificationCard key={`${item.issuer}-${item.name}`} certification={item} />)}</div></Section>;
}
