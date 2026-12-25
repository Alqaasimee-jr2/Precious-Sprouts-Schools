"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { ADMISSION_SESSION_OPTIONS } from "@/data/session";

const LEVEL_OPTIONS = [
  { value: "creche", label: "Crèche (Ages 1–2 · Day)", boardingEligible: false },
  { value: "nursery", label: "Nursery (Ages 3–4 · Day)", boardingEligible: false },
  { value: "primary", label: "Primary School (Ages 5–10 · Day)", boardingEligible: false },
  { value: "jss", label: "Junior Secondary — JSS (Ages 11–13 · Day)", boardingEligible: true },
  { value: "jss-boarding", label: "Junior Secondary — JSS Boarding (Ages 11–13)", boardingEligible: true },
  { value: "sss", label: "Senior Secondary — SSS (Ages 14–16 · Day)", boardingEligible: true },
  { value: "sss-boarding", label: "Senior Secondary — SSS Boarding (Ages 14–16)", boardingEligible: true },
] as const;

const REFERRAL_SOURCES = [
  "Instagram (@precious_sprouts_school)",
  "Facebook",
  "WhatsApp",
  "Google Search / Maps",
  "Friend or Current Parent",
  "LEAMSP / SchoolsCompass",
  "Passing by Ikotun Campus",
  "Other",
] as const;

type LevelValue = (typeof LEVEL_OPTIONS)[number]["value"];

function normalizeLevelParam(raw: string | null): LevelValue | "" {
  if (!raw) return "";
  const lower = raw.toLowerCase().trim();
  if (lower === "creche-nursery") return "nursery";
  const match = LEVEL_OPTIONS.find((opt) => opt.value === lower);
  return match ? match.value : "";
}

interface UtmAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
}

interface FormState {
  parentName: string;
  email: string;
  phone: string;
  childName: string;
  childAge: string;
  level: string;
  enrollmentMode: "Day" | "Boarding";
  session: string;
  referralSource: string;
  learningSupportNotes: string;
  message: string;
  gotcha: string;
}

