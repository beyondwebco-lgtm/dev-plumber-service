import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  Award,
  Calendar,
  MapPin,
  Building2,
  Droplets,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { businessConfig, getWhatsAppHref } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { homeFaqs } from "@/data/faq";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";
import { AboutSection } from "@/components/AboutSection";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { GallerySection } from "@/components/GallerySection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ServiceAreasGrid } from "@/components/ServiceAreasGrid";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Dev Plumbing and Tiles Work | Plumber & Bathroom Renovation in Miyapur",
  description:
    "Dev Plumbing and Tiles Work offers professional plumbing, bathroom renovation, water meter and grouting services in Miyapur and surrounding Hyderabad areas. Established in 2012.",
  path: "/",
});

const trustIndicators = [
  {
    icon: Award,
    label: "16 Years of Professional Experience",
  },
  {
    icon: Calendar,
    label: "Established in 2012",
  },
  {
    icon: MapPin,
    label: "15 Service Areas",
  },
  {
    icon: Building2,
    label: "Residential & Commercial Services",
  },
];

export default function HomePage() {
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to book or enquire about a plumbing or bathroom renovation service.`
  );

  return (
    <>
      {/* 5. Split-Screen Hero Section */}
      <section className="relative overflow-hidden bg-white bg-water-grid pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-5 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#F4F7FB] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1F3A]">
                <Droplets
                  className="h-4 w-4 text-[#06B6D4] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Trusted Plumbing &amp; Renovation Services Since{" "}
                  {businessConfig.establishedYear}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.15]">
                Expert Plumbing. Quality Renovation. Reliable Solutions.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#4B5563] max-w-xl">
                Professional plumbing, bathroom renovation, water meter and
                grouting services in Miyapur and surrounding areas of Hyderabad.
                Experience quality workmanship and dependable service for your
                home or commercial property.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#quick-enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1463DF] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0F51BA] active:scale-[0.99]"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Book a Service</span>
                </a>

                {waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-[#0B1F3A] shadow-sm transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>WhatsApp Us</span>
                  </a>
                ) : (
                  <a
                    href="#quick-enquiry"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-[#0B1F3A] shadow-sm transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>WhatsApp Us</span>
                  </a>
                )}
              </div>

              {/* 4 Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200">
                {trustIndicators.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1F3A]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F7FB] text-[#1463DF] border border-slate-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Photograph Column */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FB] shadow-xl">
                <Image
                  src="/images/hero-plumber.webp"
                  alt="Plumbing professional installing chrome bathroom mixer fittings on porcelain wall tiles"
                  width={1200}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[3/2] w-full object-cover"
                />
                <div className="bg-[#0B1F3A] px-5 py-3.5 text-white flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                    <MapPin
                      className="h-4 w-4 text-[#06B6D4] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Kalapuram Basti, Miyapur, Hyderabad &ndash; 500049
                    </span>
                  </div>
                  <Link
                    href="/our-works"
                    className="text-xs font-semibold text-cyan-300 hover:text-white transition"
                  >
                    View Our Works &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quick Service Enquiry Section */}
      <section
        id="quick-enquiry"
        aria-label="Quick Service Enquiry"
        className="relative z-10 bg-[#0B1F3A] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 text-white">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#06B6D4]">
                Quick Service Booking
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                Request a Plumbing or Renovation Service
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Share your requirement below to generate an instant WhatsApp
              service enquiry.
            </p>
          </div>

          <ServiceEnquiryForm id="quick-service-enquiry" compact />
        </div>
      </section>

      {/* 7. About Us Section */}
      <AboutSection />

      {/* 8. Our Services Section */}
      <ServicesShowcaseSection />

      {/* 9. Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* 10. Before and After Gallery */}
      <GallerySection />

      {/* 11. How It Works Section */}
      <HowItWorksSection />

      {/* 12. Service Areas Section */}
      <ServiceAreasGrid />

      {/* 13. Customer Reviews Section (renders only when genuine reviews exist) */}
      <ReviewsSection />

      {/* 14. Frequently Asked Questions */}
      <section
        id="faq"
        className="py-16 sm:py-20 bg-white border-t border-slate-200/70"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Common Questions About Our Services
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Clear answers regarding our plumbing, bathroom renovation, water
              meter, and grouting services in Hyderabad.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={homeFaqs} idPrefix="home-faq" />
          </div>
        </div>
      </section>

      {/* 15. Contact Us Section */}
      <ContactSection />
    </>
  );
}
