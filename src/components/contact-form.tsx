"use client";

import { useState, type FormEvent } from "react";

type ContactField = "name" | "email" | "subject" | "message";
type ContactFieldErrors = Partial<Record<ContactField, string>>;

const fields: Array<{ name: ContactField; label: string; maxLength: number; type?: "email" }> = [
  { name: "name", label: "Your name", maxLength: 100 },
  { name: "email", label: "Email address", maxLength: 254, type: "email" },
  { name: "subject", label: "Subject", maxLength: 120 },
  { name: "message", label: "Message", maxLength: 5000 },
];

const WHATSAPP_URL = "https://wa.me/2347031685508";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const subject = String(values.get("subject") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const nextErrors: ContactFieldErrors = {};

    if (!name || name.length > 100) nextErrors.name = "Enter your name (maximum 100 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) nextErrors.email = "Enter a valid email address.";
    if (!subject || subject.length > 120) nextErrors.subject = "Enter a subject (maximum 120 characters).";
    if (message.length < 10 || message.length > 5000) nextErrors.message = "Your message must be between 10 and 5,000 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("Please correct the highlighted fields.");
      return;
    }

    const whatsappMessage = [
      "Hello Pupafixa Technologies,",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n");
    const destination = `${WHATSAPP_URL}?text=${encodeURIComponent(whatsappMessage)}`;
    const opened = window.open(destination, "_blank");

    if (!opened) {
      setStatus("Your message is ready. Open WhatsApp using the direct contact link above, then paste your message.");
      return;
    }

    opened.opener = null;\n    form.reset();
    setStatus("WhatsApp opened with your message prepared. Review it and press Send in WhatsApp to complete delivery.");
  }

  const description = (name: ContactField) => errors[name] ? `${name}-help ${name}-error` : `${name}-help`;

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <label key={field.name} htmlFor={`contact-${field.name}`}>
          {field.label}
          {field.name === "message" ? (
            <textarea
              aria-describedby={description(field.name)}
              aria-invalid={Boolean(errors[field.name])}
              id={`contact-${field.name}`}
              maxLength={field.maxLength}
              minLength={10}
              name={field.name}
              required
            />
          ) : (
            <input
              aria-describedby={description(field.name)}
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

      <p className="form-note">Your message is prepared locally and passed to WhatsApp. Nothing is submitted to or stored by this website. WhatsApp opens so you can review and send the message yourself.</p>
      <button className="button button--dark" type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
      {status ? <p className="form-status" role="status">{status}</p> : null}
    </form>
  );
}
