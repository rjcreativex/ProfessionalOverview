import { Container } from "./container";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/social-links";
import { isEmailAddress } from "@/lib/validation";

import styles from "./site-footer.module.css";

export function SiteFooter() {
  const email = process.env.CONTACT_EMAIL;

  return (
    <footer className={styles.footer}>
      <Container className={styles.content}>
        <p className={styles.brand}>{profile?.name ?? "Professional Portfolio"}</p>
        <p className={styles.note}>
          {profile ? `Designed and built by ${profile.name}.` : "Built with Next.js, semantic HTML, and accessibility at the foundation."}
        </p>
        <SocialLinks links={socialLinks} label="Footer professional profiles" />
        {email && isEmailAddress(email) ? <a className={styles.email} href={`mailto:${email}`}>Email</a> : null}
        <p className={styles.copyright}>
          <span aria-hidden="true">©</span> {new Date().getFullYear()}
          <span className="sr-only">Copyright</span>
        </p>
      </Container>
    </footer>
  );
}
