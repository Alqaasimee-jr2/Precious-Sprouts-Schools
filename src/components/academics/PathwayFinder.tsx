"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Home, Sun } from "lucide-react";

import { recommendWing, type WingId } from "@/data/academics";

const AGES = Array.from({ length: 16 }, (_, idx) => idx + 1);

const WING_PANEL_SURFACE: Record<WingId, string> = {
  "creche-nursery": "bg-[#EEF7FF] border-[#C7E4FC]",
  primary: "bg-surface border-outline-variant",
  jss: "bg-[#E6F2FE] border-[#B6D8FA]",
  sss: "bg-[#FDF8EB] border-[#EBD59A]",
};

export default function PathwayFinder() {
  const [age, setAge] = useState<number>(8);
  const [wantsBoarding, setWantsBoarding] = useState<boolean>(false);

  const recommendation = recommendWing(age, wantsBoarding);
  const { wing, boardingNote, admissionsQueryHref } = recommendation;

  return (
    <div className="rounded-3xl border border-outline-variant bg-surface-lowest p-4 shadow-md sm:rounded-[2.25rem] sm:p-9 lg:p-11">
      <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Controls Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary sm:px-3.5 sm:text-xs">
            <Compass className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
            <span>Interactive Pathway Finder</span>
          </div>

          <h2 className="mt-3.5 font-headline text-2xl font-bold text-primary sm:mt-4 sm:text-3xl">
            Find the Right Academic Wing for Your Child
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
            Select your child&apos;s age and preferred schooling format to see their
            recommended Precious Sprouts level and pre-fill your admission enquiry.
          </p>

          {/* Age Slider + Quick Buttons */}
          <div className="mt-5 sm:mt-6">
            <div className="flex items-center justify-between">
              <label
                htmlFor="child-age-slider"
                className="text-sm font-bold text-primary"
              >
                Child&apos;s Age
              </label>
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-gold-light sm:px-3.5">
                {age} {age === 1 ? "Year Old" : "Years Old"}
              </span>
            </div>

            <input
              id="child-age-slider"
              type="range"
              min={1}
              max={16}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-primary-fixed accent-primary"
            />

            <div
              className="mt-3.5 grid grid-cols-8 gap-1.5 sm:mt-4"
              role="group"
              aria-label="Quick select child age"
            >
              {AGES.map((num) => {
                const active = age === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setAge(num)}
                    aria-pressed={active}
                    className={`rounded-xl py-2 text-[11px] font-bold transition-colors sm:text-xs ${
                      active
                        ? "bg-primary text-gold-light shadow-xs"
                        : "border border-outline-variant bg-surface text-on-surface hover:border-primary/40 hover:bg-primary-fixed/50"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Day / Boarding Toggle */}
          <div className="mt-5 sm:mt-6">
            <p className="text-sm font-bold text-primary">Preferred Programme</p>
            <div
              className="mt-2.5 grid grid-cols-2 gap-2.5 sm:gap-3"
              role="group"
              aria-label="Preferred schooling programme"
            >
              <button
                type="button"
                onClick={() => setWantsBoarding(false)}
                aria-pressed={!wantsBoarding}
                className={`flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-xs font-bold transition-all sm:gap-2 sm:px-4 sm:text-sm ${
                  !wantsBoarding
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-outline-variant bg-surface text-primary hover:border-primary/40"
                }`}
              >
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Day School</span>
              </button>
              <button
                type="button"
                onClick={() => setWantsBoarding(true)}
                aria-pressed={wantsBoarding}
                className={`flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-xs font-bold transition-all sm:gap-2 sm:px-4 sm:text-sm ${
                  wantsBoarding
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-outline-variant bg-surface text-primary hover:border-primary/40"
                }`}
              >
                <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Boarding (JSS/SSS)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Recommendation Output */}
        <div className="lg:col-span-6">
          <div
            aria-live="polite"
            className={`rounded-3xl border p-5 sm:rounded-[2rem] sm:p-7 ${WING_PANEL_SURFACE[wing.id]}`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="curve-organic-1 relative h-24 w-24 shrink-0 overflow-hidden border-2 border-surface-lowest bg-surface-lowest shadow-md sm:h-32 sm:w-32">
                <Image
                  src={wing.chibiImage}
                  alt={wing.chibiAlt}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="inline-block rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-light">
                  Recommended · {wing.ageRange}
                </span>
                <h3 className="mt-2 font-headline text-xl font-bold text-primary sm:text-2xl">
                  {wing.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-on-surface-variant sm:text-sm">
                  {wing.tagline}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-surface-lowest/95 p-3.5 text-xs leading-relaxed text-on-surface sm:mt-5 sm:p-4">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-deep"
                aria-hidden="true"
              />
              <span>{boardingNote}</span>
            </div>

            <div className="mt-4 sm:mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-text">
                Core Subjects Preview
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-2.5">
                {wing.subjects.slice(0, 6).map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-outline-variant bg-surface-lowest px-2.5 py-1 text-[11px] font-semibold text-primary sm:px-3 sm:text-xs"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href={admissionsQueryHref}
                className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-primary-deep"
              >
                <span>Apply for {wing.shortName}</span>
                <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <a
                href={`#${wing.id}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-surface-lowest px-5 py-3 text-xs font-bold text-primary hover:border-primary"
              >
                <span>Full Wing Details</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
