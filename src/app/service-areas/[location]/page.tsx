import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import { getLocationBySlug, locationsData } from "@/data/locations";
import { getServiceBySlug } from "@/data/services";
import { businessConfig } from "@/config/business";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return locationsData.map((loc) => ({
    location: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const loc = getLocationBySlug(location);
  if (!loc) return {};

  return buildPageMetadata({
    title: loc.seoTitle,
    description: loc.seoDescription,
    path: `/service-areas/${loc.slug}`,
  });
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const loc = getLocationBySlug(location);

  if (!loc) {
    notFound();
  }

  const nearbyLocations = loc.nearbySlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas" },
    { name: loc.name, path: `/service-areas/${loc.slug}` },
  ]);

  const serviceSchema = getServiceJsonLd({
    name: `Waterproofing Services in ${loc.name}, Hyderabad`,
    description: loc.overview,
    path: `/service-areas/${loc.slug}`,
    areaServed: `${loc.name}, Hyderabad`,
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema, serviceSchema]} />

      <PageBanner
        eyebrow={loc.distanceNote}
        title={`Waterproofing & Leakage Treatment in ${loc.name}`}
        description={loc.overview}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: loc.name },
        ]}
      />

      {/* Local Moisture & Property Profile */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
                  Local Moisture &amp; Property Profile
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#071C35]">
                  Waterproofing Solutions for Properties in {loc.name}
                </h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 flex items-start gap-3">
                <Building2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#145DE0]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-[#071C35]">
                    Property Types Served in {loc.name}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {loc.propertyMix}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#071C35]">
                  Common Seepage &amp; Weathering Factors in {loc.name}
                </h3>
                <ul className="mt-3 space-y-3">
                  {loc.localConsiderations.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#4B5563]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8D9]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#071C35] p-6 text-white space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#00B8D9]">
                  {businessConfig.companyName}
                </p>
                <h3 className="text-xl font-bold">
                  Why {loc.name} Property Owners Call Us
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  <li>
                    &bull; {businessConfig.yearsOfExperience} years of
                    waterproofing &amp; leakage treatment experience
                  </li>
                  <li>
                    &bull; Established since {businessConfig.establishedYear} in
                    Miyapur, Hyderabad
                  </li>
                  <li>
                    &bull; Root-cause leakage assessment before recommending
                    coatings or grouting
                  </li>
                  <li>
                    &bull; Site-specific, transparent quotations after inspection
                  </li>
                </ul>
                <div className="pt-2">
                  <a
                    href="#contact-enquiry-form"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#145DE0] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F4BB8]"
                  >
                    <span>Request Site Inspection in {loc.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Treatments in this Area */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071C35]">
            Waterproofing Treatments Available in {loc.name}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {loc.popularServices.map((item) => {
              const svc = getServiceBySlug(item.serviceSlug);
              if (!svc) return null;
              return (
                <article
                  key={svc.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#145DE0]">
                      Service {svc.number}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#071C35]">
                      {svc.title} in {loc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {item.localNeed}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      href={`/waterproofing/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#145DE0] hover:text-[#071C35] transition"
                    >
                      <span>Explore {svc.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local FAQ & Nearby Areas */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#071C35] mb-5">
              Common Waterproofing Questions in {loc.name}
            </h2>
            <FaqAccordion
              items={[
                loc.localFaq,
                {
                  question: `How can I get a waterproofing quotation in ${loc.name}?`,
                  answer: `Submit your requirement using the enquiry form below with ${loc.name} selected. We review the leakage symptoms, inspect the site condition, and share a clear quotation.`,
                },
              ]}
              idPrefix={`loc-${loc.slug}`}
            />
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-[#071C35]">
              Nearby Service Areas
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Explore waterproofing services in neighbouring Hyderabad areas near{" "}
              {loc.name}:
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {nearbyLocations.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/service-areas/${nearby.slug}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F7FA] px-3.5 py-3 text-sm font-semibold text-[#071C35] hover:border-[#145DE0] hover:text-[#145DE0] transition"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#00B8D9]"
                    aria-hidden="true"
                  />
                  <span>{nearby.name}</span>
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#145DE0] hover:underline"
              >
                <span>View all 15 Hyderabad service locations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactSection defaultLocation={loc.name} />
    </>
  );
}
