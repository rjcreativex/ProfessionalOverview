import Image from "next/image";

import { Section } from "@/components/layout/section";
import type { Profile } from "@/types/portfolio";

import styles from "./profile-section.module.css";

export function ProfileSection({ profile }: { profile: Profile }) {
  const initials = profile.name.split(/\s+/).filter(Boolean).map((part) => part[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();

  return (
    <Section id="profile" eyebrow="Identity" title="Professional Profile" description="A quick introduction to my role, location, and engineering focus.">
      <article className={styles.card} aria-label={`${profile.name} professional profile`}>
        <div className={styles.identity}>
          <div className={`${styles.avatar} ${profile.image ? styles.photoAvatar : ""}`}>
            <span className={styles.avatarOrbit} aria-hidden="true" />
            {profile.image ? <Image className={styles.profileImage} src={profile.image.src} alt={profile.image.alt} width={profile.image.width} height={profile.image.height} sizes="(max-width: 768px) 112px, 140px" /> : <span aria-hidden="true">{initials}</span>}
            <i aria-hidden="true" />
          </div>
          <div>
            <p className={styles.kicker}>Enterprise software engineer</p>
            <h3>{profile.name}</h3>
            <p className={styles.role}>{profile.role}</p>
          </div>
        </div>
        <p className={styles.summary}>{profile.summary}</p>
        <dl className={styles.details}>
          {profile.location ? <div><dt>Based in</dt><dd>{profile.location}</dd></div> : null}
          {profile.email ? <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div> : null}
          {profile.phone ? <div><dt>Phone</dt><dd><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></dd></div> : null}
        </dl>
        <div className={styles.focus} aria-label="Professional focus">
          <span>Enterprise engineering</span><span>Full-stack delivery</span><span>Cloud-native systems</span>
        </div>
      </article>
    </Section>
  );
}
