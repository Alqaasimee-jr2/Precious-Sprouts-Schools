"use client";

import React, { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FaqAccordionItem {
  question: string;
  answer: string;
  category?: string;
}

export interface FaqAccordionProps {
  items: FaqAccordionItem[];
  className?: string;
  defaultOpenIndex?: number | null;
}

export default function FaqAccordion({
  items,
  className = "",
  defaultOpenIndex = 0,
}: FaqAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  if (!items.length) return null;

  return (
    <div className={`space-y-2.5 sm:space-y-3 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-faq-btn-${index}`;
        const panelId = `${baseId}-faq-panel-${index}`;

        return (
          <div
            key={`${item.question}-${index}`}
            className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? "border-primary/35 bg-surface-lowest shadow-sm"
                : "border-outline-variant bg-surface-lowest/95 hover:border-primary/25"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-6 sm:py-5"
            >
              <div className="space-y-1">
                {item.category ? (
                  <span className="inline-block rounded-full bg-primary-fixed px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary sm:text-[11px]">
                    {item.category}
                  </span>
                ) : null}
                <span className="block font-headline text-[15px] font-bold leading-snug text-primary sm:text-lg">
                  {item.question}
                </span>
              </div>
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors sm:mt-1 sm:h-8 sm:w-8 ${
                  isOpen
                    ? "bg-primary text-white"
                    : "bg-primary-fixed text-primary"
                }`}
                aria-hidden="true"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-outline-variant/60 px-4 pb-4 pt-3.5 text-sm leading-relaxed text-on-surface-variant sm:px-6 sm:pb-5 sm:pt-4 sm:text-[15px]">
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
