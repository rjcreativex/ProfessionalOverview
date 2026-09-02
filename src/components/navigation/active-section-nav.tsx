"use client";

import { useEffect, useState } from "react";

import type { NavigationItem } from "@/types/portfolio";
import { navigationPath } from "@/lib/navigation";

import styles from "./navigation.module.css";

export function ActiveSectionNavigation({ items }: { items: readonly NavigationItem[] }) {
  const [activeHref, setActiveHref] = useState<string>();

  useEffect(() => {
    const sections = items
      .filter((item) => item.href.startsWith("#"))
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -60%", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <ul className={styles.desktopList}>
      {items.map((item) => (
        <li key={item.href}>
          <a className={styles.navLink} href={navigationPath(item.href)} aria-current={activeHref === item.href ? "location" : undefined}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
