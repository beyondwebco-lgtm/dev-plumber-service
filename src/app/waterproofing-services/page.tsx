import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { PageBanner } from "@/components/PageBanner";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Waterproofing Services in Hyderabad | Terrace, Roof, Bathroom & Wall Seepage",
  description:
    "Explore 10 specialized waterproofing solutions in Miyapur & Hyderabad: terrace, roof, bathroom, wall seepage, water tank, balcony, basement waterproofing, chemical grouting, tile joint sealing, and crack sealing.",
  path: "/waterproofing-services",
});

export default function WaterproofingServicesPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Waterproofing Services", path: "/waterproofing-services" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Waterproofing Solutions"
        title="Specialized Waterproofing & Leakage Treatment Services"
        description="Comprehensive moisture protection for terraces, roofs, bathrooms, walls, water tanks, balconies, and basements across Miyapur and Hyderabad."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Waterproofing Services" },
        ]}
      />

      <ServicesShowcaseSection showViewAllLink={false} />
      <TechnologiesSection />

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#071C35]">
            Waterproofing Available Across 15 Hyderabad Localities
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Select your locality to view local waterproofing details and book a
            site inspection.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {locationsData.map((loc) => (
              <Link
                key={loc.slug}
                href={`/service-areas/${loc.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F7FA] px-4 py-2 text-xs sm:text-sm font-medium text-[#071C35] hover:border-[#145DE0] hover:text-[#145DE0] transition"
              >
                <MapPin className="h-3.5 w-3.5 text-[#00B8D9]" aria-hidden="true" />
                <span>{loc.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
