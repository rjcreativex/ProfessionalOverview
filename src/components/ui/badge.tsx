import type { HTMLAttributes, ReactNode } from "react";

import styles from "./badge.module.css";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: "accent" | "neutral" | "success";
};

export function Badge({ children, className, tone = "neutral", ...props }: BadgeProps) {
  const classes = [styles.badge, styles[tone], className].filter(Boolean).join(" ");

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
