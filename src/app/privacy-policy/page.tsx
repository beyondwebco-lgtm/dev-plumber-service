import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Dev Plumbing and Tiles Work",
  description:
    "Privacy Policy for Dev Plumbing and Tiles Work regarding customer enquiry details submitted through our static website.",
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
        description={`Information practices for ${businessConfig.companyName}, Miyapur, Hyderabad.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#4B5563]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              1. Website Architecture &amp; Data Handling
            </h2>
            <p className="mt-2">
              This website for {businessConfig.companyName} is a static
              informational website and does not store your form entries in a
              website database. When you submit a service enquiry form, the
              details you type (name, mobile number, selected service, location,
              and requirement description) are formatted into a WhatsApp message
              on your device so you can send your enquiry directly to us.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              2. How We Use Enquiry Information
            </h2>
            <p className="mt-2">
              Any contact details and service requirements you share with us via
              phone or WhatsApp are used solely to communicate regarding your
              plumbing, bathroom renovation, water meter, or grouting
              requirement, arrange site assessments, and prepare quotations.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              3. Third-Party Services
            </h2>
            <p className="mt-2">
              This site links to WhatsApp for direct enquiry messaging and
              embeds Google Maps for location directions to{" "}
              {businessConfig.address.full}. Interactions with WhatsApp or
              Google Maps are governed by their respective privacy policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              If you have questions about this Privacy Policy, you may contact{" "}
              {businessConfig.companyName} at {businessConfig.address.full}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
