export type TermId = "term-1" | "term-2" | "term-3";

export interface TermSchedule {
  id: TermId;
  name: string;
  shortName: string;
  startDate: string; // ISO YYYY-MM-DD
  endDate: string;   // ISO YYYY-MM-DD
  dateRangeLabel: string;
  resumptionNote: string;
}

export interface AcademicStatus {
  session: string;
  theme: string;
  currentTerm: string;
  currentTermId: TermId | "holiday";
  statusLabel: string;
  nextMilestone: string;
  admissionsBadge: string;
  isInSession: boolean;
}

export const ACADEMIC_SESSION = {
  label: "2026/2027",
  nextLabel: "2027/2028",
  theme: "ALLAH MADE US ALL",
  terms: [
    {
      id: "term-1",
      name: "First Term",
      shortName: "Term 1",
      startDate: "2026-09-07",
      endDate: "2026-12-18",
      dateRangeLabel: "September 2026 – December 2026",
      resumptionNote: "First Term opens Monday, September 7, 2026.",
    },
    {
      id: "term-2",
      name: "Second Term",
      shortName: "Term 2",
      startDate: "2027-01-11",
      endDate: "2027-04-09",
      dateRangeLabel: "January 2027 – April 2027",
      resumptionNote: "Whole school resumes Monday, January 11, 2027 (Resource & Account open Jan 4).",
    },
    {
      id: "term-3",
      name: "Third Term",
      shortName: "Term 3",
      startDate: "2027-04-26",
      endDate: "2027-07-23",
      dateRangeLabel: "April 2027 – July 2027",
      resumptionNote: "Third Term resumes Monday, April 26, 2027.",
    },
  ] as TermSchedule[],
} as const;

export const ADMISSION_SESSION_OPTIONS: string[] = [
  "2026/2027 — Second Term (Jan 2027)",
  "2026/2027 — Third Term (Apr 2027)",
  "2027/2028 — Full Academic Session (Sep 2027)",
];

function toUtcDay(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

function parseIsoUtc(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

export function getAcademicStatus(now: Date = new Date()): AcademicStatus {
  const today = toUtcDay(now);
  const [term1, term2, term3] = ACADEMIC_SESSION.terms;

  const t1Start = parseIsoUtc(term1.startDate);
  const t1End = parseIsoUtc(term1.endDate);
  const t2Start = parseIsoUtc(term2.startDate);
  const t2End = parseIsoUtc(term2.endDate);
  const t3Start = parseIsoUtc(term3.startDate);
  const t3End = parseIsoUtc(term3.endDate);

  if (today < t1Start) {
    return {
      session: ACADEMIC_SESSION.label,
      theme: ACADEMIC_SESSION.theme,
      currentTerm: "Pre-Session Preparation",
      currentTermId: "holiday",
      statusLabel: `Preparing for ${ACADEMIC_SESSION.label} First Term`,
      nextMilestone: `First Term resumes ${formatReadableDate(term1.startDate)}`,
      admissionsBadge: `Admissions Open · ${ACADEMIC_SESSION.label} Session`,
      isInSession: false,
    };
  }

  if (today >= t1Start && today <= t1End) {
    return {
      session: ACADEMIC_SESSION.label,
      theme: ACADEMIC_SESSION.theme,
      currentTerm: term1.name,
      currentTermId: "term-1",
      statusLabel: `${ACADEMIC_SESSION.label} · First Term in Session`,
      nextMilestone: `First Term ends ${formatReadableDate(term1.endDate)}`,
      admissionsBadge: `Admissions Open · ${ACADEMIC_SESSION.label} Second Term`,
      isInSession: true,
    };
  }

  if (today > t1End && today < t2Start) {
    return {
      session: ACADEMIC_SESSION.label,
      theme: ACADEMIC_SESSION.theme,
      currentTerm: "End-of-Term Holiday",
      currentTermId: "holiday",
      statusLabel: `Holiday Break · Resuming ${formatReadableDate(term2.startDate)}`,
      nextMilestone: `Second Term resumes ${formatReadableDate(term2.startDate)}`,
      admissionsBadge: `Admissions Open · Second Term & ${ACADEMIC_SESSION.nextLabel}`,
      isInSession: false,
    };
  }

  if (today >= t2Start && today <= t2End) {
    return {
      session: ACADEMIC_SESSION.label,
      theme: ACADEMIC_SESSION.theme,
      currentTerm: term2.name,
      currentTermId: "term-2",
      statusLabel: `${ACADEMIC_SESSION.label} · Second Term in Session`,
      nextMilestone: `Second Term ends ${formatReadableDate(term2.endDate)}`,
      admissionsBadge: `Admissions Open · Third Term & ${ACADEMIC_SESSION.nextLabel}`,
      isInSession: true,
    };
  }

  if (today > t2End && today < t3Start) {
    return {
      session: ACADEMIC_SESSION.label,
      theme: ACADEMIC_SESSION.theme,
      currentTerm: "Mid-Session Break",
      currentTermId: "holiday",
      statusLabel: `Spring Break · Resuming ${formatReadableDate(term3.startDate)}`,
      nextMilestone: `Third Term resumes ${formatReadableDate(term3.startDate)}`,
      admissionsBadge: `Admissions Open · ${ACADEMIC_SESSION.nextLabel} Session`,
      isInSession: false,
    };
  }

  if (today >= t3Start && today <= t3End) {
    return {
      session: ACADEMIC_SESSION.label,
      theme: ACADEMIC_SESSION.theme,
      currentTerm: term3.name,
      currentTermId: "term-3",
      statusLabel: `${ACADEMIC_SESSION.label} · Third Term in Session`,
      nextMilestone: `Graduation & Long Vacation: ${formatReadableDate(term3.endDate)}`,
      admissionsBadge: `Admissions Open · ${ACADEMIC_SESSION.nextLabel} Session`,
      isInSession: true,
    };
  }

  return {
    session: ACADEMIC_SESSION.nextLabel,
    theme: ACADEMIC_SESSION.theme,
    currentTerm: "Long Vacation",
    currentTermId: "holiday",
    statusLabel: `Long Vacation · Enrolling for ${ACADEMIC_SESSION.nextLabel}`,
    nextMilestone: "New Academic Session resumes September 2027",
    admissionsBadge: `Admissions Open · ${ACADEMIC_SESSION.nextLabel} Session`,
    isInSession: false,
  };
}

export function getHijriDate(now: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
    return formatted.includes("AH") ? formatted : `${formatted} AH`;
  } catch {
    return "1448 AH";
  }
}

export function getGregorianDate(now: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-NG", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}
