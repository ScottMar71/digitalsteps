"use client";

import { useActionState, useEffect, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/(site)/contact/actions";
import { site } from "@/content/site";
import { topics } from "@/content/topics";

const initial: EnquiryState = { status: "idle" };

export function EnquiryForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const [startedAt, setStartedAt] = useState("");
  const values = state.values ?? {};
  const errors = state.errors ?? {};

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  if (state.status === "ok") {
    return (
      <div className="notice notice-ok" role="status">
        <h2>Thank you. Your enquiry is with us.</h2>
        <p>
          We reply within {site.responseTime}. If you asked for the Partner Rate Card, we will send it to the email
          address you gave us. If it is urgent, email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="form reveal-self" data-reveal="" noValidate>
      {state.message ? (
        <div className="notice" role="alert">
          <p>{state.message}</p>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          name="name"
          className="input"
          autoComplete="name"
          required
          defaultValue={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <span id="name-error" className="field-error">
            {errors.name}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="organisation">Organisation</label>
        <input
          id="organisation"
          name="organisation"
          className="input"
          autoComplete="organization"
          required
          defaultValue={values.organisation}
          aria-invalid={errors.organisation ? true : undefined}
          aria-describedby={errors.organisation ? "organisation-error" : undefined}
        />
        {errors.organisation ? (
          <span id="organisation-error" className="field-error">
            {errors.organisation}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="email">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          autoComplete="email"
          inputMode="email"
          required
          defaultValue={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <span id="email-error" className="field-error">
            {errors.email}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="phone">Phone number (optional)</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="input"
          autoComplete="tel"
          inputMode="tel"
          defaultValue={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone ? (
          <span id="phone-error" className="field-error">
            {errors.phone}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="topic">What is this about?</label>
        <select
          id="topic"
          name="topic"
          className="input"
          defaultValue={values.topic ?? defaultTopic}
          required
          aria-invalid={errors.topic ? true : undefined}
          aria-describedby={errors.topic ? "topic-error" : "topic-hint"}
        >
          <option value="">Please choose</option>
          {topics.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
        {errors.topic ? (
          <span id="topic-error" className="field-error">
            {errors.topic}
          </span>
        ) : (
          <span id="topic-hint" className="hint">
            Partner rates are sent by email. They are not published on this website.
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="message">How can we help? (optional)</label>
        <textarea
          id="message"
          name="message"
          className="input"
          defaultValue={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
        />
        {errors.message ? (
          <span id="message-error" className="field-error">
            {errors.message}
          </span>
        ) : (
          <span id="message-hint" className="hint">
            For example: a CCaaS partner with an April go-live, white-labelled, with separate sessions for agents and
            administrators.
          </span>
        )}
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="company_url">Leave this empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <p className="hint">
        We use what you send only to reply to you. See our <a href="/privacy">privacy notice</a>.
      </p>

      <div className="actions" style={{ marginTop: 0 }}>
        <button type="submit" className="button" disabled={pending}>
          {pending ? "Sending…" : "Start a conversation"}
        </button>
      </div>
    </form>
  );
}
