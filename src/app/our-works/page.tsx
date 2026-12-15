import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Works & Project Gallery | Dev Plumbing and Tiles Work – Miyapur",
  description:
    "View before-and-after bathroom transformations, plumbing pipe installations, water meter setups, and epoxy tile grouting showcases.",
  path: "/our-works",
  ogImage: "/images/after-bathroom.webp",
});

export default function OurWorksPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Works", path: "/our-works" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Our Works"
        title="Actual Site Works & Before-and-After Showcase"
        description="Browse completed plumbing, bathroom renovation, water meter manifold, and tile grouting work alongside interactive before-and-after comparisons."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Works" }]}
      />

      <GallerySection showAllHeading={false} />
      <ContactSection />
    </>
  );
}
