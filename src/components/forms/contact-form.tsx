"use client";

import { cloneElement, useActionState, useEffect, useRef } from "react";
import type { ReactElement } from "react";

import { sendContactMessage } from "@/app/actions/contact";
import type { ContactFormState } from "@/components/forms/contact-form-state";
import { SubmitButton } from "@/components/forms/submit-button";

import styles from "./contact-form.module.css";

const INITIAL_STATE: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, action] = useActionState(sendContactMessage, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  return (
    <form ref={formRef} className={styles.form} action={action} noValidate>
      <div className={styles.honeypot} aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <FormField id="name" label="Name" error={state.errors?.name}><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} /></FormField>
      <FormField id="email" label="Email" error={state.errors?.email}><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} /></FormField>
      <FormField id="message" label="Message" error={state.errors?.message}><textarea id="message" name="message" required minLength={20} maxLength={3000} /></FormField>
      <SubmitButton />
      {state.message ? <div className={state.status === "error" ? styles.formError : styles.status} role={state.status === "error" ? "alert" : "status"} aria-live="polite">{state.message}</div> : null}
    </form>
  );
}

function FormField({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactElement<{ "aria-describedby"?: string; "aria-invalid"?: boolean }> }) {
  const errorId = `${id}-error`;
  const field = error ? cloneElement(children, { "aria-describedby": errorId, "aria-invalid": true }) : children;
  return <div className={styles.field}><label htmlFor={id}>{label}</label>{field}{error ? <p id={errorId} role="alert">{error}</p> : null}</div>;
}
