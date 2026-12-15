import Image from "next/image";
import Link from "next/link";
import { Award, Calendar, Wrench, MapPin, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";

const statCards = [
  {
    icon: Award,
    value: `${businessConfig.yearsOfExperience} Years`,
    label: "16 Years of Experience",
  },
  {
    icon: Calendar,
    value: `Since ${businessConfig.establishedYear}`,
    label: "Established Since 2012",
  },
  {
    icon: Wrench,
    value: "4 Services",
    label: "4 Core Services",
  },
  {
    icon: MapPin,
    value: "15 Locations",
    label: "15 Service Locations",
  },
];

export function AboutSection({ showPageLink = true }: { showPageLink?: boolean }) {
  return (
    <section id="about-us" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FB] shadow-md">
              <Image
                src="/images/about-craftsmanship.webp"
                alt="Experienced technician aligning ceramic wall tiles with a spirit level during bathroom renovation"
                width={960}
                height={720}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-slate-200 bg-[#0B1F3A] px-5 py-3.5 text-white flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold">
                  {businessConfig.companyName}
                </span>
                <span className="text-xs font-medium text-cyan-300">
                  Miyapur, Hyderabad &bull; Est. {businessConfig.establishedYear}
                </span>
              </div>
            </div>
          </div>

          {/* Content & 4 Stat Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
                About Us
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Experienced Professionals You Can Trust
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#4B5563]">
              <p>
                {businessConfig.companyName} is a professional plumbing and
                bathroom renovation service provider based in Miyapur, Hyderabad.
                Established in {businessConfig.establishedYear}, we bring{" "}
                {businessConfig.yearsOfExperience} years of professional
                experience in plumbing, bathroom renovation, water meter work
                and grouting solutions.
              </p>
              <p>
                We focus on quality workmanship, attention to detail and
                practical solutions for residential and commercial properties.
                From everyday plumbing repairs to complete bathroom
                transformations, our goal is to deliver reliable and
                professional service.
              </p>
            </div>

            {/* 4 Professional Information Cards */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-4 transition hover:border-[#1463DF]/40 hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1463DF]/10 text-[#1463DF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-bold text-[#0B1F3A]">
                          {card.label}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {showPageLink && (
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1463DF] hover:text-[#0B1F3A] transition"
                >
                  <span>Read more about our work &amp; standards</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
