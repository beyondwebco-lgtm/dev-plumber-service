"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

interface GallerySectionProps {
  showAllHeading?: boolean;
}

export function GallerySection({ showAllHeading = true }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All Projects");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === "All Projects"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, filteredItems.length]);

  return (
    <section
      id="our-projects"
      className="py-16 sm:py-20 bg-white border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showAllHeading && (
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Our Projects Gallery
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
              Waterproofing Projects &amp; Field Applications
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Explore completed terrace coatings, concrete crack sealing,
              balcony waterproofing, and tile joint sealing work. Actual site
              photographs and illustrative visuals are clearly labelled.
            </p>
          </div>
        )}

        {/* 9 Waterproofing Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by waterproofing category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {galleryCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#071C35] text-white shadow-xs"
                    : "bg-[#F4F7FA] text-[#111827] border border-slate-200 hover:border-[#145DE0] hover:text-[#145DE0]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Gallery Grid */}
        <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setLightboxIndex(idx);
                }}
                aria-label={`Open fullscreen view of ${item.title}`}
                className="relative w-full overflow-hidden bg-slate-200 text-left cursor-zoom-in block"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-auto object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-md bg-[#071C35]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#071C35] shadow-xs opacity-90 group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5 text-[#145DE0]" aria-hidden="true" />
                  <span>Preview</span>
                </span>
              </button>

              <figcaption className="p-4 bg-white">
                <h3 className="text-sm font-bold text-[#071C35]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
                <p
                  className={`mt-2.5 text-[11px] font-semibold ${
                    item.isRepresentative ? "text-slate-500" : "text-[#145DE0]"
                  }`}
                >
                  {item.isRepresentative
                    ? "Illustrative Visual"
                    : "Actual Site Work"}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox with Mobile Swipe & Zoom */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C35]/95 p-3 sm:p-5 backdrop-blur-xs"
          onClick={() => {
            setLightboxIndex(null);
            setZoomed(false);
          }}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || filteredItems.length <= 1) return;
              const endX = e.changedTouches[0]?.clientX;
              if (endX === undefined) return;
              const diff = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(diff) < 40) return;
              setZoomed(false);
              if (diff < 0) {
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
              } else {
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) %
                    filteredItems.length
                );
              }
            }}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-[#145DE0]">
                  {activeLightboxItem.category}
                  {activeLightboxItem.isRepresentative
                    ? " • Illustrative Visual"
                    : " • Actual Site Work"}
                </p>
                <h3 className="text-base font-bold text-[#071C35]">
                  {activeLightboxItem.title}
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
                  onClick={() => {
                    setLightboxIndex(null);
                    setZoomed(false);
                  }}
                  className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#071C35] cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex max-h-[72vh] items-center justify-center overflow-auto bg-slate-950">
              <Image
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                width={activeLightboxItem.width}
                height={activeLightboxItem.height}
                sizes="95vw"
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[72vh] w-auto object-contain transition-transform duration-300 cursor-zoom-in ${
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                }`}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      );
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
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredItems.length
                      );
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
              <span>{activeLightboxItem.description}</span>
              <span className="text-xs text-slate-400">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
