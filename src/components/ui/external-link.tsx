import type { AnchorHTMLAttributes, ReactNode } from "react";

import styles from "./external-link.module.css";

export function ExternalLink({ children, className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  return <a className={[styles.link, className].filter(Boolean).join(" ")} target="_blank" rel="noreferrer" {...props}>{children}<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span></a>;
}
