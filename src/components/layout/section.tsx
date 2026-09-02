import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { Container } from "./container";
import styles from "./section.module.css";

type NativeSectionProps = Omit<ComponentPropsWithoutRef<"section">, "children" | "className" | "id" | "aria-labelledby">;

export type SectionProps = NativeSectionProps & {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
};

export type SectionShellProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
  containerClassName?: string;
};

export function Section({ id, eyebrow, title, description, children, className, containerClassName, ...props }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <SectionShell id={id} className={["reveal-group", className].filter(Boolean).join(" ")} containerClassName={containerClassName} aria-labelledby={headingId} {...props}>
      <SectionHeader id={headingId} eyebrow={eyebrow} title={title} description={description} />
      {children}
    </SectionShell>
  );
}

export function SectionShell({ children, className, containerClassName, ...props }: SectionShellProps) {
  const classes = className ? `${styles.section} ${className}` : styles.section;

  return (
    <section className={classes} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
