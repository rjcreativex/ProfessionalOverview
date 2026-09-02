import { SectionShell } from "@/components/layout/section";
import { AvailabilityBadge } from "@/components/sections/hero/availability-badge";
import { HeroActions } from "@/components/sections/hero/hero-actions";
import { HeroHeading } from "@/components/sections/hero/hero-heading";
import { HeroSocialLinks } from "@/components/sections/hero/hero-social-links";
import { HeroVisual } from "@/components/sections/hero/hero-visual";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/social-links";
import { projects } from "@/content/projects";
import { isEmailAddress, isHttpsUrl } from "@/lib/validation";

import styles from "./hero-section.module.css";

export function HeroSection() {
  const hasContact = Boolean(process.env.CONTACT_EMAIL && isEmailAddress(process.env.CONTACT_EMAIL)) || Boolean(process.env.CONTACT_FORM_ENDPOINT && isHttpsUrl(process.env.CONTACT_FORM_ENDPOINT)) || socialLinks.length > 0;

  return (
    <SectionShell id="hero" aria-labelledby="hero-heading" containerClassName={`${styles.container} enter-up`}>
      <div className={styles.grid}>
        <div className={styles.content}>
          <AvailabilityBadge availability={profile?.availability ?? "Implementation preview"} preview={!profile} />
          <HeroHeading profile={profile} />
          <HeroActions resumePath={profile?.resumePath} hasProjects={projects.length > 0} hasContact={hasContact} />
          <HeroSocialLinks links={socialLinks} />
        </div>
        <HeroVisual name={profile?.name} role={profile?.role} />
      </div>
    </SectionShell>
  );
}
