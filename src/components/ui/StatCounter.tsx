"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export interface StatCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
  className?: string;
}

export default function StatCounter({
  target,
  suffix = "",
  prefix = "",
  label,
  sublabel,
  className = "",
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  // Start with final value so SSR HTML, search crawlers, and reduced-motion users never see 0.
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || prefersReducedMotion || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const durationMs = 1200;
    let startTime: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isInView, prefersReducedMotion, target]);

  return (
    <div
      ref={ref}
      className={`rounded-2xl border border-outline-variant/80 bg-surface-lowest p-4 text-center shadow-xs transition-transform duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-6 ${className}`}
    >
      <p className="shimmer-text font-headline text-3xl font-bold tracking-tight sm:text-5xl">
        <span aria-hidden="true">
          {prefix}
          {displayValue}
          {suffix}
        </span>
        <span className="sr-only">
          {prefix}
          {target}
          {suffix}
        </span>
      </p>
      <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-primary sm:mt-2 sm:text-sm">
        {label}
      </p>
      {sublabel ? (
        <p className="mt-1 text-[11px] leading-snug text-on-surface-variant sm:text-xs sm:leading-relaxed">
          {sublabel}
        </p>
      ) : null}
    </div>
  );
}
