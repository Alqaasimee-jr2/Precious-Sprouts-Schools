export interface SchoolAnnouncement {
  id: string;
  badge: string;
  message: string;
  href: string;
  ctaLabel: string;
  expiresAt: string; // ISO YYYY-MM-DD (inclusive)
  priority: number;
}

export const ANNOUNCEMENTS: SchoolAnnouncement[] = [
  {
    id: "second-term-resumption-2027",
    badge: "2026/2027 Term 2",
    message:
      "Second Term opens Jan 4 (Resource & Account) and whole school resumes Monday, Jan 11, 2027.",
    href: "/calendar",
    ctaLabel: "View Calendar",
    expiresAt: "2027-01-25",
    priority: 1,
  },
  {
    id: "admissions-open-2026-2027",
    badge: "Admissions Open",
    message:
      "Enrollment is open for Crèche, Nursery, Primary, JSS & SSS (Day and limited Boarding spaces).",
    href: "/admissions",
    ctaLabel: "Apply Now",
    expiresAt: "2027-09-30",
    priority: 2,
  },
  {
    id: "sports-fest-2027",
    badge: "Upcoming Event",
    message:
      "Inter-House Sports Fest 2027 kicks off Saturday, Jan 30 — Blue, Red & Yellow Houses in action!",
    href: "/calendar",
    ctaLabel: "See Schedule",
    expiresAt: "2027-01-31",
    priority: 3,
  },
  {
    id: "uniform-and-prospectus",
    badge: "Parent Pack",
    message:
      "Updated 2026/2027 School Prospectus & Uniform Policy Guide are ready to view or print online.",
    href: "/resources/prospectus",
    ctaLabel: "Open Guide",
    expiresAt: "2027-12-31",
    priority: 4,
  },
];

export function getActiveAnnouncements(now: Date = new Date()): SchoolAnnouncement[] {
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return ANNOUNCEMENTS.filter((item) => {
    const [y, m, d] = item.expiresAt.split("-").map(Number);
    const expiryUtc = Date.UTC(y, m - 1, d);
    return expiryUtc >= todayUtc;
  }).sort((a, b) => a.priority - b.priority);
}
