"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  projectSections,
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

  const groupedSections = projectSections
    .map((sec) => ({
      ...sec,
      items: filteredItems.filter((item) => item.section === sec.id),
    }))
    .filter((sec) => sec.items.length > 0);

  const SectionHeadingTag = showAllHeading ? "h3" : "h2";
  const CardHeadingTag = showAllHeading ? "h4" : "h3";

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
              Explore completed projects organized by work stage — from crack
              routing and fiberglass mesh reinforcement to reflective topcoats
              and interior wet-zone sealing. Actual site photographs and
              illustrative visuals are clearly labelled.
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

        {/* Divided Waterproofing Project Sections */}
        <div className="mt-10 space-y-14">
          {groupedSections.map((section) => (
            <div
              key={section.id}
              className="rounded-3xl border border-slate-200/90 bg-[#F4F7FA]/60 p-5 sm:p-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200/80 pb-5">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
                    {section.stageLabel}
                  </p>
                  <SectionHeadingTag className="mt-1.5 text-xl sm:text-2xl font-bold text-[#071C35]">
                    {section.title}
                  </SectionHeadingTag>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {section.description}
                  </p>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#071C35]">
                  {section.items.length}{" "}
                  {section.items.length === 1 ? "Project Photo" : "Project Photos"}
                </span>
              </div>

              <div className="mt-6 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
                {section.items.map((item) => {
                  const globalIdx = filteredItems.findIndex(
                    (f) => f.id === item.id
                  );
                  return (
                    <figure
                      key={item.id}
                      className="group break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(globalIdx)}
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
                        <span className="sr-only">
                          Open fullscreen preview of {item.title}
                        </span>
                      </button>

                      <figcaption className="p-4 bg-white">
                        <CardHeadingTag className="text-sm font-bold text-[#071C35]">
                          {item.title}
                        </CardHeadingTag>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {item.description}
                        </p>
                        <p
                          className={`mt-2.5 text-[11px] font-semibold ${
                            item.isRepresentative
                              ? "text-slate-500"
                              : "text-[#145DE0]"
                          }`}
                        >
                          {item.isRepresentative
                            ? "Illustrative Visual"
                            : "Actual Site Work"}
                        </p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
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
