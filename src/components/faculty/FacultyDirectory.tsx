"use client";

import React, { useMemo, useState } from "react";
import { Award, BookOpen, GraduationCap, Search, Sparkles } from "lucide-react";
import type { StaffDepartment, StaffMember } from "@/data/faculty";

interface FacultyDirectoryProps {
  leadership: StaffMember[];
  teachingStaff: StaffMember[];
}

const TEACHING_DEPARTMENTS: Array<"All" | StaffDepartment> = [
  "All",
  "Early Years",
  "Primary",
  "Secondary",
  "Islamic Studies",
  "Pastoral Care",
];

const ACCENT_STYLES: Record<
  StaffMember["accent"],
  { shieldBg: string; shieldRing: string; shieldText: string; pillBg: string; pillText: string }
> = {
  navy: {
    shieldBg: "bg-primary",
    shieldRing: "ring-gold/50",
    shieldText: "text-gold-light",
    pillBg: "bg-primary-fixed",
    pillText: "text-primary",
  },
  gold: {
    shieldBg: "bg-gold",
    shieldRing: "ring-primary/25",
    shieldText: "text-primary-deep",
    pillBg: "bg-[#FDF6E3]",
    pillText: "text-gold-text",
  },
  sky: {
    shieldBg: "bg-sky-deep",
    shieldRing: "ring-sky/60",
    shieldText: "text-white",
    pillBg: "bg-primary-fixed/85",
    pillText: "text-sky-deep",
  },
  green: {
    shieldBg: "bg-primary-deep",
    shieldRing: "ring-sky/50",
    shieldText: "text-sky",
    pillBg: "bg-primary-fixed",
    pillText: "text-primary",
  },
};

function MonogramShield({
  initials,
  accent,
}: {
  initials: string;
  accent: StaffMember["accent"];
}) {
  const styles = ACCENT_STYLES[accent];
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl rounded-b-[1.5rem] sm:h-16 sm:w-16 sm:rounded-b-[1.75rem] ${styles.shieldBg} ring-2 ${styles.shieldRing} shadow-md`}
    >
      <div className="pointer-events-none absolute inset-1 rounded-xl rounded-b-[1.25rem] border border-white/25 sm:rounded-b-[1.45rem]" />
      <span className={`font-headline text-lg font-bold tracking-wide sm:text-xl ${styles.shieldText}`}>
        {initials}
      </span>
    </div>
  );
}

function StaffCard({ member }: { member: StaffMember }) {
  const styles = ACCENT_STYLES[member.accent];
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-outline-variant bg-surface-lowest p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl hover:shadow-primary/5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <MonogramShield initials={member.initials} accent={member.accent} />
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${styles.pillBg} ${styles.pillText}`}
        >
          {member.department}
        </span>
      </div>

      <div className="mt-4 flex-1 sm:mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-text">
          {member.role}
        </p>
        <h3 className="mt-1 font-headline text-xl font-bold text-primary">
          {member.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
          {member.bio}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-outline-variant/60 pt-3.5 text-xs font-semibold text-primary/80 sm:mt-5">
        <GraduationCap className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
        <span>{member.levelScope}</span>
      </div>
    </article>
  );
}

export default function FacultyDirectory({
  leadership,
  teachingStaff,
}: FacultyDirectoryProps) {
  const [selectedDept, setSelectedDept] = useState<"All" | StaffDepartment>("All");
  const [query, setQuery] = useState<string>("");

  const filteredFaculty = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teachingStaff.filter((member) => {
      const deptMatch = selectedDept === "All" || member.department === selectedDept;
      const textMatch =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.department.toLowerCase().includes(q) ||
        member.levelScope.toLowerCase().includes(q);
      return deptMatch && textMatch;
    });
  }, [teachingStaff, selectedDept, query]);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Section 1: School Leadership */}
      <div>
        <div className="flex flex-col justify-between gap-3 border-b border-gold/40 pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Executive &amp; Academic Guidance
            </span>
            <h2 className="mt-1.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
              School Leadership ({leadership.length})
            </h2>
          </div>
          <p className="max-w-md text-sm text-on-surface-variant">
            Guiding academic standards, Islamic Tarbiyah, ICT innovation, and warm family
            admissions across all wings.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {leadership.map((leader) => (
            <StaffCard key={leader.id} member={leader} />
          ))}
        </div>
      </div>

      {/* Section 2: Filterable Teaching Staff Directory */}
      <div>
        <div className="flex flex-col justify-between gap-4 border-b border-primary/15 pb-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Classroom &amp; Pastoral Mentors
            </span>
            <h2 className="mt-1.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
              Our Teaching Staff ({teachingStaff.length})
            </h2>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="faculty-search" className="sr-only">
              Search educators by name or subject
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant/70"
              aria-hidden="true"
            />
            <input
              id="faculty-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or subject…"
              className="form-input-base py-2.5 pl-10"
            />
          </div>
        </div>

        {/* Department Filter Pills — neat horizontal scroll on mobile */}
        <div
          role="group"
          aria-label="Filter teaching staff by department"
          className="mt-5 flex gap-2 overflow-x-auto pb-1 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {TEACHING_DEPARTMENTS.map((dept) => {
            const count =
              dept === "All"
                ? teachingStaff.length
                : teachingStaff.filter((m) => m.department === dept).length;
            const active = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDept(dept)}
                className={`btn-press inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:px-4 sm:text-sm ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "border border-outline-variant bg-surface-lowest text-on-surface-variant hover:border-primary/40 hover:text-primary"
                }`}
              >
                <span>{dept}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${
                    active ? "bg-white/20 text-white" : "bg-surface-low text-primary"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredFaculty.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredFaculty.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-outline-variant bg-surface-lowest p-8 text-center sm:p-10">
            <Sparkles className="mx-auto h-8 w-8 text-gold" aria-hidden="true" />
            <h3 className="mt-3 font-headline text-xl font-bold text-primary">
              No educators matched &ldquo;{query}&rdquo;
            </h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Try another keyword or reset the department filter to see all teaching staff.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDept("All");
                setQuery("");
              }}
              className="btn-press mt-4 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white"
            >
              Show All Educators
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
