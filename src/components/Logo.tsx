"use client";

import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  withSubtext?: boolean;
  isDarkTheme?: boolean;
}

export default function Logo({
  className = "",
  size = "md",
  withSubtext = true,
  isDarkTheme = true,
}: LogoProps) {
  const dimensions = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-16 h-16",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* Cream / Ivory Circular Badge matching official logo */}
      <div
        className={`${dimensions[size]} rounded-full bg-[#F7F1E7] border border-[#D4AF7A]/50 shadow-md flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105`}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#C4703F]" fill="currentColor">
          <circle cx="50" cy="50" r="46" fill="#F7F1E7" stroke="#C4703F" strokeWidth="1.5" strokeDasharray="3 2" />
          <text
            x="50"
            y="65"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="52"
            fontWeight="bold"
            className="font-serif"
          >
            P
          </text>
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col">
        <span
          className={`font-serif tracking-tight font-bold ${textSizes[size]} leading-none ${
            isDarkTheme ? "text-white" : "text-[#1D1B18]"
          }`}
          style={{ fontFamily: "var(--font-serif), serif" }}
        >
          Prishcious
        </span>
        {withSubtext && (
          <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#D4AF7A] mt-0.5">
            Nails & Academy
          </span>
        )}
      </div>
    </div>
  );
}
