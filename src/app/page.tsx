import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Calendar,
  MapPin,
  ShieldCheck,
  Droplets,
  ClipboardCheck,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { homeFaqs } from "@/data/faq";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";
import { AboutSection } from "@/components/AboutSection";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { LeakageProblemsSection } from "@/components/LeakageProblemsSection";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { TransformationsSection } from "@/components/TransformationsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { PropertiesServedSection } from "@/components/PropertiesServedSection";
import { ServiceAreasGrid } from "@/components/ServiceAreasGrid";
import { GallerySection } from "@/components/GallerySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "ARYAN Waterproofing Solutions | Waterproofing Services in Hyderabad",
  description:
    "Professional terrace, roof, bathroom and wall waterproofing solutions in Miyapur and surrounding Hyderabad areas. Established in 2012. Contact ARYAN for a waterproofing inspection.",
  path: "/",
});

const trustIndicators = [
  {
    icon: Award,
    label: "16 Years of Professional Experience",
  },
  {
    icon: Calendar,
    label: "Established Since 2012",
  },
  {
    icon: MapPin,
    label: "15 Service Locations",
  },
  {
    icon: ShieldCheck,
    label: "Waterproofing-Focused Solutions",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 7. Full-Width Hero Section */}
      <section className="relative overflow-hidden bg-[#071C35] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-terrace.webp"
            alt="Waterproofing specialists applying white elastomeric waterproof coating on a modern residential terrace in Hyderabad"
            width={1280}
            height={720}
            priority
            fetchPriority="high"
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071C35]/95 via-[#071C35]/85 to-[#071C35]/60"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-3xl space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00B8D9]/50 bg-[#071C35]/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#00B8D9] backdrop-blur-xs">
              <Droplets className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Professional Waterproofing Specialists in Hyderabad</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.1]">
              Stop Water Leakage.
              <br />
              <span className="text-[#00B8D9]">Protect What Matters.</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              Protect your property from water leakage, seepage, dampness and
              moisture-related damage with professional waterproofing solutions.
              Serving Miyapur and surrounding areas of Hyderabad since{" "}
              {businessConfig.establishedYear}.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#quick-enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#145DE0] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:bg-[#0F4BB8] active:scale-[0.99]"
              >
                <span>Get a Waterproofing Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#071C35]"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Request Site Inspection</span>
              </Link>
            </div>
          </div>

          {/* 4 Trust Indicators */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 animate-fade-up-delay">
            {trustIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#071C35]/75 px-4 py-3.5 backdrop-blur-xs"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#145DE0]/30 text-[#00B8D9]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="mt-8 hidden sm:flex justify-center">
            <a
              href="#quick-enquiry"
              aria-label="Scroll to Quick Waterproofing Enquiry Form"
              className="inline-flex flex-col items-center gap-1 text-xs font-medium text-slate-300 hover:text-[#00B8D9] transition"
            >
              <span>Quick Inspection Form</span>
              <ChevronDown
                className="h-4 w-4 animate-scroll-cue"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* 8. Quick Waterproofing Enquiry Form */}
      <section
        id="quick-enquiry"
        aria-label="Quick Waterproofing Enquiry"
        className="bg-[#071C35] pb-14 pt-2 sm:pb-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 text-white">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#00B8D9]">
                Quick Waterproofing Enquiry
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                Book a Waterproofing Site Inspection
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              {businessConfig.tagline}
            </p>
          </div>

          <ServiceEnquiryForm id="quick-waterproofing-enquiry" compact />
        </div>
      </section>

      {/* 9. About Us Section */}
      <AboutSection />

      {/* 10. Main Waterproofing Services */}
      <ServicesShowcaseSection />

      {/* 11. Common Water Leakage Problems */}
      <LeakageProblemsSection />

      {/* 12. Waterproofing Technologies */}
      <TechnologiesSection />

      {/* 13. Before-and-After Transformations */}
      <TransformationsSection />

      {/* 14. Our Waterproofing Process (5 Steps) */}
      <HowItWorksSection />

      {/* 15. Why Choose ARYAN Waterproofing? */}
      <WhyChooseUsSection />

      {/* 16. Properties We Serve */}
      <PropertiesServedSection />

      {/* 17. Service Areas */}
      <ServiceAreasGrid />

      {/* 18. Our Projects Gallery */}
      <GallerySection />

      {/* 19. Customer Testimonials (hidden until verified reviews exist) */}
      <ReviewsSection />

      {/* 20. Frequently Asked Questions (14 FAQs) */}
      <section
        id="faq"
        className="cv-auto py-16 sm:py-20 bg-[#F4F7FA] border-t border-slate-200/80"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
              Waterproofing Questions Answered
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Clear, practical answers on terrace, roof, bathroom, wall seepage,
              tank waterproofing, and chemical grouting in Hyderabad.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={homeFaqs} idPrefix="home-faq" />
          </div>
        </div>
      </section>

      {/* 21. Final CTA Section */}
      <FinalCtaSection />
    </>
  );
}
