import {
  Search,
  ClipboardCheck,
  Sparkles,
  PaintRoller,
  ShieldCheck,
} from "lucide-react";
import { waterproofingProcessSteps } from "@/data/waterproofingExtra";

const stepIcons = [Search, ClipboardCheck, Sparkles, PaintRoller, ShieldCheck];

export function HowItWorksSection() {
  return (
    <section
      id="our-process"
      className="py-16 sm:py-20 bg-[#071C35] bg-navy-grid text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00B8D9]">
            Our Waterproofing Process
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Professional Protection in Five Simple Steps
          </h2>
          <p className="mt-3 text-base text-slate-300">
            A disciplined inspection, preparation, and application workflow
            designed to address water penetration at its source.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop horizontal connecting timeline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#00B8D9]/30 via-[#145DE0] to-[#00B8D9]/30"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {waterproofingProcessSteps.map((item, idx) => {
              const Icon = stepIcons[idx] || ShieldCheck;
              return (
                <div
                  key={item.stepNumber}
                  className="relative rounded-2xl border border-white/10 bg-[#0F2B4E]/85 p-5 backdrop-blur-xs transition hover:border-[#00B8D9]/50"
                >
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-[#145DE0] text-white shadow-md ring-4 ring-[#071C35]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#00B8D9]">
                      {item.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
