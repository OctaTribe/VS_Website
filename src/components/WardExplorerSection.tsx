"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  MapPin,
  Search,
  Target,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { wardsData } from "@/data/wards";

interface WardExplorerSectionProps {
  onSelectWardForReport: (wardNumber: number) => void;
}

const DEVANAGARI_DIGITS = "०१२३४५६७८९";

function normalizeDigits(input: string): string {
  return input.replace(/[०-९]/g, (ch) => String(DEVANAGARI_DIGITS.indexOf(ch)));
}

export function WardExplorerSection({
  onSelectWardForReport,
}: WardExplorerSectionProps) {
  const { locale, t } = useLanguage();
  const [selectedWard, setSelectedWard] = useState<number>(10);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const normalizedQuery = useMemo(
    () => normalizeDigits(searchQuery).trim().toLowerCase(),
    [searchQuery]
  );

  const filteredWards = useMemo(() => {
    if (!normalizedQuery) return wardsData;

    const numericMatch = normalizedQuery.match(/^(?:w|ward|वडा|वार्ड)?\s*0*(\d{1,2})$/i);
    if (numericMatch) {
      const targetId = Number(numericMatch[1]);
      if (targetId >= 1 && targetId <= 32) {
        return wardsData.filter(
          (w) => w.id === targetId || w.searchKeywords.includes(normalizedQuery)
        );
      }
    }

    return wardsData.filter((w) => w.searchKeywords.includes(normalizedQuery));
  }, [normalizedQuery]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const cleaned = normalizeDigits(value).trim().toLowerCase();
    if (!cleaned) return;

    const numericMatch = cleaned.match(/^(?:w|ward|वडा|वार्ड)?\s*0*(\d{1,2})$/i);
    if (numericMatch) {
      const id = Number(numericMatch[1]);
      if (id >= 1 && id <= 32) {
        setSelectedWard(id);
        return;
      }
    }

    const firstMatch = wardsData.find((w) => w.searchKeywords.includes(cleaned));
    if (firstMatch) {
      setSelectedWard(firstMatch.id);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  const activeRecord =
    wardsData.find((w) => w.id === selectedWard) || wardsData[0];
  const localizedWard = activeRecord[locale];

  return (
    <section id="ward-explorer" className="scroll-mt-20 bg-[#E6F7FE]/45 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Dropdown Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#008DD2]" />
              {t.wardExplorer.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-4xl">
              {t.wardExplorer.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              {t.wardExplorer.subtitle}
            </p>
          </div>

          {/* Search + Dropdown Controls */}
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[540px]">
            <div>
              <label
                htmlFor="ward-search"
                className="block text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]"
              >
                {t.wardExplorer.searchLabel}
              </label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#008DD2]" />
                <input
                  id="ward-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={t.wardExplorer.searchPlaceholder}
                  className="min-h-[48px] w-full rounded-xl border border-[#BAE6FD] bg-white pl-10 pr-12 text-sm font-medium leading-relaxed text-[#003B5C] shadow-xs placeholder:text-slate-500 hover:border-[#008DD2] focus:border-[#008DD2] focus:outline-none focus:ring-2 focus:ring-[#00AEEF]/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label={t.wardExplorer.clearSearch}
                    className="absolute right-0.5 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#003B5C] hover:bg-[#E6F7FE]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="ward-dropdown"
                className="block text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]"
              >
                {t.wardExplorer.selectLabel}
              </label>
              <select
                id="ward-dropdown"
                value={selectedWard}
                onChange={(e) => setSelectedWard(Number(e.target.value))}
                className="mt-1.5 min-h-[48px] w-full cursor-pointer rounded-xl border border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-semibold leading-relaxed text-[#003B5C] shadow-xs transition-colors hover:border-[#008DD2] focus:border-[#008DD2] focus:outline-none focus:ring-2 focus:ring-[#00AEEF]/40"
              >
                {wardsData.map((ward) => (
                  <option key={ward.id} value={ward.id}>
                    {ward[locale].wardLabel} — {ward[locale].area}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Quick-Grid Filter (Wards 1–32): >= 44x44px tap targets */}
        <div className="mt-7 rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-xs sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase leading-relaxed tracking-wider text-[#334155]">
              {t.wardExplorer.quickGridLabel}
              {normalizedQuery
                ? ` (${t.wardExplorer.matchingLabel} ${filteredWards.length}/32)`
                : ""}
            </span>
            <span className="text-xs font-bold leading-relaxed text-[#0073AB]">
              {localizedWard.wardLabel} • {localizedWard.area}
            </span>
          </div>

          {filteredWards.length === 0 ? (
            <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-dashed border-[#BAE6FD] bg-[#F8FCFF] p-5 text-center sm:flex-row sm:text-left">
              <p className="text-sm font-medium leading-relaxed text-[#334155]">
                {t.wardExplorer.noMatchTitle}
              </p>
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#008DD2] px-4 text-xs font-bold text-white transition-colors hover:bg-[#0073AB]"
              >
                {t.wardExplorer.resetSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-16">
              {filteredWards.map((ward) => {
                const isSelected = ward.id === selectedWard;
                return (
                  <button
                    key={ward.id}
                    type="button"
                    onClick={() => setSelectedWard(ward.id)}
                    aria-pressed={isSelected}
                    aria-label={`${ward[locale].wardLabel} ${ward[locale].area}`}
                    className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border text-sm font-bold transition-colors ${
                      isSelected
                        ? "border-[#008DD2] bg-[#008DD2] text-white shadow-sm"
                        : "border-[#BAE6FD] bg-[#F8FCFF] text-[#003B5C] hover:border-[#008DD2] hover:bg-[#E6F7FE]"
                    }`}
                  >
                    {ward.id}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Ward Detail Panel */}
        <div className="mt-6 rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm sm:p-8">
          {/* Ward Banner */}
          <div className="flex flex-col gap-4 border-b border-[#BAE6FD]/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[#008DD2] px-3 py-1 text-sm font-extrabold leading-relaxed text-white">
                  {localizedWard.wardLabel}
                </span>
                <span className="rounded-lg border border-[#BAE6FD] bg-[#E6F7FE] px-3 py-1 text-xs font-bold leading-relaxed text-[#003B5C]">
                  {t.wardExplorer.budgetFocusLabel}: {localizedWard.priorityTrack}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#003B5C] sm:text-2xl">
                {localizedWard.area}
              </h3>
              {/* Neighborhood Tags */}
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {localizedWard.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#BAE6FD] bg-[#F8FCFF] px-2.5 py-1 text-xs font-semibold leading-relaxed text-[#003B5C]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectWardForReport(activeRecord.id)}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#008DD2] px-5 py-3 text-sm font-bold leading-relaxed text-white shadow-sm shadow-[#008DD2]/25 transition-colors hover:bg-[#0073AB]"
            >
              <span>
                {t.wardExplorer.reportThisWardBtn} {activeRecord.id}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>

          {/* 3-Column Structured Ward Breakdown */}
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* (a) Past Work Completed */}
            <div className="rounded-xl border border-[#BAE6FD] bg-[#E6F7FE]/70 p-5">
              <div className="flex items-center gap-2 text-sm font-bold leading-relaxed text-[#003B5C]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#008DD2]" />
                <h4>{t.wardExplorer.pastWorkHeading}</h4>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#334155]">
                {localizedWard.completedWork.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#008DD2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* (b) Top 3 Pending Issues */}
            <div className="rounded-xl border border-[#BAE6FD] bg-[#F8FCFF] p-5">
              <div className="flex items-center gap-2 text-sm font-bold leading-relaxed text-[#003B5C]">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#00AEEF]" />
                <h4>{t.wardExplorer.pendingHeading}</h4>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#334155]">
                {localizedWard.topIssues.map((issue, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E6F7FE] text-xs font-extrabold text-[#003B5C]">
                      {idx + 1}
                    </span>
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* (c) Concrete 5-Year Commitment */}
            <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#008DD2] to-[#00AEEF] p-5 text-white shadow-sm">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold leading-relaxed text-white">
                  <Target className="h-5 w-5 shrink-0" />
                  <h4>{t.wardExplorer.commitmentHeading}</h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white">
                  {localizedWard.commitment}
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-white/25 bg-[#003B5C]/25 p-3 backdrop-blur-xs">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase leading-relaxed tracking-wider text-white">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.wardExplorer.timelineLabel}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/95">
                  {localizedWard.first180Days}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { WardExplorerSection as WardExplorer };
