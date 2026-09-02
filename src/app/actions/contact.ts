"use server";

import type { ContactFormState } from "@/components/forms/contact-form-state";
import { headers } from "next/headers";
import { isEmailAddress, isHttpsUrl } from "@/lib/validation";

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
  const message = String(formData.get("message") ?? "").trim();
  const website = String(formData.get("website") ?? "").trim();

  if (website) return { status: "success", message: "Thank you. Your message was received." };

  const errors: ContactFormState["errors"] = {};
  if (name.length < 2 || name.length > 100) errors.name = "Enter a name between 2 and 100 characters.";
  if (!isEmailAddress(email) || email.length > 254) errors.email = "Enter a valid email address.";
  if (message.length < 20 || message.length > 3000) errors.message = "Enter a message between 20 and 3,000 characters.";
  if (Object.keys(errors).length > 0) return { status: "error", message: "Review the highlighted fields.", errors };

  if (await isRateLimited()) return { status: "error", message: "Too many messages were submitted. Please wait before trying again." };

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  if (!endpoint || !isHttpsUrl(endpoint)) return { status: "error", message: "Message delivery is not configured. Please use a listed contact method." };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.EMAIL_PROVIDER_API_KEY ? { Authorization: `Bearer ${process.env.EMAIL_PROVIDER_API_KEY}` } : {}),
      },
      body: JSON.stringify({ name, email, message, recipient: process.env.CONTACT_EMAIL }),
      cache: "no-store",
    });

    if (!response.ok) throw new Error(`Contact provider returned ${response.status}`);
    return { status: "success", message: "Thank you. Your message was sent successfully." };
  } catch {
    return { status: "error", message: "The message could not be sent. Please try again or use a listed contact method." };
  }
}
