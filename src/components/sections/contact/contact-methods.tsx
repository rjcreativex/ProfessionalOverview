import { LinkButton } from "@/components/ui/link-button";
import type { SocialLink } from "@/types/portfolio";

import styles from "../contact-section.module.css";

export function ContactMethods({ email, links }: { email?: string; links: readonly SocialLink[] }) {
  return (
    <div className={styles.methods}>
      {email ? <LinkButton href={`mailto:${email}`} size="lg">Send an Email</LinkButton> : null}
      {links.map((link) => <LinkButton href={link.href} external={link.external} variant="secondary" size="lg" key={link.href}>{link.label}</LinkButton>)}
    </div>
  );
}
