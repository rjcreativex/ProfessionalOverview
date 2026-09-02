"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { LinkButton } from "@/components/ui/link-button";

import styles from "./error.module.css";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <section className={styles.error} aria-labelledby="error-heading"><p className={styles.label}>Something went wrong</p><h1 id="error-heading">This page could not be displayed.</h1><p>Try the request again, or return to the homepage.</p><div className={styles.actions}><Button onClick={reset}>Try again</Button><LinkButton href="/" variant="secondary">Return home</LinkButton></div></section>;
}
