"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

const CONTACT_SUBJECTS = [
  "Admissions Enquiry",
  "Book a School Visit",
  "Fee Structure",
  "Boarding Information",
  "General Enquiry",
  "Parent Feedback",
] as const;

function mapTopicParam(raw: string | null): string {
  if (!raw) return "Admissions Enquiry";
  switch (raw.toLowerCase().trim()) {
    case "tour":
    case "visit":
      return "Book a School Visit";
    case "fees":
    case "tuition":
      return "Fee Structure";
    case "boarding":
      return "Boarding Information";
    case "admissions":
      return "Admissions Enquiry";
    case "feedback":
      return "Parent Feedback";
    default:
      return "General Enquiry";
  }
}

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  gotcha: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: "",
  phone: "",
  email: "",
  subject: "Admissions Enquiry",
  message: "",
  gotcha: "",
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = mapTopicParam(searchParams.get("topic"));

  return <ContactFormInner key={initialSubject} initialSubject={initialSubject} />;
}

function ContactFormInner({ initialSubject }: { initialSubject: string }) {
  const [form, setForm] = useState<ContactFormState>(() => ({
    ...INITIAL_CONTACT,
    subject: initialSubject,
  }));
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  function buildWhatsAppSummary(): string {
    return [
      "Assalamu Alaikum Precious Sprouts Schools,",
      `Topic: ${form.subject}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join("\n");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (form.gotcha) return;

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage("Please fill out all required fields marked with an asterisk (*).");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(SITE_CONFIG.contact.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: `[Website Contact · ${form.subject}] from ${form.name.trim()}`,
          formType: "Website Contact",
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          subject: form.subject,
          message: form.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          "We could not confirm email delivery right now. Please try again or send your message straight to our WhatsApp desk."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "A connection issue prevented email delivery. Tap below to send your message directly via WhatsApp."
      );
    }
  }

  function handleReset() {
    setForm(INITIAL_CONTACT);
    setStatus("idle");
    setErrorMessage("");
  }

  if (status === "success") {
    return (
      <div className="rounded-[1.75rem] border border-sky-deep/30 bg-surface-lowest p-5 shadow-xl shadow-primary/5 sm:rounded-[2rem] sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed text-sky-deep">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-deep">
              Message Sent
            </span>
            <h3 className="font-headline text-2xl font-bold text-primary">
              Thank you, {form.name}!
            </h3>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
          Your message regarding <strong className="text-primary">{form.subject}</strong> has been
          received. {SITE_CONFIG.contact.responseSla}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={buildWhatsAppUrl(buildWhatsAppSummary())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-container"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface px-5 py-3 text-sm font-semibold text-primary hover:bg-surface-low"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Send Another Message</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[1.75rem] border border-outline-variant bg-surface-lowest p-5 shadow-xl shadow-primary/5 sm:rounded-[2rem] sm:p-9">
      <span className="inline-block rounded-full bg-primary-fixed px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
        Send a Message
      </span>
      <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
        Book a Visit or Ask a Question
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
        {SITE_CONFIG.contact.responseSla} For urgent matters, please call or chat on WhatsApp.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-gotcha">Leave empty</label>
          <input
            id="contact-gotcha"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.gotcha}
            onChange={(e) => setForm({ ...form, gotcha: e.target.value })}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              Your Full Name <span className="text-gold-text">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Ahmad Musa"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="form-input-base"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              Phone / WhatsApp Number <span className="text-gold-text">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="e.g. 080XXXXXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="form-input-base"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              Email Address <span className="text-gold-text">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="form-input-base"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              Topic
            </label>
            <select
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="form-input-base"
            >
              {CONTACT_SUBJECTS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
          >
            Your Message <span className="text-gold-text">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Let us know how we can assist your family or when you would like to visit our Ikotun campus..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="form-input-base min-h-[125px] resize-y"
          />
        </div>

        {errorMessage ? (
          <div
            role="alert"
            className="rounded-2xl border border-gold/50 bg-[#FDF6E3] p-4 text-sm text-primary-deep"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
              <div className="space-y-2.5">
                <p className="font-medium">{errorMessage}</p>
                {status === "error" ? (
                  <a
                    href={buildWhatsAppUrl(buildWhatsAppSummary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-container"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    <span>Send Message via WhatsApp</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:py-4"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
