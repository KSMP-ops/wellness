import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function Logo({ variant = "dark", compact = false }: LogoProps) {
  const strokeColor = variant === "light" ? "#FAF8F2" : "#263B32";
  const accentColor = variant === "light" ? "#A6B9A2" : "#879B83";
  const textColor = variant === "light" ? "text-[#FAF8F2]" : "text-[#263B32]";
  const subColor =
    variant === "light" ? "text-[#EAE4D8]/80" : "text-[#5F745B]";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Bespoke PsychKeys keyhole + botanical leaf emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18.25"
          stroke={accentColor}
          strokeWidth="1.25"
        />
        <path
          d="M20 9.5C16.4101 9.5 13.5 12.4101 13.5 16C13.5 18.41 14.81 20.51 16.75 21.63L15.4 30.25H24.6L23.25 21.63C25.19 20.51 26.5 18.41 26.5 16C26.5 12.4101 23.5899 9.5 20 9.5Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M20 13.2C20 16.5 20 21.5 20 28.5"
          stroke={accentColor}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M20 17.5C21.8 16.2 22.8 15.2 23.2 14"
          stroke={accentColor}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M20 20.5C18.2 19.2 17.2 18.2 16.8 17"
          stroke={accentColor}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[23px] font-semibold tracking-[0.02em] ${textColor}`}
        >
          PsychKeys
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.22em] ${subColor}`}
          >
            Wellness Center
          </span>
        )}
      </span>
    </span>
  );
}
