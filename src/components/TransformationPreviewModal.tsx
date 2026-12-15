"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { BeforeAfterPair } from "@/data/gallery";

interface TransformationPreviewModalProps {
  pair: BeforeAfterPair;
  onClose: () => void;
}

export function TransformationPreviewModal({
  pair,
  onClose,
}: TransformationPreviewModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pair.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C35]/95 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <p className="text-xs font-semibold text-[#145DE0]">
              {pair.locationLabel}
            </p>
            <h3 className="text-base sm:text-lg font-bold text-[#071C35]">
              {pair.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen preview"
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#071C35] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 max-h-[75vh] overflow-y-auto">
          <figure className="space-y-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-900">
              <Image
                src={pair.beforeImage}
                alt={pair.beforeAlt}
                width={800}
                height={600}
                unoptimized
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-md bg-[#071C35]/90 px-2.5 py-1 text-xs font-semibold text-white">
                Before
              </span>
            </div>
          </figure>
          <figure className="space-y-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-900">
              <Image
                src={pair.afterImage}
                alt={pair.afterAlt}
                width={800}
                height={600}
                unoptimized
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-md bg-[#145DE0]/95 px-2.5 py-1 text-xs font-semibold text-white">
                After
              </span>
            </div>
          </figure>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-sm text-[#4B5563]">
          {pair.summary}
        </div>
      </div>
    </div>
  );
}
