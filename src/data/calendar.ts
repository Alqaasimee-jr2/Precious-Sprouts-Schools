import type { TermId } from "./session";

export type CalendarEventCategory =
  | "Academic"
  | "Exam"
  | "Islamic"
  | "Sports & Events"
  | "Holiday";

export interface CalendarEvent {
  id: string;
  termId: TermId;
  dateLabel: string;
  startDate: string; // ISO YYYY-MM-DD
  endDate: string;   // ISO YYYY-MM-DD (inclusive)
  title: string;
  category: CalendarEventCategory;
  description: string;
}

export interface TermCalendarGroup {
  id: TermId;
  name: string;
  dateRange: string;
  accent: "navy" | "green" | "gold";
  events: CalendarEvent[];
}

export const CALENDAR_CATEGORIES: Array<"All" | CalendarEventCategory> = [
  "All",
  "Academic",
  "Exam",
  "Islamic",
  "Sports & Events",
  "Holiday",
];

export const CALENDAR_TERMS: TermCalendarGroup[] = [
  {
    id: "term-1",
    name: "First Term",
    dateRange: "September 2026 – December 2026",
    accent: "navy",
    events: [
      {
        id: "t1-resumption",
        termId: "term-1",
        dateLabel: "Sep 7",
        startDate: "2026-09-07",
        endDate: "2026-09-07",
        title: "2026/2027 Academic Session Resumes",
        category: "Academic",
        description: "Whole-school resumption, student orientation, and boarding check-in.",
      },
      {
        id: "t1-independence",
        termId: "term-1",
        dateLabel: "Oct 1",
        startDate: "2026-10-01",
        endDate: "2026-10-01",
        title: "Nigeria Independence Day Celebration & Holiday",
        category: "Holiday",
        description: "National public holiday celebrating Nigerian unity and heritage.",
      },
      {
        id: "t1-midterm",
        termId: "term-1",
        dateLabel: "Oct 19–23",
        startDate: "2026-10-19",
        endDate: "2026-10-23",
        title: "First Term Mid-Term Break",
        category: "Holiday",
        description: "One-week restorative break for students and staff.",
      },
      {
        id: "t1-ca",
        termId: "term-1",
        dateLabel: "Nov 2–13",
        startDate: "2026-11-02",
        endDate: "2026-11-13",
        title: "First Term Continuous Assessment",
        category: "Exam",
        description: "Structured mid-term evaluations across Crèche, Primary, JSS, and SSS.",
      },
      {
        id: "t1-open-day",
        termId: "term-1",
        dateLabel: "Nov 20",
        startDate: "2026-11-20",
        endDate: "2026-11-20",
        title: "Parents Open Day & Academic Review",
        category: "Sports & Events",
        description: "One-on-one consultations with class teachers and pastoral mentors.",
      },
      {
        id: "t1-exams",
        termId: "term-1",
        dateLabel: "Dec 4–14",
        startDate: "2026-12-04",
        endDate: "2026-12-14",
        title: "First Term Examinations",
        category: "Exam",
        description: "End-of-term written, oral Quran, and practical assessments.",
      },
      {
        id: "t1-vacation",
        termId: "term-1",
        dateLabel: "Dec 18",
        startDate: "2026-12-18",
        endDate: "2026-12-18",
        title: "First Term Ends & Vacation Begins",
        category: "Holiday",
        description: "Report card issuance and commencement of end-of-term holiday.",
      },
    ],
  },
  {
    id: "term-2",
    name: "Second Term",
    dateRange: "January 2027 – April 2027",
    accent: "green",
    events: [
      {
        id: "t2-office-open",
        termId: "term-2",
        dateLabel: "Jan 4",
        startDate: "2027-01-04",
        endDate: "2027-01-08",
        title: "School Opens (Resource & Account)",
        category: "Academic",
        description: "Bursary, bookshop, uniform collection, and admissions office open ahead of resumption.",
      },
      {
        id: "t2-resumption",
        termId: "term-2",
        dateLabel: "Jan 11",
        startDate: "2027-01-11",
        endDate: "2027-01-11",
        title: "Whole School Resumption",
        category: "Academic",
        description: "All Crèche, Nursery, Primary, JSS, and SSS students resume classes.",
      },
      {
        id: "t2-mini-rer",
        termId: "term-2",
        dateLabel: "Jan 12",
        startDate: "2027-01-12",
        endDate: "2027-01-12",
        title: "Resumption Evaluation Test / Mini RER",
        category: "Exam",
        description:
          "Diagnostic readiness check and Mini RER (Recognize, Encourage, Reward) student celebration.",
      },
      {
        id: "t2-sanitation-week",
        termId: "term-2",
        dateLabel: "Jan 18–21",
        startDate: "2027-01-18",
        endDate: "2027-01-21",
        title: "Health, Safety & Sanitation Week",
        category: "Sports & Events",
        description: "Campus environmental stewardship, hygiene talks, and eco-club community service.",
      },
      {
        id: "t2-sports-fest",
        termId: "term-2",
        dateLabel: "Jan 30",
        startDate: "2027-01-30",
        endDate: "2027-01-30",
        title: "Annual Inter-House SPORTS FEST",
        category: "Sports & Events",
        description:
          "Abu Bakr, Umar, Uthman, and Ali Houses compete in march-past, relays, athletics, and Taekwondo.",
      },
      {
        id: "t2-welcome-ramadan",
        termId: "term-2",
        dateLabel: "Feb 5",
        startDate: "2027-02-05",
        endDate: "2027-02-05",
        title: "Welcoming Ramadan (1448 AH)",
        category: "Islamic",
        description: "Whole-school spiritual orientation ahead of the blessed month of Ramadan.",
      },
      {
        id: "t2-steam-recycle",
        termId: "term-2",
        dateLabel: "Feb 25",
        startDate: "2027-02-25",
        endDate: "2027-02-25",
        title: "STEAM Exploration (Recycle Showcase)",
        category: "Academic",
        description: "Hands-on science, technology, engineering, arts, and sustainability projects.",
      },
      {
        id: "t2-itikaf-eid",
        termId: "term-2",
        dateLabel: "Mar 1–12",
        startDate: "2027-03-01",
        endDate: "2027-03-12",
        title: "Mid-Term | I'tikaf | Eid al-Fitr Break",
        category: "Islamic",
        description: "Restorative break covering the last ten nights of Ramadan and Eid al-Fitr celebrations.",
      },
      {
        id: "t2-exams",
        termId: "term-2",
        dateLabel: "Mar 29–Apr 2",
        startDate: "2027-03-29",
        endDate: "2027-04-02",
        title: "Term Two Assessment & Examinations",
        category: "Exam",
        description: "Comprehensive termly examinations across academic and Islamic subjects.",
      },
      {
        id: "t2-entrepreneurship",
        termId: "term-2",
        dateLabel: "Apr 5–8",
        startDate: "2027-04-05",
        endDate: "2027-04-08",
        title: "Talent & Entrepreneurship Week",
        category: "Sports & Events",
        description: "Vocational exhibitions in catering, tailoring, coding, arts, and creative enterprise.",
      },
      {
        id: "t2-dawah-day",
        termId: "term-2",
        dateLabel: "Apr 9",
        startDate: "2027-04-09",
        endDate: "2027-04-09",
        title: "Da'wah Day / Second Term Ends",
        category: "Islamic",
        description: "Spiritual reflections, student reminders, and closing for spring holiday.",
      },
    ],
  },
  {
    id: "term-3",
    name: "Third Term",
    dateRange: "April 2027 – July 2027",
    accent: "gold",
    events: [
      {
        id: "t3-resumption",
        termId: "term-3",
        dateLabel: "Apr 26",
        startDate: "2027-04-26",
        endDate: "2027-04-26",
        title: "Third Term Resumes",
        category: "Academic",
        description: "Resumption for the final promotional term of the 2026/2027 academic session.",
      },
      {
        id: "t3-workers-day",
        termId: "term-3",
        dateLabel: "May 1",
        startDate: "2027-05-01",
        endDate: "2027-05-01",
        title: "Workers' Day Holiday",
        category: "Holiday",
        description: "National public holiday honouring hardworking educators and parents.",
      },
      {
        id: "t3-eid-adha",
        termId: "term-3",
        dateLabel: "May 17–18",
        startDate: "2027-05-17",
        endDate: "2027-05-18",
        title: "Eid al-Adha Holiday (1448 AH)",
        category: "Islamic",
        description: "Islamic festival of sacrifice observed with family prayers and charity.",
      },
      {
        id: "t3-midterm",
        termId: "term-3",
        dateLabel: "Jun 7–11",
        startDate: "2027-06-07",
        endDate: "2027-06-11",
        title: "Third Term Mid-Term Break",
        category: "Holiday",
        description: "Mid-term rest ahead of promotional examinations and graduation prep.",
      },
      {
        id: "t3-democracy-day",
        termId: "term-3",
        dateLabel: "Jun 12",
        startDate: "2027-06-12",
        endDate: "2027-06-12",
        title: "Democracy Day Holiday",
        category: "Holiday",
        description: "Nigeria national Democracy Day public holiday.",
      },
      {
        id: "t3-exams",
        termId: "term-3",
        dateLabel: "Jun 28–Jul 9",
        startDate: "2027-06-28",
        endDate: "2027-07-09",
        title: "Third Term Promotional Examinations",
        category: "Exam",
        description: "End-of-session promotional assessments for all classes.",
      },
      {
        id: "t3-graduation",
        termId: "term-3",
        dateLabel: "Jul 17",
        startDate: "2027-07-17",
        endDate: "2027-07-17",
        title: "RER (Recognize, Encourage, Reward), Graduation & Prize Giving",
        category: "Sports & Events",
        description: "Celebrating graduating Nursery, Primary 5/6, JSS 3, and SSS 3 students.",
      },
      {
        id: "t3-vacation",
        termId: "term-3",
        dateLabel: "Jul 23",
        startDate: "2027-07-23",
        endDate: "2027-07-23",
        title: "Long Vacation Begins",
        category: "Holiday",
        description: "Official closing of the 2026/2027 academic year.",
      },
    ],
  },
];

