import type { ButtonHTMLAttributes, ReactNode } from "react";

import type { ButtonSize, ButtonVariant } from "./button";
import styles from "./button.module.css";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> & {
  "aria-label": string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function IconButton({ children, className, variant = "secondary", size = "md", type = "button", ...props }: IconButtonProps) {
  const classes = [styles.button, styles.iconButton, styles[variant], styles[size], className].filter(Boolean).join(" ");
  return <button className={classes} type={type} {...props}>{children}</button>;
}
