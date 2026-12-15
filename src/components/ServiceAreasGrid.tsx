import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { locationsData } from "@/data/locations";

export function ServiceAreasGrid({
  showViewAllLink = true,
}: {
  showViewAllLink?: boolean;
}) {
  return (
    <section id="service-areas" className="cv-auto py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Service Areas
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
              Waterproofing Services Across Hyderabad
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Select your locality to explore dedicated waterproofing, leakage
              treatment, and damp-proofing services available near you.
            </p>
          </div>
          {showViewAllLink && (
            <Link
              href="/service-areas"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#145DE0] hover:text-[#071C35] transition shrink-0"
            >
              <span>All 15 service locations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {locationsData.map((loc) => (
            <Link
              key={loc.slug}
              href={`/service-areas/${loc.slug}`}
              prefetch={false}
              className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3.5 text-sm font-semibold text-[#071C35] transition hover:-translate-y-0.5 hover:border-[#145DE0] hover:bg-white hover:text-[#145DE0] hover:shadow-sm"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-[#00B8D9] transition group-hover:text-[#145DE0]"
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
