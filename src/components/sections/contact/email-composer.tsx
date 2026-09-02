"use client";

import { useActionState, useEffect, useRef } from "react";

import { sendContactMessage } from "@/app/actions/contact";
import type { ContactFormState } from "@/components/forms/contact-form-state";
import { Button } from "@/components/ui/button";

import styles from "../contact-section.module.css";

export function EmailComposer({ email }: { email: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const initialState: ContactFormState = { status: "idle" };
  const [state, action, isPending] = useActionState(sendContactMessage, initialState);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  function openComposer() {
    dialogRef.current?.showModal();
  }

  function closeComposer() {
    dialogRef.current?.close();
  }

  return (
    <>
      <Button size="lg" onClick={openComposer}>Send an Email</Button>
      <dialog
        ref={dialogRef}
        className={styles.emailDialog}
        aria-labelledby="email-composer-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeComposer();
        }}
      >
        <div className={styles.emailShell}>
          <span className={styles.emailGlow} aria-hidden="true" />
          <header className={styles.emailHeader}>
            <span className={styles.emailIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M3.75 6.75h16.5v10.5H3.75zM4.5 7.5l7.5 5.25 7.5-5.25" /></svg>
            </span>
            <div>
              <p className={styles.emailEyebrow}>New message</p>
              <h2 id="email-composer-title">Start a conversation</h2>
            </div>
            <button className={styles.emailClose} type="button" onClick={closeComposer} aria-label="Close email composer">×</button>
          </header>

          <form ref={formRef} className={styles.emailForm} action={action} noValidate>
            <input className={styles.emailHoneypot} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className={styles.emailField}>
              <span>To</span>
              <input value={email} readOnly aria-label="Recipient email" />
            </label>
            <label className={styles.emailField}>
              <span>Your name</span>
              <input name="name" autoComplete="name" placeholder="How should I address you?" required minLength={2} maxLength={100} aria-invalid={Boolean(state.errors?.name)} />
              {state.errors?.name ? <small className={styles.emailFieldError}>{state.errors.name}</small> : null}
            </label>
            <label className={styles.emailField}>
              <span>Your email</span>
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} aria-invalid={Boolean(state.errors?.email)} />
              {state.errors?.email ? <small className={styles.emailFieldError}>{state.errors.email}</small> : null}
            </label>
            <label className={styles.emailField}>
              <span>Subject</span>
              <input name="subject" placeholder="What would you like to discuss?" required minLength={3} maxLength={150} autoFocus aria-invalid={Boolean(state.errors?.subject)} />
              {state.errors?.subject ? <small className={styles.emailFieldError}>{state.errors.subject}</small> : null}
            </label>
            <label className={`${styles.emailField} ${styles.emailMessage}`}>
              <span>Message</span>
              <textarea name="message" placeholder="Share a few details about your project, role, or idea…" rows={6} required minLength={20} maxLength={3000} aria-invalid={Boolean(state.errors?.message)} />
              {state.errors?.message ? <small className={styles.emailFieldError}>{state.errors.message}</small> : null}
            </label>
            {state.message ? <div className={state.status === "error" ? styles.emailStatusError : styles.emailStatusSuccess} role={state.status === "error" ? "alert" : "status"} aria-live="polite">{state.message}</div> : null}
            <footer className={styles.emailFooter}>
              <p>Your details are only used to reply to this message.</p>
              <div>
                <Button variant="secondary" onClick={closeComposer}>Cancel</Button>
                <Button type="submit" disabled={isPending} aria-disabled={isPending}>{isPending ? "Sending…" : "Send message"} <span aria-hidden="true">↗</span></Button>
              </div>
            </footer>
          </form>
        </div>
      </dialog>
    </>
  );
}
