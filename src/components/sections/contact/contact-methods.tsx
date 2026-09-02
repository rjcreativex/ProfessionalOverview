import { LinkButton } from "@/components/ui/link-button";
import type { SocialLink } from "@/types/portfolio";
import { EmailComposer } from "@/components/sections/contact/email-composer";

import styles from "../contact-section.module.css";

export function ContactMethods({ email, links }: { email?: string; links: readonly SocialLink[] }) {
  return (
    <div className={styles.methods}>
      {email ? <EmailComposer email={email} /> : null}
      {links.map((link) => <LinkButton href={link.href} external={link.external} variant="secondary" size="lg" key={link.href}>{link.label}</LinkButton>)}
    </div>
  );
}
