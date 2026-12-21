import React from "react";

export interface SchoolCrestProps {
  className?: string;
  variant?: "color" | "light";
  decorative?: boolean;
}

export default function SchoolCrest({
  className = "h-10 w-10",
  variant = "color",
  decorative = false,
}: SchoolCrestProps) {
  const isLight = variant === "light";

  const shieldFill = isLight ? "#001F40" : "#003366";
  const shieldInnerFill = isLight ? "#002B57" : "#002248";
  const goldStroke = isLight ? "#E8C84D" : "#D4AF37";
  const skyAccent = "#87CEEB";
  const leafFill = isLight ? "#34D399" : "#228B22";
  const leafHighlight = isLight ? "#6EE7B7" : "#34A853";
  const pageFill = "#FAF9F8";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Precious Sprouts Schools Crest"}
      aria-hidden={decorative ? true : undefined}
    >
      {/* Outer Islamic-Arch Shield Silhouette */}
      <path
        d="M60 6C47 15 28 19 16 21V61C16 88 36 105 60 114C84 105 104 88 104 61V21C92 19 73 15 60 6Z"
        fill={shieldFill}
        stroke={goldStroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Inner Double-Line Arch Frame */}
      <path
        d="M60 13.5C49 21 33 24.5 22.5 26.5V60C22.5 82.5 39.5 97.5 60 105.5C80.5 97.5 97.5 82.5 97.5 60V26.5C87 24.5 71 21 60 13.5Z"
        fill={shieldInnerFill}
        stroke={goldStroke}
        strokeWidth="1.4"
        strokeOpacity="0.85"
      />

      {/* Soft Sky-Blue Horizon Halo Behind Sprout */}
      <circle cx="60" cy="54" r="24" fill={skyAccent} fillOpacity="0.14" />

      {/* Top Islamic Star & Crescent Accent */}
      <path
        d="M63.8 25.2C61.3 25.8 59.5 28 59.5 30.7C59.5 33.8 62 36.3 65.1 36.3C66.4 36.3 67.6 35.8 68.5 35.1C67.4 37.3 65.1 38.8 62.4 38.8C58.6 38.8 55.5 35.7 55.5 31.9C55.5 28.2 58.4 25.2 62.1 25C62.7 25 63.3 25.1 63.8 25.2Z"
        fill={goldStroke}
      />
      <path
        d="M66.2 26.8L67.1 29.1L69.5 29.3L67.6 30.8L68.2 33.2L66.2 31.8L64.2 33.2L64.8 30.8L62.9 29.3L65.3 29.1L66.2 26.8Z"
        fill={goldStroke}
      />

      {/* Rising Sprout Stem & Leaves */}
      <path
        d="M60 72V44"
        stroke={goldStroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Left Leaf */}
      <path
        d="M59.5 60C46 59 39 51 39 42C48 42 56.5 48.5 59.5 60Z"
        fill={leafFill}
        stroke={goldStroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Right Leaf */}
      <path
        d="M60.5 57C74 56 81 48 81 39C72 39 63.5 45.5 60.5 57Z"
        fill={leafHighlight}
        stroke={goldStroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Golden Crown Bud */}
      <path
        d="M60 39C57.5 42 57.5 46 60 48C62.5 46 62.5 42 60 39Z"
        fill={goldStroke}
      />

      {/* Open Book of Knowledge at Base */}
      <path
        d="M32 69C41 66.5 51.5 68 60 73.5C68.5 68 79 66.5 88 69V84C79 81.5 68.5 83 60 88.5C51.5 83 41 81.5 32 84V69Z"
        fill={pageFill}
        stroke={goldStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Book Center Spine & Subtle Page Lines */}
      <path d="M60 73.5V88.5" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M38 74.5C44.5 73.5 50.5 74.5 55.5 77.2M38 79.2C44.5 78.2 50.5 79.2 55.5 81.8M82 74.5C75.5 73.5 69.5 74.5 64.5 77.2M82 79.2C75.5 78.2 69.5 79.2 64.5 81.8"
        stroke="#003366"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Base Ribbon / Gold Accent Dot */}
      <circle cx="60" cy="96.5" r="2.6" fill={goldStroke} />
      <path
        d="M46 94.5L53 96.5M74 94.5L67 96.5"
        stroke={skyAccent}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
