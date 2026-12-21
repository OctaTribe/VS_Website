"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageSquareWarning } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/translations";

const LANG_OPTIONS: { code: Locale; short: string; full: string }[] = [
  { code: "ne", short: "ने", full: "नेपाली" },
  { code: "bho", short: "भो", full: "भोजपुरी" },
  { code: "en", short: "EN", full: "EN" },
];

export function StickyHeader() {
  const { locale, setLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#report-card", label: t.nav.record },
    { href: "#ward-explorer", label: t.nav.wardPlan },
    { href: "#myth-fact", label: t.nav.mythFact },
    { href: "#voices", label: t.nav.voices },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#BAE6FD] bg-white text-[#003B5C] shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-3 py-2 sm:gap-3 sm:px-6 lg:px-8">
        {/* Left: Two-Tone Civic Blue Logo Image (वीरगञ्जको विजय) */}
        <Link
          href="/"
          aria-label="वीरगञ्जको विजय - Vijay Sarawagi Home"
          className="flex min-h-[44px] shrink items-center transition-opacity hover:opacity-90"
        >
          <Image
            src="/images/vijay-logo-blue.png"
            alt="वीरगञ्जको विजय - Vijay Sarawagi"
            width={520}
            height={144}
            priority
            className="h-11 w-auto max-w-[148px] object-contain mix-blend-multiply sm:max-w-none md:h-12"
          />
        </Link>

        {/* Center: 5 Clean Links with #008DD2 underline hover */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap border-b-2 border-transparent px-3 text-sm font-semibold leading-relaxed text-[#003B5C] transition-colors hover:border-[#008DD2] hover:text-[#008DD2]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Language Toggle + Civic Blue CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher: >= 44x44px per button */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-[#BAE6FD] bg-[#F8FCFF] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = locale === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  aria-pressed={active}
                  aria-label={opt.full}
                  className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md px-1.5 text-xs font-bold leading-relaxed transition-colors sm:px-2.5 ${
                    active
                      ? "bg-[#008DD2] text-white shadow-xs"
                      : "text-[#003B5C] hover:bg-[#E6F7FE]"
                  }`}
                >
                  <span className="md:hidden">{opt.short}</span>
                  <span className="hidden md:inline">{opt.full}</span>
                </button>
              );
            })}
          </div>

          {/* Primary Civic Blue CTA (tablet & desktop) */}
          <a
            href="#grievance-form"
            className="hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#008DD2] px-4 py-2 text-sm font-bold leading-relaxed text-white shadow-sm transition-colors hover:bg-[#00AEEF] focus-visible:ring-2 focus-visible:ring-[#00AEEF] md:inline-flex"
          >
            <MessageSquareWarning className="h-4 w-4 shrink-0" />
            <span>{t.nav.reportIssue}</span>
          </a>

          {/* Mobile & Compact Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#BAE6FD] bg-white text-[#003B5C] transition-colors hover:bg-[#E6F7FE] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#BAE6FD] bg-white px-4 pb-4 pt-2 shadow-lg xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-semibold leading-relaxed text-[#003B5C] transition-colors hover:bg-[#E6F7FE] hover:text-[#0073AB]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#grievance-form"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#008DD2] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#00AEEF]"
            >
              <MessageSquareWarning className="h-4 w-4 shrink-0" />
              <span>{t.nav.reportIssue}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
