import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { LeakageProblemsSection } from "@/components/LeakageProblemsSection";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Our Waterproofing Process | 5-Step Leakage Treatment – ARYAN Waterproofing Solutions",
  description:
    "See how ARYAN Waterproofing Solutions inspects water leakage, assesses seepage sources, prepares surfaces, and applies durable waterproofing treatments in Hyderabad.",
  path: "/our-process",
});

export default function OurProcessPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Process", path: "/our-process" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="Our Process"
        title="Systematic 5-Step Waterproofing & Seepage Control"
        description="From diagnosing hidden moisture entry to final inspection, every step is focused on lasting building protection."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Process" }]}
      />

      <HowItWorksSection />
      <LeakageProblemsSection />
      <TechnologiesSection />
      <ContactSection />
    </>
  );
}
