import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | ARYAN Waterproofing Solutions – Miyapur, Hyderabad",
  description:
    "Contact ARYAN Waterproofing Solutions at Miyapur, Kalapuram Basti, Hyderabad – 500049 for terrace, roof, bathroom, wall seepage, tank, and chemical grouting site inspections.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Contact Us"
        title="Request a Waterproofing Site Inspection"
        description="Serving Miyapur, Kalapuram Basti, Hyderabad – 500049 and 14 neighbouring localities across Hyderabad."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <ContactSection />
    </>
  );
}
