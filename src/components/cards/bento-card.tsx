import type { ComponentPropsWithoutRef, ReactNode } from "react";

import styles from "./bento-card.module.css";

export type BentoCardProps = {
  as?: "div" | "article";
  children: ReactNode;
  className?: string;
  variant?: "default" | "feature" | "metric" | "muted";
} & Omit<ComponentPropsWithoutRef<"div">, "children" | "className">;

export function BentoCard({
  as,
  children,
  className,
  variant = "default",
  ...props
}: BentoCardProps) {
  const Component = as ?? "div";
  const classes = [styles.card, styles[variant], className].filter(Boolean).join(" ");

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
