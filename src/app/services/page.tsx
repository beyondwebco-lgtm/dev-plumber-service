import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { PageBanner } from "@/components/PageBanner";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Plumbing, Bathroom Renovation, Water Meter & Grouting Services | Dev Plumbing",
  description:
    "Explore our 4 core services in Miyapur & Hyderabad: Plumbing Services, Bathroom Renovation, Water Meter Work, and Tile Grouting Work.",
  path: "/services",
  ogImage: "/images/service-bathroom-renovation.webp",
});

export default function ServicesPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Our Services"
        title="Plumbing, Bathroom Renovation, Water Meter & Grouting Services"
        description="Comprehensive residential and commercial solutions across Miyapur and 14 surrounding Hyderabad areas. Sub-service scope is confirmed during requirement assessment."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <ServicesShowcaseSection />

      {/* Internal Linking to Locations */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1F3A]">
            Available Across 15 Hyderabad Localities
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Select your locality to view local service details and book an
            assessment.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {locationsData.map((loc) => (
              <Link
                key={loc.slug}
                href={`/service-areas/${loc.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F7FB] px-4 py-2 text-xs sm:text-sm font-medium text-[#0B1F3A] hover:border-[#1463DF] hover:text-[#1463DF] transition"
              >
                <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" aria-hidden="true" />
                <span>{loc.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <ContactSection />
    </>
  );
}
