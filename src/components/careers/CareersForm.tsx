"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowDownRight,
  Briefcase,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import type { CareerOpening } from "@/data/faculty";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

interface CareersFormProps {
  openings: CareerOpening[];
}

interface ApplicationState {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  qualification: string;
  experienceYears: string;
  coverNote: string;
  gotcha: string;
}

const EXPERIENCE_OPTIONS = [
  "0 – 1 year (Fresh Graduate / NCE)",
  "2 – 4 years",
  "5 – 9 years",
  "10+ years",
] as const;

export default function CareersForm({ openings }: CareersFormProps) {
  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<string>(openings[0]?.id ?? "");
  const [form, setForm] = useState<ApplicationState>({
    fullName: "",
    email: "",
    phone: "",
    position: openings[0]?.title ?? "General Teaching / Staff Application",
    qualification: "",
    experienceYears: "2 – 4 years",
    coverNote: "",
    gotcha: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  function handleSelectRole(opening: CareerOpening) {
    setSelectedRoleId(opening.id);
    setForm((prev) => ({ ...prev, position: opening.title }));
    if (status === "success") {
      setStatus("idle");
    }
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function buildMailtoHref(): string {
    const subject = encodeURIComponent(
      `Job Application: ${form.position} — ${form.fullName.trim() || "Applicant"}`
    );
    const body = encodeURIComponent(
      [
        "Assalamu Alaikum Precious Sprouts Schools Recruitment Team,",
        "",
        `I am applying for the role of: ${form.position}`,
        `Full Name: ${form.fullName.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Email: ${form.email.trim()}`,
        `Highest Qualification: ${form.qualification.trim()}`,
        `Teaching Experience: ${form.experienceYears}`,
        "",
        "Cover Note:",
        form.coverNote.trim(),
        "",
        "(Please attach your CV/Resume to this email.)",
      ].join("\n")
    );
    return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  }

  function buildWhatsAppSummary(): string {
    return [
      "Assalamu Alaikum Precious Sprouts Schools,",
      `Career Application — ${form.position}`,
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Qualification: ${form.qualification.trim()}`,
      `Experience: ${form.experienceYears}`,
      form.coverNote.trim() ? `Note: ${form.coverNote.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (form.gotcha) return;

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.qualification.trim() ||
      !form.coverNote.trim()
    ) {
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
          _subject: `[Career Application · ${form.position}] ${form.fullName.trim()}`,
          formType: "Career Application",
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          position: form.position,
          qualification: form.qualification.trim(),
          experienceYears: form.experienceYears,
          coverNote: form.coverNote.trim(),
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          "We could not confirm online submission right now. Please email your CV directly or send your details via WhatsApp below."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error prevented online submission. Use the email or WhatsApp buttons below to send your application immediately."
      );
    }
  }

  function handleReset() {
    setForm({
      fullName: "",
      email: "",
      phone: "",
      position: openings[0]?.title ?? "General Teaching / Staff Application",
      qualification: "",
      experienceYears: "2 – 4 years",
      coverNote: "",
      gotcha: "",
    });
    setSelectedRoleId(openings[0]?.id ?? "");
    setStatus("idle");
    setErrorMessage("");
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Interactive Open Positions Grid */}
      <div>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
            Open Opportunities
          </span>
          <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
            Current Teaching &amp; Pastoral Roles
          </h2>
          <p className="mt-3 text-sm text-on-surface-variant sm:text-base">
            Select any open role below to highlight it and pre-fill the educator application form.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {openings.map((opening) => {
            const isSelected = selectedRoleId === opening.id;
            return (
              <button
                key={opening.id}
                type="button"
                onClick={() => handleSelectRole(opening)}
                aria-pressed={isSelected}
                className={`group flex h-full flex-col rounded-3xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                  isSelected
                    ? "border-primary bg-primary-deep text-white shadow-xl shadow-primary/20 ring-2 ring-gold"
                    : "border-outline-variant bg-surface-lowest text-on-surface hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg hover:shadow-primary/5"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      isSelected
                        ? "bg-gold text-primary-deep"
                        : "bg-primary-fixed text-primary"
                    }`}
                  >
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    <span>{opening.employmentType}</span>
                  </span>
                  {isSelected ? (
                    <span className="text-xs font-bold text-gold-light">Selected</span>
                  ) : (
                    <ArrowDownRight
                      className="h-4 w-4 text-primary/60 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3
                  className={`mt-4 font-headline text-lg font-bold sm:text-xl ${
                    isSelected ? "text-white" : "text-primary"
                  }`}
                >
                  {opening.title}
                </h3>

                <p
                  className={`mt-1 text-xs font-semibold uppercase tracking-wide ${
                    isSelected ? "text-gold-light" : "text-gold-text"
                  }`}
                >
                  {opening.department}
                </p>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isSelected ? "text-sky-100/90" : "text-on-surface-variant"
                  }`}
                >
                  {opening.summary}
                </p>

                <ul
                  className={`mt-4 flex-1 space-y-1.5 text-xs ${
                    isSelected ? "text-sky-100/85" : "text-on-surface-variant"
                  }`}
                >
                  {opening.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isSelected ? "bg-gold-light" : "bg-sky-deep"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-5 flex w-full items-center justify-between border-t pt-4 text-xs font-bold ${
                    isSelected
                      ? "border-white/15 text-gold-light"
                      : "border-outline-variant text-primary"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {opening.location}
                  </span>
                  <span>{isSelected ? "Ready Below ↓" : "Apply for Role →"}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Application Form */}
      <div
        id="career-application"
        ref={formSectionRef}
        className="mx-auto max-w-3xl scroll-mt-28"
      >
        {status === "success" ? (
          <div className="rounded-[1.75rem] border border-sky-deep/30 bg-surface-lowest p-5 shadow-xl shadow-primary/5 sm:rounded-[2rem] sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed text-sky-deep">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-deep">
                  Application Submitted
                </span>
                <h3 className="font-headline text-2xl font-bold text-primary">
                  JazakAllahu Khayran, {form.fullName}!
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
              Your expression of interest for{" "}
              <strong className="text-primary">{form.position}</strong> has been received. To
              attach your full CV / credentials, tap the email button below or follow up via
              WhatsApp.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={buildMailtoHref()}
                className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-container"
              >
                <Mail className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>Email CV Attachment</span>
              </a>
              <a
                href={buildWhatsAppUrl(buildWhatsAppSummary())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-sky-deep px-5 py-3 text-sm font-bold text-white hover:bg-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Follow Up on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface px-5 py-3 text-sm font-semibold text-primary hover:bg-surface-low"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Apply for Another Role</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-[1.75rem] border border-outline-variant bg-surface-lowest p-5 shadow-xl shadow-primary/5 sm:rounded-[2rem] sm:p-9">
            <span className="inline-block rounded-full bg-[#FDF6E3] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-text">
              Educator Application Form
            </span>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
              Apply to Join Precious Sprouts Schools
            </h2>
            <p className="mt-1.5 text-sm text-on-surface-variant">
              Submit your details below, and follow up with your PDF CV to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="break-all font-bold text-primary underline decoration-gold underline-offset-2"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="career-gotcha">Leave empty</label>
                <input
                  id="career-gotcha"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.gotcha}
                  onChange={(e) => setForm({ ...form, gotcha: e.target.value })}
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="career-position"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                >
                  Role Applying For <span className="text-gold-text">*</span>
                </label>
                <select
                  id="career-position"
                  name="position"
                  required
                  value={form.position}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    const found = openings.find((o) => o.title === nextTitle);
                    setSelectedRoleId(found?.id ?? "");
                    setForm({ ...form, position: nextTitle });
                  }}
                  className="form-input-base"
                >
                  {openings.map((opening) => (
                    <option key={opening.id} value={opening.title}>
                      {opening.title} ({opening.department})
                    </option>
                  ))}
                  <option value="General Teaching / Staff Application">
                    General Teaching / Staff Application
                  </option>
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="career-fullName"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                  >
                    Full Name <span className="text-gold-text">*</span>
                  </label>
                  <input
                    id="career-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Ibrahim Adewale"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="form-input-base"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="career-phone"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                  >
                    Phone / WhatsApp <span className="text-gold-text">*</span>
                  </label>
                  <input
                    id="career-phone"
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
                    htmlFor="career-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                  >
                    Email Address <span className="text-gold-text">*</span>
                  </label>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="educator@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="form-input-base"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="career-experience"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                  >
                    Years of Experience
                  </label>
                  <select
                    id="career-experience"
                    name="experienceYears"
                    value={form.experienceYears}
                    onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                    className="form-input-base"
                  >
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="career-qualification"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                >
                  Highest Qualification &amp; Subjects <span className="text-gold-text">*</span>
                </label>
                <input
                  id="career-qualification"
                  name="qualification"
                  type="text"
                  required
                  placeholder="e.g. B.Sc. (Ed) Mathematics, TRCN certified"
                  value={form.qualification}
                  onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                  className="form-input-base"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="career-coverNote"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
                >
                  Short Teaching Philosophy &amp; Experience Summary{" "}
                  <span className="text-gold-text">*</span>
                </label>
                <textarea
                  id="career-coverNote"
                  name="coverNote"
                  rows={4}
                  required
                  placeholder="Share why you'd love to teach at Precious Sprouts Schools and highlight your teaching impact..."
                  value={form.coverNote}
                  onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                  className="form-input-base min-h-[120px] resize-y"
                />
              </div>

              {errorMessage ? (
                <div
                  role="alert"
                  className="rounded-2xl border border-gold/50 bg-[#FDF6E3] p-4 text-sm text-primary-deep"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-text"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <p className="font-medium">{errorMessage}</p>
                      {status === "error" ? (
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white"
                          >
                            <Mail className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                            <span>Send via Email</span>
                          </a>
                          <a
                            href={buildWhatsAppUrl(buildWhatsAppSummary())}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-sky-deep px-4 py-2 text-xs font-bold text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Send via WhatsApp</span>
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:py-4"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Application…</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Application</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(`CV Submission — ${form.position}`)}`}
                  className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface px-5 py-3.5 text-sm font-semibold text-primary hover:border-primary/40 sm:w-auto"
                >
                  <Mail className="h-4 w-4 text-gold-text" aria-hidden="true" />
                  <span>Or Email CV Directly</span>
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
