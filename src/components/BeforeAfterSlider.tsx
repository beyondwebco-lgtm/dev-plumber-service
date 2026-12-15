"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  title: string;
  locationLabel: string;
  summary: string;
  isRepresentative?: boolean;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  title,
  locationLabel,
  summary,
  isRepresentative = true,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(pct))));
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full select-none overflow-hidden bg-slate-100 touch-pan-y"
        onPointerDown={(e) => {
          updatePositionFromClientX(e.clientX);
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1 && e.pointerType === "mouse") return;
          if (e.pressure > 0 || e.buttons === 1) {
            updatePositionFromClientX(e.clientX);
          }
        }}
      >
        {/* After Image (base layer) */}
        <Image
          src={afterImage}
          alt={afterAlt}
          width={960}
          height={720}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="h-full w-full object-cover"
          draggable={false}
        />

        {/* Before Image (clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            width={960}
            height={720}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Divider line & handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#071C35] text-white shadow-lg ring-2 ring-white">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Before / After Corner Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-[#071C35]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-[#145DE0]/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          After
        </span>

        {isRepresentative && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#071C35] shadow-xs">
            Illustrative Comparison
          </span>
        )}
      </div>

      {/* Accessible keyboard slider control */}
      <div className="border-t border-slate-100 bg-[#F4F7FA] px-4 py-2.5 flex items-center gap-3">
        <label
          htmlFor={`slider-${title.replace(/\s+/g, "-").toLowerCase()}`}
          className="text-xs font-medium text-slate-600 shrink-0"
        >
          Compare:
        </label>
        <input
          id={`slider-${title.replace(/\s+/g, "-").toLowerCase()}`}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Before and after comparison slider for ${title}`}
          className="h-1.5 w-full accent-[#145DE0] cursor-pointer"
        />
        <span className="text-xs font-semibold text-[#071C35] w-10 text-right tabular-nums">
          {position}%
        </span>
      </div>

      <div className="p-5 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#145DE0]">
          {locationLabel}
        </p>
        <h3 className="mt-1 text-base font-bold text-[#071C35]">{title}</h3>
        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4B5563]">{summary}</p>
      </div>
    </article>
  );
}
