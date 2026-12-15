"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

interface GalleryLightboxModalProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const activeItem = items[activeIndex];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        setZoomed(false);
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (!activeItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C35]/95 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || items.length <= 1) return;
          const endX = e.changedTouches[0]?.clientX;
          if (endX === undefined) return;
          const diff = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(diff) < 40) return;
          setZoomed(false);
          if (diff < 0) {
            onChangeIndex((activeIndex + 1) % items.length);
          } else {
            onChangeIndex((activeIndex - 1 + items.length) % items.length);
          }
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-[#145DE0]">
              {activeItem.category}
              {activeItem.isRepresentative
                ? " • Illustrative Visual"
                : " • Actual Site Work"}
            </p>
            <h3 className="text-base font-bold text-[#071C35]">
              {activeItem.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#071C35] hover:bg-slate-100 cursor-pointer"
              aria-pressed={zoomed}
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{zoomed ? "Reset Zoom" : "Fullscreen Zoom"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#071C35] cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex max-h-[72vh] items-center justify-center overflow-auto bg-slate-950">
          <Image
            src={activeItem.image}
            alt={activeItem.alt}
            width={activeItem.width}
            height={activeItem.height}
            unoptimized
            onClick={() => setZoomed((z) => !z)}
            className={`max-h-[72vh] w-auto object-contain transition-transform duration-300 cursor-zoom-in ${
              zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
            }`}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#071C35] shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onChangeIndex((activeIndex + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#071C35] shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="border-t border-slate-200 px-4 py-3 text-sm text-[#4B5563] flex flex-wrap items-center justify-between gap-2">
          <span>{activeItem.description}</span>
          <span className="text-xs text-slate-400">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
