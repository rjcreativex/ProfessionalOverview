import type { SocialLink as SocialLinkData } from "@/types/portfolio";

import styles from "./social-links.module.css";

export function SocialLink({ link }: { link: SocialLinkData }) {
  const Icon = link.icon;
  return <a className={styles.link} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{Icon ? <Icon className={styles.icon} aria-hidden /> : null}<span>{link.label}</span>{link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}</a>;
}
