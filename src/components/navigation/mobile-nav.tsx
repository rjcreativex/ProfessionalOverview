"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import type { NavigationItem } from "@/types/portfolio";
import { navigationPath } from "@/lib/navigation";

import styles from "./navigation.module.css";

export function MobileNav({ items, resumeHref }: { items: readonly NavigationItem[]; resumeHref?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className={styles.mobileNav}>
      <button
        ref={triggerRef}
        className={styles.menuButton}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span aria-hidden="true" className={styles.menuIcon} data-open={isOpen}>
          <span />
          <span />
        </span>
      </button>

      {isOpen ? (
        <div id="mobile-navigation" className={styles.mobilePanel}>
          <ul className={styles.mobileList}>
            {items.map((item, index) => (
              <li key={item.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  className={styles.mobileLink}
                  href={navigationPath(item.href)}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
            {resumeHref ? (
              <li>
                <Link className={`${styles.mobileLink} ${styles.resumeLink}`} href={resumeHref} onClick={closeMenu}>Résumé</Link>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
