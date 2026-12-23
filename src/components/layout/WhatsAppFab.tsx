"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/data/site";

function getContextualMessage(pathname: string): string {
  if (pathname.startsWith("/admissions")) {
    return "Assalamu Alaikum, I am on the Precious Sprouts Schools Admissions page and would like guidance on enrolling my child.";
  }
  if (pathname.startsWith("/academics")) {
    return "Assalamu Alaikum, I would like to learn more about Precious Sprouts Schools' curriculum, academic wings, and boarding programme.";
  }
  if (pathname.startsWith("/student-life")) {
    return "Assalamu Alaikum, I would like to enquire about boarding life, clubs, and daily schedules at Precious Sprouts Schools.";
  }
  if (pathname.startsWith("/calendar")) {
    return "Assalamu Alaikum, I have an enquiry regarding the 2026/2027 Precious Sprouts Schools academic calendar and resumption dates.";
  }
  if (pathname.startsWith("/contact")) {
    return "Assalamu Alaikum, I would like to book a campus tour or get directions to Precious Sprouts Schools in Ikotun, Lagos.";
  }
  if (pathname.startsWith("/careers")) {
    return "Assalamu Alaikum, I am interested in teaching and career opportunities at Precious Sprouts Schools.";
  }
  if (pathname.startsWith("/resources")) {
    return "Assalamu Alaikum, I am viewing the Precious Sprouts Schools parent resources and would like more details on fees or uniforms.";
  }
  return "Assalamu Alaikum, I would like to make an enquiry about Precious Sprouts Schools (Ikotun, Lagos).";
}

export default function WhatsAppFab() {
  const pathname = usePathname() || "/";
  const href = buildWhatsAppUrl(getContextualMessage(pathname));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Us — chat with Precious Sprouts Schools"
      data-floating-cta="true"
      className="no-print btn-press group fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary-deep/30 ring-2 ring-gold/55 transition-all duration-300 hover:bg-primary-container hover:shadow-2xl sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
    >
      <span className="relative flex h-5 w-5 items-center justify-center sm:h-6 sm:w-6">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </span>
      <span className="hidden text-sm font-bold tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
