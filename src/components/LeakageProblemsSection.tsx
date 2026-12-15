import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { leakageProblems } from "@/data/waterproofingExtra";

export function LeakageProblemsSection() {
  return (
    <section className="cv-auto py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
              Common Leakage Symptoms
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
              Is Water Damage Affecting Your Property?
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Early inspection helps stop water penetration before moisture
              spreads deeper into concrete slabs, plaster, and interior
              finishes.
            </p>
          </div>
          <a
            href="#quick-enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#145DE0] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F4BB8] shrink-0"
          >
            <span>Get Your Leakage Problem Inspected</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leakageProblems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] transition hover:-translate-y-0.5 hover:border-[#145DE0]/40 hover:bg-white hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={640}
                  height={480}
                  unoptimized
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#071C35]/85 text-[#00B8D9]">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-base font-bold text-[#071C35]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={`/waterproofing/${item.relatedServiceSlug}`}
                  prefetch={false}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#145DE0] hover:text-[#071C35]"
                >
                  <span>View matching treatment</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
