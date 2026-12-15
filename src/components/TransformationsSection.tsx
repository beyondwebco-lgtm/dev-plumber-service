"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { beforeAfterPairs, type BeforeAfterPair } from "@/data/gallery";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

export function TransformationsSection() {
  const [previewPair, setPreviewPair] = useState<BeforeAfterPair | null>(null);

  useEffect(() => {
    if (!previewPair) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewPair(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [previewPair]);

  return (
    <section
      id="before-after"
      className="py-16 sm:py-20 bg-[#F4F7FA] border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
            Before &amp; After Transformations
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
            From Water Damage to Protected Spaces
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Drag or tap any comparison slider below to inspect typical water
            damage conditions alongside protected waterproofing finishes.
            Illustrative comparisons are clearly labelled separately from
            completed client site photographs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {beforeAfterPairs.map((pair) => (
            <div key={pair.id} className="flex flex-col">
              <BeforeAfterSlider
                beforeImage={pair.beforeImage}
                beforeAlt={pair.beforeAlt}
                afterImage={pair.afterImage}
                afterAlt={pair.afterAlt}
                title={pair.title}
                locationLabel={pair.locationLabel}
                summary={pair.summary}
                isRepresentative={pair.isRepresentative}
              />
              <button
                type="button"
                onClick={() => setPreviewPair(pair)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#071C35] hover:border-[#145DE0] hover:text-[#145DE0] transition cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fullscreen Preview</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Before/After Preview Modal */}
      {previewPair && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewPair.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C35]/95 p-4 backdrop-blur-xs"
          onClick={() => setPreviewPair(null)}
        >
          <div
            className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold text-[#145DE0]">
                  {previewPair.locationLabel}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#071C35]">
                  {previewPair.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPair(null)}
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
                    src={previewPair.beforeImage}
                    alt={previewPair.beforeAlt}
                    width={960}
                    height={720}
                    sizes="50vw"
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
                    src={previewPair.afterImage}
                    alt={previewPair.afterAlt}
                    width={960}
                    height={720}
                    sizes="50vw"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#145DE0]/95 px-2.5 py-1 text-xs font-semibold text-white">
                    After
                  </span>
                </div>
              </figure>
            </div>

            <div className="border-t border-slate-200 px-5 py-3 text-sm text-[#4B5563]">
              {previewPair.summary}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
