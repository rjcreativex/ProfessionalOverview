import { SocialLink } from "@/components/ui/social-link";
import type { SocialLink as SocialLinkData } from "@/types/portfolio";

import styles from "./social-links.module.css";

export function SocialLinks({ links, label = "Professional profiles" }: { links: readonly SocialLinkData[]; label?: string }) {
  if (links.length === 0) return null;
  return <nav aria-label={label}><ul className={styles.list}>{links.map((link) => <li key={link.href}><SocialLink link={link} /></li>)}</ul></nav>;
}
