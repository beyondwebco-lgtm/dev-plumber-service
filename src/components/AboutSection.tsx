import Image from "next/image";
import Link from "next/link";
import { Award, Calendar, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";

const statCards = [
  {
    icon: Award,
    label: "16 Years of Experience",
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
    label: "Waterproofing Specialists",
  },
];

export function AboutSection({ showPageLink = true }: { showPageLink?: boolean }) {
  return (
    <section id="about-us" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Realistic Waterproofing Photograph */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-md">
              <Image
                src="/images/projects/project-terrace-coating-team.webp"
                alt="ARYAN Waterproofing Solutions specialists applying protective terrace waterproof coating"
                width={900}
                height={675}
                unoptimized
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-slate-200 bg-[#071C35] px-5 py-3.5 text-white flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold">
                  {businessConfig.companyName}
                </span>
                <span className="text-xs font-medium text-[#00B8D9]">
                  Miyapur, Hyderabad &bull; Since {businessConfig.establishedYear}
                </span>
              </div>
            </div>
          </div>

          {/* Content & 4 Premium Information Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
                About Us
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
                Protecting Buildings. Preventing Water Damage.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#4B5563]">
              <p>
                {businessConfig.companyName} is a professional waterproofing
                service provider based in Miyapur, Hyderabad.
              </p>
              <p>
                Established in {businessConfig.establishedYear}, we bring{" "}
                {businessConfig.yearsOfExperience} years of professional
                experience to waterproofing, water leakage treatment and
                moisture protection solutions.
              </p>
              <p>
                Our approach focuses on understanding the underlying causes of
                water penetration and recommending suitable waterproofing
                treatments based on the condition of each property.
              </p>
              <p>
                We are committed to professional workmanship, attention to
                detail and effective property protection for residential and
                commercial spaces.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4 transition hover:border-[#145DE0]/40 hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#145DE0]/10 text-[#145DE0]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="text-sm sm:text-base font-bold text-[#071C35]">
                        {card.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {showPageLink && (
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#145DE0] hover:text-[#071C35] transition"
                >
                  <span>Learn more about our waterproofing specialists</span>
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
