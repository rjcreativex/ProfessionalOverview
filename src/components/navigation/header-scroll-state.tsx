"use client";

import { useEffect } from "react";

export function HeaderScrollState() {
  useEffect(() => {
    const sentinel = document.getElementById("page-top-sentinel");
    const header = document.getElementById("site-header");
    if (!sentinel || !header) return;

    const observer = new IntersectionObserver(([entry]) => {
      header.dataset.scrolled = entry?.isIntersecting ? "false" : "true";
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return null;
}
