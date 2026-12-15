"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  beforeAfterPairs,
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface GallerySectionProps {
  showAllHeading?: boolean;
}

export function GallerySection({ showAllHeading = true }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All Works");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredItems: GalleryItem[] =
    activeCategory === "All Works"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const filteredPairs =
    activeCategory === "All Works"
      ? beforeAfterPairs
      : beforeAfterPairs.filter((pair) => pair.category === activeCategory);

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
      id="our-works"
      className="py-16 sm:py-20 bg-[#F4F7FB] border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showAllHeading && (
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
              Our Works &amp; Project Showcase
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Plumbing, Renovation &amp; Grouting Work Gallery
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Browse actual on-site project photos across plumbing, bathroom
              renovation, water meter installations, and tile grouting, plus
              interactive before-and-after comparisons. Click any photo to
              enlarge and zoom.
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by service category"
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
                className={`rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white shadow-xs"
                    : "bg-white text-[#111827] border border-slate-200 hover:border-[#1463DF] hover:text-[#1463DF]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Before & After Interactive Sliders */}
        {filteredPairs.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredPairs.map((pair) => (
              <BeforeAfterSlider
                key={pair.id}
                beforeImage={pair.beforeImage}
                beforeAlt={pair.beforeAlt}
                afterImage={pair.afterImage}
                afterAlt={pair.afterAlt}
                title={pair.title}
                locationLabel={pair.locationLabel}
                summary={pair.summary}
                isRepresentative={pair.isRepresentative}
              />
            ))}
          </div>
        )}

        {/* Filterable Image Grid with Lightbox & Zoom */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setLightboxIndex(idx);
                }}
                aria-label={`Open enlarged view of ${item.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-zoom-in"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-md bg-[#0B1F3A]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#0B1F3A] shadow-xs opacity-90 group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5 text-[#1463DF]" aria-hidden="true" />
                  <span>Zoom</span>
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
                <p
                  className={`mt-3 text-[11px] font-semibold ${
                    item.isRepresentative ? "text-slate-500" : "text-[#1463DF]"
                  }`}
                >
                  {item.isRepresentative
                    ? "Representative Visual"
                    : "Actual Site Work"}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Image Zoom */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/90 p-4 backdrop-blur-xs"
          onClick={() => {
            setLightboxIndex(null);
            setZoomed(false);
          }}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-[#1463DF]">
                  {activeLightboxItem.category}
                  {activeLightboxItem.isRepresentative
                    ? " • Representative Visual"
                    : " • Actual Site Work"}
                </p>
                <h3 className="text-base font-bold text-[#0B1F3A]">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-100 cursor-pointer"
                  aria-pressed={zoomed}
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomed ? "Reset Zoom" : "Zoom In"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setZoomed(false);
                  }}
                  className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A] cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex max-h-[70vh] items-center justify-center overflow-auto bg-slate-950">
              <Image
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                width={activeLightboxItem.width}
                height={activeLightboxItem.height}
                sizes="90vw"
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[70vh] w-auto object-contain transition-transform duration-300 cursor-zoom-in ${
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#0B1F3A] shadow-md hover:bg-white cursor-pointer"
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#0B1F3A] shadow-md hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-slate-200 px-4 py-3 text-sm text-[#4B5563]">
              {activeLightboxItem.description}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
