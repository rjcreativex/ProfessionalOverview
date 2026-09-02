import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import type { ButtonSize, ButtonVariant } from "./button";
import styles from "./button.module.css";

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
};

export function LinkButton({ href, children, className, variant = "primary", size = "md", external, target, rel, ...props }: LinkButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  const isExternal = external ?? /^https?:\/\//.test(href);
  const isNative = isExternal || href.startsWith("mailto:") || href.startsWith("#");

  if (isNative) {
    return <a className={classes} href={href} target={isExternal ? "_blank" : target} rel={isExternal ? "noreferrer" : rel} {...props}>{children}{isExternal ? <><span className={styles.externalIcon} aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></> : null}</a>;
  }

  return <Link className={classes} href={href} target={target} rel={rel} {...props}>{children}</Link>;
}
