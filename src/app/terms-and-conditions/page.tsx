import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | Dev Plumbing and Tiles Work",
  description:
    "Terms and Conditions governing enquiries, quotations, and services provided by Dev Plumbing and Tiles Work in Hyderabad.",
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
        description={`Service enquiry and website usage terms for ${businessConfig.companyName}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#4B5563]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              1. Service Scope &amp; Assessment
            </h2>
            <p className="mt-2">
              Descriptions of plumbing, bathroom renovation, water meter work,
              and tile grouting services listed on this website are for general
              information. Final service availability, material specifications,
              and timelines are confirmed after discussing the requirement or
              assessing the site.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              2. Quotations &amp; Pricing
            </h2>
            <p className="mt-2">
              Service quotations are provided based on the scope of work, site
              conditions, and whether materials/fittings are supplied by the
              customer or arranged as agreed. Any additional hidden faults
              discovered during dismantling or pipeline inspection are discussed
              with the customer prior to proceeding.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              3. Representative Visuals
            </h2>
            <p className="mt-2">
              Images marked as representative visuals are used to illustrate the
              types of plumbing, bathroom renovation, water meter, and grouting
              work undertaken and are distinguished from completed client site
              photographs.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              4. Business Details
            </h2>
            <p className="mt-2">
              {businessConfig.companyName} operates from{" "}
              {businessConfig.address.full}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
