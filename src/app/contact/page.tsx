import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Dev Plumbing and Tiles Work – Miyapur, Hyderabad",
  description:
    "Contact Dev Plumbing and Tiles Work at Miyapur, Kalapuram Basti, Hyderabad – 500049 for plumbing, bathroom renovation, water meter work, and tile grouting enquiries.",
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
        title="Book a Service or Request an Estimate"
        description="Based in Miyapur, Kalapuram Basti, Hyderabad – 500049. Share your requirement to receive a prompt response and quotation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <ContactSection />
    </>
  );
}
