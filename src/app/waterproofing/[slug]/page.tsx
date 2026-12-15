import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { getServiceBySlug, waterproofingServices } from "@/data/services";
import { locationsData } from "@/data/locations";
import { businessConfig, getWhatsAppHref } from "@/config/business";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return waterproofingServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/waterproofing/${service.slug}`,
    ogImage: service.image,
  });
}

export default async function WaterproofingServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = waterproofingServices.filter(
    (s) => s.slug !== service.slug
  );
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to request a quote for ${service.title}.`
  );

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Waterproofing Services", path: "/waterproofing-services" },
    { name: service.title, path: `/waterproofing/${service.slug}` },
  ]);

  const serviceSchema = getServiceJsonLd({
    name: service.title,
    description: service.longDescription,
    path: `/waterproofing/${service.slug}`,
    image: service.image,
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema, serviceSchema]} />

      <PageBanner
        eyebrow={`Service ${service.number} • ${businessConfig.companyName}`}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Waterproofing Services", href: "/waterproofing-services" },
          { label: service.title },
        ]}
      />

      {/* Overview & Photo */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071C35]">
                Professional {service.title} in Miyapur &amp; Hyderabad
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                {service.longDescription}
              </p>

              <ul className="space-y-2.5 pt-1">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#111827]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8D9]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#contact-enquiry-form"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#145DE0] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F4BB8]"
                >
                  <span>Request {service.shortTitle} Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-bold text-[#071C35] transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-md">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={960}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Scope */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Treatment Scope
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#071C35]">
              Key Elements of {service.title}
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Recommended treatment methods are confirmed after inspecting the
              affected surface and source of water penetration.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((offering) => (
              <div
                key={offering.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#145DE0]"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold text-[#071C35]">
                    {offering.label}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {offering.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Execution Workflow & Internal Links */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071C35]">
              How We Carry Out {service.title}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {service.processNotes.map((note, idx) => (
                <div
                  key={note.title}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#145DE0]">
                    Stage 0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-[#071C35]">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-[#071C35] mb-5">
              {service.title} FAQs
            </h2>
            <FaqAccordion items={service.faqs} idPrefix={`svc-${service.slug}`} />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 border-t border-slate-200 pt-10">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-bold text-[#071C35]">
                {service.title} Across 15 Hyderabad Locations
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {locationsData.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/service-areas/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F7FA] px-3 py-2 text-xs font-semibold text-[#071C35] hover:border-[#145DE0] hover:text-[#145DE0] transition"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 text-[#00B8D9]"
                      aria-hidden="true"
                    />
                    <span>{loc.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-xl font-bold text-[#071C35]">
                Other Waterproofing Treatments
              </h2>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {otherServices.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/waterproofing/${other.slug}`}
                      className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#071C35] hover:border-[#145DE0] hover:text-[#145DE0] transition"
                    >
                      <span className="truncate">{other.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactSection defaultService={service.dropdownValue} />
    </>
  );
}
