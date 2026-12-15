"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

const GalleryLightboxModal = dynamic(
  () =>
    import("./GalleryLightboxModal").then((mod) => mod.GalleryLightboxModal),
  { ssr: false }
);

interface GallerySectionProps {
  showAllHeading?: boolean;
}

export function GallerySection({ showAllHeading = true }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All Projects");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === "All Projects"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="our-projects"
      className="cv-auto py-16 sm:py-20 bg-white border-t border-slate-200/70"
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
                onClick={() => setLightboxIndex(idx)}
                className="relative w-full overflow-hidden bg-slate-200 text-left cursor-zoom-in block"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  unoptimized
                  loading="lazy"
                  className="w-full h-auto object-cover transition duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 rounded-md bg-[#071C35]/85 px-2.5 py-1 text-[11px] font-semibold text-white"
                >
                  {item.category}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#071C35] shadow-xs opacity-90 group-hover:opacity-100"
                >
                  <ZoomIn className="h-3.5 w-3.5 text-[#145DE0]" />
                  <span>Preview</span>
                </span>
                <span className="sr-only">Open fullscreen preview of {item.title}</span>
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

      {lightboxIndex !== null && (
        <GalleryLightboxModal
          items={filteredItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(next) => setLightboxIndex(next)}
        />
      )}
    </section>
  );
}
