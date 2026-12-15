import { PhoneCall, ClipboardList, Calculator, CheckSquare } from "lucide-react";

const steps = [
  {
    step: "Step 01",
    icon: PhoneCall,
    title: "Contact Us",
    description:
      "Call or send your service requirement through WhatsApp.",
  },
  {
    step: "Step 02",
    icon: ClipboardList,
    title: "Requirement Assessment",
    description:
      "Discuss the issue and understand the required work.",
  },
  {
    step: "Step 03",
    icon: Calculator,
    title: "Get a Quotation",
    description:
      "Receive an estimate based on the service requirements.",
  },
  {
    step: "Step 04",
    icon: CheckSquare,
    title: "Professional Service",
    description:
      "The required plumbing or renovation work is carried out.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#0B1F3A] bg-navy-grid text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#06B6D4]">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            A Clear, Simple Process From Enquiry to Completion
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Four straightforward steps to get your plumbing, water meter,
            bathroom renovation, or grouting requirement handled professionally.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop horizontal connecting timeline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#06B6D4]/30 via-[#1463DF] to-[#06B6D4]/30"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-white/10 bg-[#132C4E]/80 p-6 backdrop-blur-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1463DF] text-white shadow-md ring-4 ring-[#0B1F3A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#06B6D4]">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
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
