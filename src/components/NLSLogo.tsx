import React from "react";

interface NLSLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

/**
 * Faithful architectural SVG recreation of the real @nasilemakshop.my lockup:
 * Open rectangular bracket framing condensed "NLS" paired with stacked lowercase "nasi / lemak / shop."
 */
export function NLSLogo({
  className = "",
  size = "md",
  inverted = false,
}: NLSLogoProps) {
  const color = inverted ? "#FAF6F0" : "#111110";
  const dimensions = {
    sm: { h: 34, w: 86 },
    md: { h: 44, w: 112 },
    lg: { h: 72, w: 184 },
  }[size];

  return (
    <svg
      width={dimensions.w}
      height={dimensions.h}
      viewBox="0 0 184 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="nasi lemak shop."
    >
      {/* Open architectural bracket around NLS */}
      <path
        d="M22 10H54V62H22V49"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      <path
        d="M22 10V23"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      {/* NLS monogram */}
      <text
        x="8"
        y="43"
        fill={color}
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontWeight="700"
        fontSize="23"
        letterSpacing="0.02em"
      >
        NLS
      </text>
      {/* Stacked lowercase wordmark */}
      <text
        x="66"
        y="24"
        fill={color}
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="0.01em"
      >
        nasi
      </text>
      <text
        x="66"
        y="44"
        fill={color}
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="0.01em"
      >
        lemak
      </text>
      <text
        x="66"
        y="64"
        fill={color}
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="0.01em"
      >
        shop.
      </text>
    </svg>
  );
}
