import type { SocialLink } from "@/types/portfolio";

import styles from "../hero-section.module.css";

export function HeroSocialLinks({ links }: { links: readonly SocialLink[] }) {
  if (links.length === 0) return null;

  return (
    <nav aria-label="Professional profiles">
      <ul className={styles.socialList}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>
              {link.label}<span className="sr-only">{link.external ? " (opens in a new tab)" : ""}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
