import Image from "next/image";
import { Building2 } from "lucide-react";
import { propertiesWeServe } from "@/data/waterproofingExtra";

export function PropertiesServedSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#F4F7FA] border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
            Properties We Serve
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
            Waterproofing for Residential &amp; Commercial Properties
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Tailored water leakage control and surface protection across homes,
            apartment communities, and commercial structures.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {propertiesWeServe.map((prop) => (
            <article
              key={prop.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={prop.image}
                  alt={prop.alt}
                  width={960}
                  height={720}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#071C35]/90 text-[#00B8D9] backdrop-blur-xs">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold text-[#071C35]">
                  {prop.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4B5563]">
                  {prop.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
