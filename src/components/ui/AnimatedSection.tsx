"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  id?: string;
}

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export default function AnimatedSection({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 0.6,
  id,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px", amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const initialOffset = prefersReducedMotion
    ? { opacity: 1, x: 0, y: 0 }
    : direction === "up"
      ? { opacity: 0, x: 0, y: 32 }
      : direction === "left"
        ? { opacity: 0, x: -32, y: 0 }
        : direction === "right"
          ? { opacity: 0, x: 32, y: 0 }
          : { opacity: 0, x: 0, y: 0 };

  return (
    <motion.div
      ref={ref}
      id={id}
      initial={initialOffset}
      animate={isInView || prefersReducedMotion ? { opacity: 1, x: 0, y: 0 } : initialOffset}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_CURVE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
