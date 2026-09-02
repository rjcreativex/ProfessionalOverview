import type { ReactNode } from "react";

import type { SocialLink } from "@/types/portfolio";

import styles from "../contact-section.module.css";

export function ContactDetails({ email, links, availability }: { email?: string; links: readonly SocialLink[]; availability?: string }) {
  const hasPublishedDetails = Boolean(email || links.length > 0 || availability);

  return (
    <div className={styles.details} aria-label="Contact details">
      {email ? <DetailCard icon={<EmailIcon />} label="Email" value={email} href={`mailto:${email}`} /> : null}
      {links.map((link) => <DetailCard icon={<NetworkIcon />} label={link.label} value={`Visit ${link.label}`} href={link.href} external={link.external} key={link.href} />)}
      {availability ? <DetailCard icon={<StatusIcon />} label="Availability" value={availability} /> : null}
      {!hasPublishedDetails ? (
        <article className={`${styles.detailCard} ${styles.previewCard}`}>
          <span className={styles.detailIcon}><StatusIcon /></span>
          <div>
            <p className={styles.detailLabel}>Contact interface ready</p>
            <p className={styles.detailValue}>Add your verified contact channels</p>
            <p className={styles.detailNote}>Set CONTACT_EMAIL and update social-links.ts to publish them here.</p>
          </div>
        </article>
      ) : null}
    </div>
  );
}

function DetailCard({ icon, label, value, href, external = false }: { icon: ReactNode; label: string; value: string; href?: string; external?: boolean }) {
  const content = <><span className={styles.detailIcon}>{icon}</span><span><span className={styles.detailLabel}>{label}</span><span className={styles.detailValue}>{value}</span></span>{href ? <span className={styles.detailArrow} aria-hidden="true">↗</span> : null}</>;

  return href ? <a className={styles.detailCard} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{content}{external ? <span className="sr-only"> (opens in a new tab)</span> : null}</a> : <article className={styles.detailCard}>{content}</article>;
}

function EmailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.75 6.75h16.5v10.5H3.75zM4.5 7.5l7.5 5.25 7.5-5.25" /></svg>;
}

function NetworkIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.25" /><path d="M3.9 12h16.2M12 3.75c2 2.2 3 4.95 3 8.25s-1 6.05-3 8.25M12 3.75C10 5.95 9 8.7 9 12s1 6.05 3 8.25" /></svg>;
}

function StatusIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.25" /><path d="M8.5 12.25l2.25 2.25 4.75-5" /></svg>;
}
