import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { TransformationsSection } from "@/components/TransformationsSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Our Waterproofing Projects & Before-After Showcase | ARYAN Waterproofing Solutions",
  description:
    "Browse real terrace waterproofing, roof coating, balcony screed, concrete crack sealing, and bathroom tile joint sealing projects across Hyderabad.",
  path: "/our-projects",
});

export default function OurProjectsPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Projects", path: "/our-projects" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Our Projects"
        title="Waterproofing Projects & Before-and-After Transformations"
        description="Explore actual site applications and interactive before-and-after comparisons across terraces, roofs, bathrooms, balconies, and walls."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Projects" }]}
      />

      <GallerySection showAllHeading={false} />
      <TransformationsSection />
      <ContactSection />
    </>
  );
}
