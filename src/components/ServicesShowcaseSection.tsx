import Image from "next/image";
import Link from "next/link";
import {
  Sun,
  Layers,
  Droplets,
  Shield,
  Database,
  Umbrella,
  ArrowDownToLine,
  Syringe,
  Grid2x2Check,
  Wrench,
  ArrowRight,
  Check,
} from "lucide-react";
import {
  waterproofingServices,
  type ServiceIconKey,
} from "@/data/services";
import { businessConfig, getWhatsAppHref } from "@/config/business";

const iconMap: Record<ServiceIconKey, typeof Shield> = {
  sun: Sun,
  layers: Layers,
  droplets: Droplets,
  shield: Shield,
  database: Database,
  umbrella: Umbrella,
  arrowDown: ArrowDownToLine,
  syringe: Syringe,
  grid: Grid2x2Check,
  wrench: Wrench,
};

export function ServicesShowcaseSection({
  showViewAllLink = true,
}: {
  showViewAllLink?: boolean;
}) {
  return (
    <section
      id="waterproofing-services"
      className="py-16 sm:py-20 bg-[#F4F7FA] border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Waterproofing Services
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
              Complete Waterproofing Solutions
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Professional protection against water leakage, seepage and
              moisture-related damage.
            </p>
          </div>
          {showViewAllLink && (
            <Link
              href="/waterproofing-services"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#145DE0] hover:text-[#071C35] transition shrink-0"
            >
              <span>View all waterproofing pages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {waterproofingServices.map((service) => {
            const Icon = iconMap[service.iconKey] || Shield;
            const waHref = getWhatsAppHref(
              `Hello ${businessConfig.companyName}, I would like to request a quote for ${service.title}.`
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
                    width={800}
                    height={600}
                    unoptimized
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[#071C35]/90 px-2.5 py-1 text-xs font-bold tracking-wider text-[#00B8D9] backdrop-blur-xs">
                    <span>{service.number}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4F7FA] text-[#145DE0] border border-slate-200">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-[#071C35]">
                      <Link
                        href={`/waterproofing/${service.slug}`}
                        prefetch={false}
                        className="hover:text-[#145DE0] transition"
                      >
                        {service.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-[#111827] flex-1">
                    {service.offerings.map((item) => (
                      <li key={item.id} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00B8D9]"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/waterproofing/${service.slug}`}
                      prefetch={false}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#071C35] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#145DE0]"
                    >
                      <span>
                        Learn More
                        <span className="sr-only"> about {service.title}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {waHref ? (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg border border-[#145DE0]/30 bg-[#F4F7FA] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#145DE0] transition hover:bg-[#145DE0] hover:text-white"
                      >
                        Request Quote
                      </a>
                    ) : (
                      <Link
                        href="/#quick-enquiry"
                        prefetch={false}
                        className="inline-flex items-center justify-center rounded-lg border border-[#145DE0]/30 bg-[#F4F7FA] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#145DE0] transition hover:bg-[#145DE0] hover:text-white"
                      >
                        Request Quote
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
