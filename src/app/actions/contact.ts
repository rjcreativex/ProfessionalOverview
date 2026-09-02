"use server";

import type { ContactFormState } from "@/components/forms/contact-form-state";
import { headers } from "next/headers";
import { isEmailAddress, isHttpsUrl } from "@/lib/validation";
import { profile } from "@/content/profile";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const contactAttempts = new Map<string, number[]>();

async function isRateLimited(): Promise<boolean> {
  const requestHeaders = await headers();
  const clientId = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  const now = Date.now();
  const recent = (contactAttempts.get(clientId) ?? []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) return true;
  contactAttempts.set(clientId, [...recent, now]);
  return false;
}

export async function sendContactMessage(_previous: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "Portfolio contact").trim();
  const message = String(formData.get("message") ?? "").trim();
  const website = String(formData.get("website") ?? "").trim();

  if (website) return { status: "success", message: "Thank you. Your message was received." };

  const errors: ContactFormState["errors"] = {};
  if (name.length < 2 || name.length > 100) errors.name = "Enter a name between 2 and 100 characters.";
  if (!isEmailAddress(email) || email.length > 254) errors.email = "Enter a valid email address.";
  if (subject.length < 3 || subject.length > 150) errors.subject = "Enter a subject between 3 and 150 characters.";
  if (message.length < 20 || message.length > 3000) errors.message = "Enter a message between 20 and 3,000 characters.";
  if (Object.keys(errors).length > 0) return { status: "error", message: "Review the highlighted fields.", errors };

  if (await isRateLimited()) return { status: "error", message: "Too many messages were submitted. Please wait before trying again." };

  const recipient = process.env.CONTACT_EMAIL || profile.email;
  if (!recipient || !isEmailAddress(recipient)) return { status: "error", message: "The receiving email address is not configured." };

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if ((!endpoint || !isHttpsUrl(endpoint)) && (!resendApiKey || !fromEmail || !isEmailAddress(fromEmail))) {
    return { status: "error", message: "Email delivery needs a Resend API key and verified sender address." };
  }

  try {
    const usingCustomEndpoint = Boolean(endpoint && isHttpsUrl(endpoint));
    const response = await fetch(usingCustomEndpoint ? endpoint! : "https://api.resend.com/emails", {
      method: "POST",
      headers: usingCustomEndpoint
        ? {
            "Content-Type": "application/json",
            ...(process.env.EMAIL_PROVIDER_API_KEY ? { Authorization: `Bearer ${process.env.EMAIL_PROVIDER_API_KEY}` } : {}),
          }
        : { "Content-Type": "application/json", Authorization: `Bearer ${resendApiKey}` },
      body: JSON.stringify(
        usingCustomEndpoint
          ? { name, email, subject, message, recipient, replyTo: email }
          : {
              from: `${profile.name} Portfolio <${fromEmail}>`,
              to: [recipient],
              reply_to: email,
              subject: `[Portfolio] ${subject}`,
              text: `New portfolio message\n\nFrom: ${name}\nEmail: ${email}\n\n${message}`,
              html: renderContactEmail({ name, email, subject, message }),
            },
      ),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Contact provider rejected the message", response.status, await response.text());
      throw new Error(`Contact provider returned ${response.status}`);
    }
    return { status: "success", message: "Thank you. Your message was sent successfully." };
  } catch (error) {
    console.error("Contact message delivery failed", error);
    return { status: "error", message: "The message could not be sent. Please try again or use a listed contact method." };
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

function renderContactEmail({ name, email, subject, message }: { name: string; email: string; subject: string; message: string }): string {
  return `<!doctype html><html><body style="margin:0;background:#f5f3ff;font-family:Arial,sans-serif;color:#18181b"><div style="max-width:620px;margin:32px auto;padding:32px;border:1px solid #ddd6fe;border-radius:18px;background:#fff;box-shadow:0 20px 50px rgba(76,29,149,.12)"><p style="margin:0 0 8px;color:#7c3aed;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Portfolio message</p><h1 style="margin:0 0 24px;font-size:24px">${escapeHtml(subject)}</h1><p style="margin:0 0 6px"><strong>From:</strong> ${escapeHtml(name)}</p><p style="margin:0 0 24px"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p><div style="padding:20px;border-radius:12px;background:#fafafa;line-height:1.7;white-space:pre-wrap">${escapeHtml(message)}</div></div></body></html>`;
}
