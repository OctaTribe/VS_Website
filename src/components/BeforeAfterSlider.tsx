"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  hint: string;
  locationTag: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  hint,
  locationTag,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw)));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#BAE6FD] bg-white shadow-sm">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        role="slider"
        tabIndex={0}
        aria-label={`${beforeLabel} vs ${afterLabel}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={position}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden bg-[#003B5C] touch-none"
      >
        {/* Base Image: After (2022) */}
        <Image
          src={afterSrc}
          alt={afterLabel}
          fill
          loading="lazy"
          sizes="(max-width: 1280px) 95vw, 1200px"
          draggable={false}
          className="pointer-events-none object-cover"
        />

        {/* Clipped Overlay Image: Before (2017) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeLabel}
            fill
            loading="lazy"
            sizes="(max-width: 1280px) 95vw, 1200px"
            draggable={false}
            className="object-cover"
          />
        </div>

        {/* Before & After Badges */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#003B5C]/92 px-3 py-1.5 text-xs font-bold leading-relaxed text-white backdrop-blur-xs">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-lg bg-[#008DD2]/95 px-3 py-1.5 text-xs font-bold leading-relaxed text-white backdrop-blur-xs">
          {afterLabel}
        </span>

        {/* Divider Line & 44px+ #008DD2 Drag Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,59,92,0.55)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#008DD2] text-white shadow-lg">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Caption Bar + >= 44px Range Fallback */}
      <div className="flex flex-col gap-2 border-t border-[#BAE6FD] bg-[#E6F7FE]/50 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-semibold leading-relaxed text-[#003B5C]">
          {locationTag}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs leading-relaxed text-[#334155]">{hint}</span>
          <input
            type="range"
            min={4}
            max={96}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={hint}
            className="min-h-[44px] w-28 cursor-pointer accent-[#008DD2] sm:w-32"
          />
        </div>
      </div>
    </div>
  );
}
