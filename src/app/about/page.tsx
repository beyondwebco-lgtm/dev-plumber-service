import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { PropertiesServedSection } from "@/components/PropertiesServedSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | DEV Waterproofing Solutions – Miyapur, Hyderabad",
  description:
    "Established in 2012 in Miyapur, Hyderabad, DEV Waterproofing Solutions brings 16 years of experience in terrace, roof, bathroom, wall seepage, tank, and chemical grouting waterproofing.",
  path: "/about",
});

const inspectionPrinciples = [
  "Inspecting visible symptoms alongside root causes of water penetration",
  "Selecting waterproofing treatments suited to surface condition and exposure",
  "Disciplined surface preparation, crack routing, and corner coving detailing",
  "Serving residential and commercial properties across 15 Hyderabad locations",
];

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow={`About ${businessConfig.companyName}`}
        title="16 Years Protecting Properties From Water Leakage & Dampness"
        description="Based in Miyapur, Kalapuram Basti, Hyderabad (500049) since 2012. Focused exclusively on reliable waterproofing and seepage control."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <AboutSection showPageLink={false} />

      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Our Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071C35]">
              Root-Cause Waterproofing &amp; Honest Assessment
            </h2>
            <p className="text-base leading-relaxed text-[#4B5563]">
              Rather than masking damp patches with temporary surface paint, we
              trace where rainwater, groundwater, or bathroom moisture enters
              and recommend treatments matched to the structure. Official
              registered business entity: {businessConfig.legalName}.
            </p>

            <ul className="space-y-2.5 pt-2">
              {inspectionPrinciples.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#111827]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8D9]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/waterproofing-services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#071C35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#145DE0]"
              >
                <span>Explore Waterproofing Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/our-process"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#071C35] transition hover:border-[#145DE0] hover:text-[#145DE0]"
              >
                <span>View Our 5-Step Process</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <TechnologiesSection />
      <PropertiesServedSection />
      <FinalCtaSection />
    </>
  );
}
