import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | DEV Waterproofing Solutions",
  description:
    "Privacy Policy for DEV Waterproofing Solutions (Dev Plumbing and Tiles Work) regarding customer waterproofing enquiry details.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Information practices for ${businessConfig.companyName} (Official entity: ${businessConfig.legalName}).`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#4B5563]">
          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              1. Static Website Architecture &amp; Data Handling
            </h2>
            <p className="mt-2">
              This website for {businessConfig.companyName} (official business
              name: {businessConfig.legalName}) is a static informational
              website and does not store your form submissions in a backend
              database. When you submit a waterproofing enquiry form, the
              details you provide (full name, mobile number, property location,
              property type, service selection, and leakage description) are
              formatted on your device so you can send your enquiry via
              WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              2. Purpose of Enquiry Information
            </h2>
            <p className="mt-2">
              Contact details and leakage descriptions shared by phone or
              WhatsApp are used solely to discuss your waterproofing
              requirement, schedule a site inspection, and prepare a service
              quotation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              3. Third-Party Services
            </h2>
            <p className="mt-2">
              This website links to WhatsApp for direct enquiry messaging and
              embeds Google Maps for location directions to{" "}
              {businessConfig.address.full}. Interactions with WhatsApp or
              Google Maps are governed by their respective privacy policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#071C35]">
              4. Contact Information
            </h2>
            <p className="mt-2">
              For privacy questions, contact {businessConfig.companyName} (
              {businessConfig.legalName}) at {businessConfig.address.full} or{" "}
              {businessConfig.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
