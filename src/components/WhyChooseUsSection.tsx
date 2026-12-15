import {
  Award,
  ShieldCheck,
  Target,
  Hammer,
  Briefcase,
  ScanSearch,
  FileText,
  MapPinned,
} from "lucide-react";
import { whyChooseFeatures } from "@/data/waterproofingExtra";

const icons = [
  Award,
  ShieldCheck,
  Target,
  Hammer,
  Briefcase,
  ScanSearch,
  FileText,
  MapPinned,
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
            Why Choose ARYAN Waterproofing?
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
            Focused Waterproofing Expertise You Can Rely On
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Sixteen years of field experience protecting residential and
            commercial buildings across Hyderabad since 2012.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseFeatures.map((item, idx) => {
            const Icon = icons[idx] || ShieldCheck;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#145DE0]/40 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#145DE0] border border-slate-200/80 shadow-xs">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#071C35]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
