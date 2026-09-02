import type { HTMLAttributes, ReactNode } from "react";

import styles from "./tag.module.css";

type TagProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

export function Tag({ children, className, ...props }: TagProps) {
  const classes = className ? `${styles.tag} ${className}` : styles.tag;

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
