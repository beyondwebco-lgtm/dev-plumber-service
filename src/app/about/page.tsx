import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Dev Plumbing and Tiles Work – Miyapur, Hyderabad",
  description:
    "Established in 2012 in Miyapur, Hyderabad, Dev Plumbing and Tiles Work brings 16 years of experience in plumbing, bathroom renovation, water meter work, and grouting.",
  path: "/about",
  ogImage: "/images/about-craftsmanship.webp",
});

const workPrinciples = [
  "Clear requirement assessment before starting any plumbing or tiling work",
  "Combined plumbing and tiling capability for coordinated bathroom renovations",
  "Neat surface preparation, level tile placement, and clean joint grouting",
  "Residential and commercial service coverage across 15 Hyderabad locations",
];

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="About Dev Plumbing and Tiles Work"
        title="Quality Craftsmanship in Plumbing & Bathroom Renovation Since 2012"
        description="Serving homes, apartments, and commercial properties from our base in Kalapuram Basti, Miyapur with 16 years of hands-on professional experience."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <AboutSection showPageLink={false} />

      {/* Equipment & Work Approach Section */}
      <section className="py-16 bg-[#F4F7FB] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
                How We Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Practical Tools, Clean Execution &amp; Honest Communication
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                Whether repairing a persistent bathroom leak, installing a new
                domestic water meter, or completing a full bathroom tile and
                sanitary transformation, {businessConfig.companyName} prioritizes
                practical workmanship that lasts.
              </p>

              <ul className="space-y-3 pt-2">
                {workPrinciples.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#111827]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1463DF]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/service-areas"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:border-[#1463DF] hover:text-[#1463DF]"
                >
                  <span>View 15 Service Areas</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
                <Image
                  src="/images/plumbing-tools.webp"
                  alt="Organized plumbing and tile installation tools including pipe wrench, CPVC cutter, brass valves, spirit level, and rubber grout float"
                  width={960}
                  height={720}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <HowItWorksSection />
      <ContactSection />
    </>
  );
}
