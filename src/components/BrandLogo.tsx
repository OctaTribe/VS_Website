"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface BrandLogoProps {
  compactOnMobile?: boolean;
  darkSurface?: boolean;
}

export function BrandLogo({
  compactOnMobile = false,
  darkSurface = false,
}: BrandLogoProps) {
  const { t } = useLanguage();
  return (
    <span className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5">
      {/* Minimalist Civic Blue Shield/Circular Silhouette Avatar Icon */}
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-xs sm:h-10 sm:w-10 ${
          darkSurface
            ? "border border-white/40 bg-white/15"
            : "border-2 border-[#BAE6FD] bg-[#008DD2]"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7 sm:h-8 sm:w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 4L32 8.5V19C32 26.8 26.9 33.4 20 36C13.1 33.4 8 26.8 8 19V8.5L20 4Z"
            fill={darkSurface ? "#003B5C" : "#003B5C"}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeOpacity="0.95"
          />
          <circle cx="20" cy="14.5" r="4.4" fill="#FFFFFF" />
          <path
            d="M12.2 27.6C12.8 22.8 15.9 20.5 20 20.5C24.1 20.5 27.2 22.8 27.8 27.6C25.6 29.8 22.9 31.3 20 32.3C17.1 31.3 14.4 29.8 12.2 27.6Z"
            fill="#FFFFFF"
          />
          <path d="M18.6 20.6L20 25L21.4 20.6H18.6Z" fill="#00AEEF" />
          <circle cx="20" cy="8.2" r="1.3" fill="#E6F7FE" />
        </svg>
      </span>

      {/* Stacked Bold Uppercase Typography: VIJAY / SARAWAGI */}
      <span className="flex min-w-0 flex-col items-start leading-none">
        <span
          className={`font-extrabold uppercase tracking-[0.05em] ${
            darkSurface ? "text-white" : "text-[#003B5C]"
          } ${compactOnMobile ? "text-sm sm:text-base" : "text-base"}`}
        >
          {t.nav.brand}
        </span>
        <span
          className={`mt-0.5 font-extrabold uppercase tracking-[0.06em] ${
            darkSurface ? "text-[#E6F7FE]" : "text-[#008DD2]"
          } ${compactOnMobile ? "text-xs sm:text-sm" : "text-sm"}`}
        >
          {t.nav.brandSub}
        </span>
      </span>
    </span>
  );
}
