import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { locationsData } from "@/data/locations";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Waterproofing Service Areas in Hyderabad (15 Locations) | ARYAN Waterproofing Solutions",
  description:
    "Serving Miyapur, Nizampet, Pragathi Nagar, Bachupally, Kukatpally, Chanda Nagar, Ramachandrapuram, Manikonda, Kondapur, Gachibowli, HITECH City, BHEL, Nallagandla, KPHB, and Madhapur.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Service Locations"
        title="Waterproofing Services Across 15 Hyderabad Locations"
        description="From our base in Kalapuram Basti, Miyapur (500049), ARYAN Waterproofing Solutions serves residential and commercial properties across West and Northwest Hyderabad."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Service Areas" }]}
      />

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {locationsData.map((loc) => (
              <article
                key={loc.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 transition hover:-translate-y-0.5 hover:border-[#145DE0] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#145DE0]">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {loc.distanceNote}
                    </span>
                  </div>

                  <h2 className="mt-2 text-xl font-bold text-[#071C35]">
                    <Link
                      href={`/service-areas/${loc.slug}`}
                      className="hover:text-[#145DE0] transition"
                    >
                      Waterproofing in {loc.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {loc.overview}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <Link
                    href={`/service-areas/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#145DE0] hover:text-[#071C35] transition"
                  >
                    <span>Explore {loc.name} waterproofing</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
