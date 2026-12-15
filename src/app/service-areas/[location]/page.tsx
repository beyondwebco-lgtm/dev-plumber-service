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
    name: `Plumbing & Bathroom Renovation Services in ${loc.name}`,
    description: loc.overview,
    path: `/service-areas/${loc.slug}`,
    areaServed: `${loc.name}, Hyderabad`,
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema, serviceSchema]} />

      <PageBanner
        eyebrow={`${loc.distanceNote}`}
        title={`Plumbing, Bathroom Renovation & Grouting in ${loc.name}`}
        description={loc.overview}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: loc.name },
        ]}
      />

      {/* Local Profile & Considerations */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
                  Local Property &amp; Plumbing Profile
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Tailored Workmanship for Homes &amp; Properties in {loc.name}
                </h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-5 flex items-start gap-3">
                <Building2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1463DF]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">
                    Typical Properties Served in {loc.name}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {loc.propertyMix}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">
                  Common Local Requirements &amp; Observations
                </h3>
                <ul className="mt-3 space-y-3">
                  {loc.localConsiderations.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#4B5563]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#0B1F3A] p-6 text-white space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#06B6D4]">
                  {businessConfig.companyName}
                </p>
                <h3 className="text-xl font-bold">
                  Why Residents in {loc.name} Choose Us
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  <li>
                    &bull; {businessConfig.yearsOfExperience} years of hands-on
                    plumbing &amp; tiling experience
                  </li>
                  <li>
                    &bull; Established in {businessConfig.establishedYear} in
                    Miyapur, Hyderabad
                  </li>
                  <li>
                    &bull; Combined plumbing, tiling, water meter &amp; grouting
                    team
                  </li>
                  <li>
                    &bull; Transparent quotations based on actual site assessment
                  </li>
                </ul>
                <div className="pt-2">
                  <a
                    href="#contact-enquiry-form"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1463DF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F51BA]"
                  >
                    <span>Book Service in {loc.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services in this Locality */}
      <section className="py-16 bg-[#F4F7FB] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Core Services Available in {loc.name}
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
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1463DF]">
                      Service {svc.number}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#0B1F3A]">
                      {svc.title} in {loc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {item.localNeed}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463DF] hover:text-[#0B1F3A] transition"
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
            <h2 className="text-2xl font-bold text-[#0B1F3A] mb-5">
              Common Question in {loc.name}
            </h2>
            <FaqAccordion
              items={[
                loc.localFaq,
                {
                  question: `How can I get a quotation for work in ${loc.name}?`,
                  answer: `Submit your requirement using the form below with ${loc.name} selected. We review your requirement, discuss the scope or site details, and provide a quotation before starting.`,
                },
              ]}
              idPrefix={`loc-${loc.slug}`}
            />
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              Nearby Service Areas
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              We also serve neighbouring Hyderabad localities near {loc.name}:
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {nearbyLocations.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/service-areas/${nearby.slug}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F7FB] px-3.5 py-3 text-sm font-semibold text-[#0B1F3A] hover:border-[#1463DF] hover:text-[#1463DF] transition"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#06B6D4]"
                    aria-hidden="true"
                  />
                  <span>{nearby.name}</span>
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463DF] hover:underline"
              >
                <span>View all 15 Hyderabad locations</span>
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