const INITIAL_STATE: FormState = {
  parentName: "",
  email: "",
  phone: "",
  childName: "",
  childAge: "",
  level: "",
  enrollmentMode: "Day",
  session: ADMISSION_SESSION_OPTIONS[0] ?? "2026/2027 — Second Term (Jan 2027)",
  referralSource: "",
  learningSupportNotes: "",
  message: "",
  gotcha: "",
};

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PSS-${year}-${randomDigits}`;
}

export default function AdmissionsPortal() {
  const searchParams = useSearchParams();
  const initialLevel = normalizeLevelParam(searchParams.get("level"));
  const rawAge = searchParams.get("age")?.trim() ?? "";
  const initialAge = /^\d{1,2}$/.test(rawAge) ? rawAge : "";
  const utm: UtmAttribution = {
    utm_source: searchParams.get("utm_source")?.trim() ?? "",
    utm_medium: searchParams.get("utm_medium")?.trim() ?? "",
    utm_campaign: searchParams.get("utm_campaign")?.trim() ?? "",
  };
  const paramKey = `${initialLevel}|${initialAge}`;

  return (
    <AdmissionsPortalInner
      key={paramKey}
      initialLevel={initialLevel}
      initialAge={initialAge}
      utm={utm}
    />
  );
}

function AdmissionsPortalInner({
  initialLevel,
  initialAge,
  utm,
}: {
  initialLevel: LevelValue | "";
  initialAge: string;
  utm: UtmAttribution;
}) {
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_STATE,
    level: initialLevel,
    childAge: initialAge,
    enrollmentMode:
      initialLevel === "jss-boarding" || initialLevel === "sss-boarding"
        ? "Boarding"
        : "Day",
  }));
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [referenceCode, setReferenceCode] = useState<string>("");

  const selectedLevelOption = LEVEL_OPTIONS.find((o) => o.value === form.level);
  const canBoard = selectedLevelOption ? selectedLevelOption.boardingEligible : true;

  function handleLevelChange(nextLevel: string) {
    const opt = LEVEL_OPTIONS.find((o) => o.value === nextLevel);
    setForm((prev) => ({
      ...prev,
      level: nextLevel,
      enrollmentMode:
        nextLevel === "jss-boarding" || nextLevel === "sss-boarding"
          ? "Boarding"
          : opt && !opt.boardingEligible
            ? "Day"
            : prev.enrollmentMode,
    }));
  }

  function buildSummaryMessage(refCode?: string): string {
    const levelLabel = selectedLevelOption?.label || form.level || "Not selected";
    const lines = [
      "Assalamu Alaikum Precious Sprouts Schools Admissions,",
      refCode ? `Reference: ${refCode}` : "New Online Admission Enquiry:",
      `Parent / Guardian: ${form.parentName.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Student Name: ${form.childName.trim()}`,
      `Student Age: ${form.childAge.trim() || "Not specified"}`,
      `Applying For: ${levelLabel}`,
      `Programme Preference: ${form.enrollmentMode}`,
      `Preferred Session: ${form.session}`,
      form.referralSource ? `Heard About Us Via: ${form.referralSource}` : "",
      form.message.trim() ? `Notes: ${form.message.trim()}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (form.gotcha) {
      return;
    }

    if (
      !form.parentName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.childName.trim() ||
      !form.level
    ) {
      setErrorMessage("Please complete all required fields marked with an asterisk (*).");
      return;
    }

    const refCode = generateReferenceCode();
    setStatus("submitting");

    try {
      const response = await fetch(SITE_CONFIG.contact.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: `[Admissions Enquiry ${refCode}] ${form.childName.trim()} — ${selectedLevelOption?.label ?? form.level}`,
          reference: refCode,
          formType: "Admissions Enquiry",
          parentName: form.parentName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          childName: form.childName.trim(),
          childAge: form.childAge.trim() || "Not specified",
          level: selectedLevelOption?.label ?? form.level,
          enrolmentMode: form.enrollmentMode,
          session: form.session,
          referralSource: form.referralSource || "Not specified",
          learningSupportNotes: form.learningSupportNotes.trim() || "None provided",
          message: form.message.trim() || "No additional notes",
          ...(utm.utm_source ? { utm_source: utm.utm_source } : {}),
          ...(utm.utm_medium ? { utm_medium: utm.utm_medium } : {}),
          ...(utm.utm_campaign ? { utm_campaign: utm.utm_campaign } : {}),
        }),
      });

      if (response.ok) {
        setReferenceCode(refCode);
        setStatus("success");
      } else {
        setReferenceCode(refCode);
        setStatus("error");
        setErrorMessage(
          "We could not confirm email delivery right now. Please retry below or send your completed application instantly via WhatsApp."
        );
      }
    } catch {
      setReferenceCode(refCode);
      setStatus("error");
      setErrorMessage(
        "A network hiccup prevented email delivery. You can retry below or send your enquiry directly to Mr. Daud on WhatsApp."
      );
    }
  }

  function handleReset() {
    setForm(INITIAL_STATE);
    setStatus("idle");
    setErrorMessage("");
    setReferenceCode("");
  }

  if (status === "success") {
    const waHref = buildWhatsAppUrl(buildSummaryMessage(referenceCode));
    return (
      <div className="rounded-[1.75rem] border border-sky-deep/30 bg-surface-lowest p-5 shadow-xl shadow-primary/5 sm:rounded-[2rem] sm:p-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed text-sky-deep sm:h-14 sm:w-14">
            <CheckCircle2 className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-primary-fixed px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              Enquiry Received · Ref {referenceCode}
            </span>
            <h3 className="mt-2 font-headline text-2xl font-bold text-primary">
              JazakAllahu Khayran, {form.parentName}!
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-on-surface-variant sm:text-base">
          Your admission enquiry for{" "}
          <strong className="text-primary">{form.childName}</strong> (
          {selectedLevelOption?.label ?? form.level}) has been sent to our Admissions Desk.
          Mr. Daud will contact you within 24 hours on school days, in shaa Allah.
        </p>

        <div className="mt-5 rounded-2xl border border-outline-variant bg-surface p-4 text-xs text-on-surface-variant sm:text-sm">
          <p className="font-bold text-primary">Summary Recorded:</p>
          <ul className="mt-2 space-y-1">
            <li>
              <strong>Reference:</strong> {referenceCode}
            </li>
            <li>
              <strong>Session:</strong> {form.session} ({form.enrollmentMode})
            </li>
            <li className="break-all">
              <strong>Parent Contact:</strong> {form.phone} · {form.email}
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary-container"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
            <span>Send Summary via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface px-5 py-3.5 text-sm font-semibold text-primary hover:bg-surface-low"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[1.75rem] border border-outline-variant bg-surface-lowest p-5 shadow-xl shadow-primary/5 sm:rounded-[2rem] sm:p-9">
      <div className="border-b border-outline-variant/80 pb-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
          Step 1 · On-Site Admissions Portal
        </span>
        <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
          Online Admission Enquiry
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
          Complete the three brief sections below. Our Head of Admissions responds within 24 hours
          on school days, in shaa Allah.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-7" noValidate={false}>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="adm-gotcha">Leave this field empty</label>
          <input
            id="adm-gotcha"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.gotcha}
            onChange={(e) => setForm({ ...form, gotcha: e.target.value })}
          />
        </div>

        {/* Section 1: Student Information */}
        <fieldset className="space-y-4">
          <legend className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              1
            </span>
            Prospective Student Details
          </legend>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="min-w-0 sm:col-span-2">
              <label
                htmlFor="adm-childName"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
              >
                Child&apos;s Full Name <span className="text-gold-text">*</span>
              </label>
              <input
                id="adm-childName"
                name="childName"
                type="text"
                required
                placeholder="e.g. Aminat Abubakar"
                value={form.childName}
                onChange={(e) => setForm({ ...form, childName: e.target.value })}
                className="form-input-base"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="adm-childAge"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
              >
                Child&apos;s Age
              </label>
              <input
                id="adm-childAge"
                name="childAge"
                type="number"
                min={1}
                max={19}
                placeholder="e.g. 11"
                value={form.childAge}
                onChange={(e) => setForm({ ...form, childAge: e.target.value })}
                className="form-input-base"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor="adm-level"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
              >
                Applying For <span className="text-gold-text">*</span>
              </label>
              <select
                id="adm-level"
                name="level"
                required
                value={form.level}
                onChange={(e) => handleLevelChange(e.target.value)}
                className="form-input-base"
              >
                <option value="" disabled>
                  — Select School Level —
                </option>
                {LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="adm-session"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
              >
                Preferred Entry Session
              </label>
              <select
                id="adm-session"
                name="session"
                value={form.session}
                onChange={(e) => setForm({ ...form, session: e.target.value })}
                className="form-input-base"
              >
                {ADMISSION_SESSION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-primary">
              Programme Preference
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(["Day", "Boarding"] as const).map((mode) => {
                const disabled = mode === "Boarding" && !canBoard;
                const active = form.enrollmentMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    disabled={disabled}
                    onClick={() => setForm({ ...form, enrollmentMode: mode })}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                      active
                        ? "border-primary bg-primary-fixed/70 text-primary shadow-xs"
                        : "border-outline-variant bg-surface text-on-surface-variant hover:border-primary/40"
                    } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
                  >
                    <span className="block font-bold">
                      {mode === "Day" ? "Day Student" : "Boarding (JSS & SSS)"}
                    </span>
                    <span className="mt-0.5 block text-xs font-normal text-on-surface-variant">
                      {mode === "Day"
                        ? "Mon–Fri, 7:30 AM – 3:30 PM"
                        : disabled
                          ? "Available from JSS 1 (Age 11+)"
                          : "24/7 supervised hostels & halal meals"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </fieldset>

        {/* Section 2: Parent / Guardian Contact */}
        <fieldset className="space-y-4 border-t border-outline-variant/70 pt-6">
          <legend className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-primary-deep">
              2
            </span>
            Parent / Guardian Contact
          </legend>

          <div className="min-w-0">
            <label
              htmlFor="adm-parentName"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              Parent / Guardian Full Name <span className="text-gold-text">*</span>
            </label>
            <input
              id="adm-parentName"
              name="parentName"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Mrs. Fatima Abubakar"
              value={form.parentName}
              onChange={(e) => setForm({ ...form, parentName: e.target.value })}
              className="form-input-base"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor="adm-phone"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
              >
                Phone / WhatsApp Number <span className="text-gold-text">*</span>
              </label>
              <input
                id="adm-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="e.g. 0806 008 9905"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="form-input-base"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="adm-email"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
              >
                Email Address <span className="text-gold-text">*</span>
              </label>
              <input
                id="adm-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="parent@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="form-input-base"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="adm-referral"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              How did you hear about Precious Sprouts?
            </label>
            <select
              id="adm-referral"
              name="referralSource"
              value={form.referralSource}
              onChange={(e) => setForm({ ...form, referralSource: e.target.value })}
              className="form-input-base"
            >
              <option value="">— Select an option (Optional) —</option>
              {REFERRAL_SOURCES.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        {/* Section 3: Inclusive Support & Tour Notes */}
        <fieldset className="space-y-4 border-t border-outline-variant/70 pt-6">
          <legend className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-deep text-xs font-bold text-white">
              3
            </span>
            Learning Support &amp; Morning Visit Notes
          </legend>

          <div className="min-w-0 rounded-2xl border border-primary-fixed-dim bg-primary-fixed/35 p-4">
            <label
              htmlFor="adm-learningSupport"
              className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary"
            >
              <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-sky-deep" aria-hidden="true" />
              <span>Learning Support, Dyslexia, or Medical Notes (Optional)</span>
            </label>
            <p className="mb-2.5 text-xs leading-relaxed text-on-surface-variant">
              We welcome diverse learners and offer inclusive, dyslexia-aware support led by
              PGDE-trained educators. Any note shared here is kept strictly confidential.
            </p>
            <textarea
              id="adm-learningSupport"
              name="learningSupportNotes"
              rows={3}
              placeholder="Share any reading/learning preferences, allergies, or medical care we should know about..."
              value={form.learningSupportNotes}
              onChange={(e) => setForm({ ...form, learningSupportNotes: e.target.value })}
              className="form-input-base min-h-[84px] resize-y"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="adm-message"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary"
            >
              Questions or Morning Visit Preference (Optional)
            </label>
            <textarea
              id="adm-message"
              name="message"
              rows={3}
              placeholder="Ask about placement assessment dates, fee schedule, sibling discounts, boarding, or your preferred morning visit day..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="form-input-base min-h-[96px] resize-y"
            />
          </div>
        </fieldset>

        {errorMessage ? (
          <div
            role="alert"
            className="rounded-2xl border border-gold/50 bg-[#FDF6E3] p-4 text-sm text-primary-deep"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
              <div className="space-y-3">
                <p className="font-medium">{errorMessage}</p>
                {status === "error" ? (
                  <a
                    href={buildWhatsAppUrl(buildSummaryMessage(referenceCode))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-container"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    <span>Send Enquiry Directly via WhatsApp</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:py-4"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry…</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Admission Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-on-surface-variant sm:text-left">
            No online payment required to submit an enquiry.
          </p>
        </div>
      </form>
    </div>
  );
}
