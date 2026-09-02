import type { Profile } from "@/types/portfolio";

import styles from "../hero-section.module.css";

export function HeroHeading({ profile }: { profile: Profile | null }) {
  return (
    <div className={styles.headingGroup}>
      <p className={styles.eyebrow}>{profile?.role ?? "Professional Portfolio"}</p>
      <h1 id="hero-heading" className={styles.heading} data-primary-headline>
        {profile?.headline ?? "A clear, credible home for professional work and experience."}
      </h1>
      <p className={styles.summary}>
        {profile?.summary ?? "Verified career information will shape this professional introduction, selected work, and experience."}
      </p>
      {profile?.location ? <p className={styles.location}>{profile.location}</p> : null}
    </div>
  );
}
