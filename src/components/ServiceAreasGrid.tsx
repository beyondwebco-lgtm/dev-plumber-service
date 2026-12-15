import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { locationsData } from "@/data/locations";

export function ServiceAreasGrid({ showViewAllLink = true }: { showViewAllLink?: boolean }) {
  return (
    <section id="service-areas" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
              Service Areas
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Serving Miyapur and Surrounding Areas of Hyderabad
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Select your locality below to view area-specific plumbing,
              bathroom renovation, water meter, and grouting service details.
            </p>
          </div>
          {showViewAllLink && (
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463DF] hover:text-[#0B1F3A] transition shrink-0"
            >
              <span>All 15 service area pages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {locationsData.map((loc) => (
            <Link
              key={loc.slug}
              href={`/service-areas/${loc.slug}`}
              className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3.5 text-sm font-semibold text-[#0B1F3A] transition hover:-translate-y-0.5 hover:border-[#1463DF] hover:bg-white hover:text-[#1463DF] hover:shadow-sm"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-[#06B6D4] transition group-hover:text-[#1463DF]"
                aria-hidden="true"
              />
              <span className="truncate">{loc.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
