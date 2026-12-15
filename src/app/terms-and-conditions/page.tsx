import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | DEV Waterproofing Solutions",
  description:
    "Terms and Conditions governing waterproofing site inspections, quotations, and services provided by DEV Waterproofing Solutions.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms and Conditions", path: "/terms-and-conditions" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Legal"
        title="Terms and Conditions"
        description={`Inspection and service terms for ${businessConfig.companyName} (Official entity: ${businessConfig.legalName}).`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#4B5563]">
          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              1. Service Scope &amp; Site Inspection
            </h2>
            <p className="mt-2">
              Waterproofing methods, surface treatments, and property categories
              described on this website are subject to site condition
              assessment. Final suitability of PU, acrylic, cementitious,
              membrane, bituminous, epoxy, or chemical grouting methods is
              confirmed after physical inspection of the property.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              2. Quotations &amp; Timelines
            </h2>
            <p className="mt-2">
              Quotations and estimated project durations are determined based on
              measured area, surface preparation requirements, severity of water
              penetration, and selected materials. Any concealed structural
              issues discovered during surface preparation are reviewed with the
              property owner before proceeding.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              3. Illustrative Visuals vs. Actual Site Photos
            </h2>
            <p className="mt-2">
              Images labelled as illustrative visuals or comparisons demonstrate
              waterproofing concepts and damage symptoms, and are clearly
              distinguished from actual completed site photographs.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              4. Official Business Identification
            </h2>
            <p className="mt-2">
              {businessConfig.companyName} operates under the official business
              entity {businessConfig.legalName} at {businessConfig.address.full}
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