export const ALL_CALENDAR_EVENTS: CalendarEvent[] = CALENDAR_TERMS.flatMap(
  (term) => term.events
);

export function getNextUpcomingEvent(now: Date = new Date()): CalendarEvent | null {
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  for (const ev of ALL_CALENDAR_EVENTS) {
    const [y, m, d] = ev.endDate.split("-").map(Number);
    if (Date.UTC(y, m - 1, d) >= todayUtc) {
      return ev;
    }
  }
  return null;
}

function formatIcsDate(iso: string, addDays: number = 0): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + addDays));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}${mm}${dd}`;
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
}

function buildVEventBlock(event: CalendarEvent): string {
  const dtStart = formatIcsDate(event.startDate, 0);
  const dtEnd = formatIcsDate(event.endDate, 1); // ICS all-day DTEND is exclusive
  return [
    "BEGIN:VEVENT",
    `UID:${event.id}@precioussproutsschools.com.ng`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`Precious Sprouts: ${event.title}`)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText("53, Oduduwa Street, Governor Road, Ikotun, Lagos, Nigeria")}`,
    `CATEGORIES:${escapeIcsText(event.category)}`,
    "END:VEVENT",
  ].join("\r\n");
}

export function generateEventIcs(event: CalendarEvent): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Precious Sprouts Schools//Academic Calendar 2026-2027//EN",
    "CALSCALE:GREGORIAN",
    buildVEventBlock(event),
    "END:VCALENDAR",
  ].join("\r\n");
}

export function generateTermIcs(termName: string, events: CalendarEvent[]): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Precious Sprouts Schools//Academic Calendar 2026-2027//EN",
    `X-WR-CALNAME:${escapeIcsText(`Precious Sprouts Schools — ${termName} (2026/2027)`)}`,
    "CALSCALE:GREGORIAN",
    ...events.map(buildVEventBlock),
    "END:VCALENDAR",
  ].join("\r\n");
}
