"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

type SubmitState = "idle" | "submitting" | "success" | "error";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot.trim() !== "") return;

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(SITE_CONFIG.contact.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: trimmed,
          source: "Precious Sprouts Website Footer Newsletter",
          _subject: "New Newsletter Subscriber — Precious Sprouts Schools",
        }),
      });

      if (!response.ok) {
        throw new Error("Subscription request failed");
      }

      setStatus("success");
      setEmail("");
      setFeedback(
        "JazakAllahu Khayran! You are now subscribed to campus updates."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to subscribe right now. Please try again or reach us on WhatsApp."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address for school updates
        </label>
        <input
          id="footer-newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Enter parent or guardian email"
          aria-invalid={status === "error" ? true : undefined}
          className="w-full flex-1 rounded-full border border-sky/25 bg-white/8 px-4 py-3 text-sm text-white placeholder:text-slate-300/70 transition-colors focus:border-gold focus:bg-white/12 focus:outline-none sm:px-5"
        />

        {/* Spam honeypot */}
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-press inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-primary-deep shadow-lg shadow-black/20 transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Subscribing...</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" className="mt-2.5 min-h-[1.25rem] text-xs">
        {status === "success" ? (
          <p className="inline-flex items-center gap-1.5 text-sky">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
            <span>{feedback}</span>
          </p>
        ) : status === "error" ? (
          <p className="text-gold-light">{feedback}</p>
        ) : (
          <p className="text-slate-300/75">
            Term dates, admission windows, and school highlights — never spam.
          </p>
        )}
      </div>
    </form>
  );
}
