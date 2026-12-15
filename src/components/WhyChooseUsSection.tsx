import {
  UserCheck,
  Hammer,
  FileText,
  ScanSearch,
  HeartHandshake,
  MapPinned,
} from "lucide-react";

const reasons = [
  {
    icon: UserCheck,
    title: "Experienced Professionals",
    description:
      "Backed by 16 years of hands-on plumbing, tiling, and bathroom renovation expertise since 2012.",
  },
  {
    icon: Hammer,
    title: "Quality Workmanship",
    description:
      "Clean pipe routing, level tile alignment, and properly sealed joints built for dependable everyday use.",
  },
  {
    icon: FileText,
    title: "Transparent Quotations",
    description:
      "Clear scope discussion and straightforward estimates based on your specific requirement before work starts.",
  },
  {
    icon: ScanSearch,
    title: "Attention to Detail",
    description:
      "Careful focus on floor slope, fixture alignment, joint finishing, and clean post-work site handover.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    description:
      "Practical recommendations tailored to your home or commercial property without unnecessary upselling.",
  },
  {
    icon: MapPinned,
    title: "Convenient Local Service",
    description:
      "Based in Miyapur (500049) and serving 15 residential and commercial neighbourhoods across Hyderabad.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
            Why Choose Us
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Quality Work. Professional Service.
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Dependable workmanship and honest communication for every plumbing,
            water meter, tiling, and grouting job.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#1463DF]/40 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7FB] text-[#1463DF] border border-slate-200/70">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">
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
