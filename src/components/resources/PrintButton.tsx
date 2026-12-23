"use client";

import React from "react";
import { Printer } from "lucide-react";

export interface PrintButtonProps {
  label?: string;
  variant?: "primary" | "gold";
  className?: string;
}

export default function PrintButton({
  label = "Print / Save as PDF",
  variant = "primary",
  className = "",
}: PrintButtonProps) {
  const handlePrint = () => {
    window.print();
  };

  const variantClasses =
    variant === "gold"
      ? "bg-gold text-primary-deep hover:bg-gold-light shadow-md shadow-black/15"
      : "bg-primary text-on-primary hover:bg-primary-container shadow-md shadow-primary/20";

  return (
    <button
      type="button"
      onClick={handlePrint}
      className={`no-print btn-asymmetric btn-press inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold transition-colors sm:px-5 sm:text-sm ${variantClasses} ${className}`}
    >
      <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
