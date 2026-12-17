"use server";

import { site } from "@/content/site";
import { isTopic, topics } from "@/content/topics";

export type EnquiryState = {
  status: "idle" | "ok" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "phone" | "organisation" | "topic" | "message", string>>;
  values?: Record<string, string>;
};

const MIN_SECONDS_ON_PAGE = 3;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_PER_WINDOW;
}

function text(fd: FormData, key: string) {
  const value = fd.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  const values = {
    name: text(fd, "name"),
    email: text(fd, "email"),
    phone: text(fd, "phone"),
    organisation: text(fd, "organisation"),
    topic: text(fd, "topic"),
    message: text(fd, "message"),
  };

  // A filled honeypot is treated as success so automated posts learn nothing.
  if (text(fd, "company_url")) return { status: "ok" };

  const errors: EnquiryState["errors"] = {};
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a work email address so we can reply.";
  }
  if (values.phone && values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Check the phone number, or leave it blank.";
  }
  if (values.organisation.length < 2) errors.organisation = "Enter your organisation.";
  if (!isTopic(values.topic)) errors.topic = "Choose what this enquiry is about.";
  if (values.message.length > 4000) errors.message = "Keep the message under 4,000 characters.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  // Valid posts that arrive immediately are almost certainly automated.
  const started = Number(text(fd, "startedAt"));
  if (started && Date.now() - started < MIN_SECONDS_ON_PAGE * 1000) return { status: "ok" };

  if (rateLimited(values.email)) {
    return {
      status: "error",
      message: `We have had several messages from this address in a short time. Please email ${site.email} instead.`,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM ?? "Digital Steps <onboarding@resend.dev>";
  if (!apiKey || !to) {
    return {
      status: "error",
      message: `The enquiry form is not connected yet. Please email ${site.email} and we will reply within ${site.responseTime}.`,
      values,
    };
  }

  const topicLabel = topics.find((topic) => topic.value === values.topic)?.label ?? values.topic;
  const body = [
    `Name: ${values.name}`,
    `Organisation: ${values.organisation}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "not given"}`,
    `Enquiry: ${topicLabel}`,
    "",
    values.message || "(no message)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Partner enquiry: ${topicLabel} — ${values.organisation}`,
        text: body,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch (err) {
    console.error("Enquiry send failed", err);
    return {
      status: "error",
      message: `The message did not send. Please try again, or email ${site.email} directly.`,
      values,
    };
  }

  return { status: "ok" };
}
