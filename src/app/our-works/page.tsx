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
        title="Before & After Transformations and Work Showcase"
        description="Explore representative visuals of our plumbing, bathroom renovation, water meter, and tile grouting work across residential and commercial settings."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Works" }]}
      />

      <GallerySection showAllHeading={false} />
      <ContactSection />
    </>
  );
}
