import { Layers, Info } from "lucide-react";
import { waterproofingTechnologies } from "@/data/waterproofingExtra";

export function TechnologiesSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#071C35] bg-navy-grid text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00B8D9]">
            Waterproofing Technologies
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Professional Waterproofing Methods
          </h2>
          <p className="mt-3 text-base text-slate-300">
            The appropriate waterproofing method depends on the property
            condition, surface type, and source of water penetration—assessed
            during site inspection before recommending any treatment.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {waterproofingTechnologies.map((tech) => (
            <article
              key={tech.id}
              className="rounded-2xl border border-white/10 bg-[#0F2B4E]/80 p-6 backdrop-blur-xs transition hover:border-[#00B8D9]/50"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#145DE0]/25 text-[#00B8D9]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-white">{tech.name}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {tech.summary}
              </p>
              <p className="mt-3 border-t border-white/10 pt-3 text-xs text-cyan-200">
                <span className="font-semibold text-white">Typical use: </span>
                {tech.bestSuitedFor}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-[#00B8D9]/30 bg-white/5 px-4 py-3 text-xs sm:text-sm text-slate-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8D9]" aria-hidden="true" />
          <p>
            Specific material specifications and treatment layers are confirmed
            with the property owner following a physical inspection of the
            affected surface.
          </p>
        </div>
      </div>
    </section>
  );
}
