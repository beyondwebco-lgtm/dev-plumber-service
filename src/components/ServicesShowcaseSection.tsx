import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { servicesData } from "@/data/services";
import { businessConfig, getWhatsAppHref } from "@/config/business";

export function ServicesShowcaseSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 bg-[#F4F7FB] border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
              Our Services
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Professional Solutions for Every Requirement
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Specialized plumbing, bathroom renovation, water meter, and tile
              grouting services tailored to residential and commercial properties.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463DF] hover:text-[#0B1F3A] transition shrink-0"
          >
            <span>Explore all service pages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {servicesData.map((service) => {
            const waHref = getWhatsAppHref(
              `Hello ${businessConfig.companyName}, I would like to enquire about ${service.title}.`
            );

            return (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={960}
                    height={720}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 rounded-lg bg-[#0B1F3A]/90 px-3 py-1 text-xs font-bold tracking-wider text-cyan-300 backdrop-blur-xs">
                    SERVICE {service.number}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[#1463DF] transition"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {service.shortDescription}
                  </p>

                  {/* Configurable Offerings List */}
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 pt-4">
                    {service.offerings.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start gap-2 text-sm text-[#111827]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1463DF]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {waHref ? (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#1DA851] hover:text-white"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Enquire Now</span>
                      </a>
                    ) : (
                      <Link
                        href="/#quick-enquiry"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#1463DF] px-4 py-2.5 text-sm font-semibold text-[#1463DF] transition hover:bg-[#1463DF] hover:text-white"
                      >
                        <span>Enquire Now</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
