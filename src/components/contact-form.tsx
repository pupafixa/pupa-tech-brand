"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ContactField, ContactFieldErrors } from "@/lib/contact-validation";

type FormState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "notice"; message: string }
  | { kind: "error"; message: string };

type ContactResponse = {
  status?: string;
  message?: string;
  errors?: ContactFieldErrors;
};

const fields: Array<{ name: ContactField; label: string; maxLength: number; type?: "email" }> = [
  { name: "name", label: "Your name", maxLength: 100 },
  { name: "email", label: "Email address", maxLength: 254, type: "email" },
  { name: "subject", label: "Subject", maxLength: 120 },
  { name: "message", label: "Message", maxLength: 5000 },
];

export function ContactForm() {
  const startedAt = useRef(0);
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactFieldErrors>({});

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const payload = Object.fromEntries(values.entries());
    setErrors({});
    setState({ kind: "submitting" });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, elapsedMs: Date.now() - startedAt.current }),
        signal: controller.signal,
      });
      const result = (await response.json()) as ContactResponse;

      if (response.status === 400 && result.errors) {
        setErrors(result.errors);
        setState({ kind: "error", message: result.message ?? "Check the highlighted fields and try again." });
        return;
      }

      if (!response.ok) {
        setState({ kind: "error", message: result.message ?? "We could not validate your message. It was not sent or stored." });
        return;
      }

      setState({ kind: "notice", message: result.message ?? "Your message was not sent or stored." });
    } catch {
      setState({ kind: "error", message: "We could not validate your message. It was not sent or stored. Please try again later." });
    } finally {
      window.clearTimeout(timeout);
    }
  }

  const fieldDescription = (name: ContactField) => errors[name] ? `${name}-help ${name}-error` : `${name}-help`;

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      {fields.map((field) => (
        <label key={field.name} htmlFor={`contact-${field.name}`}>
          {field.label}
          {field.name === "message" ? (
            <textarea
              aria-describedby={fieldDescription(field.name)}
              aria-invalid={Boolean(errors[field.name])}
              autoComplete="off"
              id={`contact-${field.name}`}
              maxLength={field.maxLength}
              minLength={10}
              name={field.name}
              required
            />
          ) : (
            <input
              aria-describedby={fieldDescription(field.name)}
              aria-invalid={Boolean(errors[field.name])}
              autoComplete={field.name === "name" ? "name" : field.name === "email" ? "email" : "off"}
              id={`contact-${field.name}`}
              maxLength={field.maxLength}
              name={field.name}
              required
              type={field.type ?? "text"}
            />
          )}
          <span className="contact-form__help" id={`${field.name}-help`}>
            {field.name === "message" ? "Please do not include passwords, financial details or other sensitive information." : `Required. Maximum ${field.maxLength} characters.`}
          </span>
          {errors[field.name] ? <span className="contact-form__error" id={`${field.name}-error`}>{errors[field.name]}</span> : null}
        </label>
      ))}

      <div aria-hidden="true" className="contact-form__trap">
        <label htmlFor="contact-company-website">Leave this field empty</label>
        <input autoComplete="off" id="contact-company-website" name="companyWebsite" tabIndex={-1} type="text" />
      </div>

      <p className="form-note">Submitting sends these fields to this site for validation only. Contact delivery is not configured; messages are not delivered or stored. Hosting request logs may still be processed by the eventual provider.</p>
      <button className="button button--dark" disabled={state.kind === "submitting"} type="submit">
        {state.kind === "submitting" ? "Checking message…" : "Check message"}
      </button>
      {state.kind === "notice" ? <p className="form-status" role="status">{state.message}</p> : null}
      {state.kind === "error" ? <p className="form-status form-status--error" role="alert">{state.message}</p> : null}
    </form>
  );
}
