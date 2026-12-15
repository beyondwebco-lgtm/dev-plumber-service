import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig, getWhatsAppHref } from "@/config/business";

export function FinalCtaSection() {
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to schedule a waterproofing site inspection and get a quote.`
  );

  return (
    <section className="cv-auto relative overflow-hidden bg-[#071C35] py-16 sm:py-20 text-white">
      {/* Background Waterproofing Image with Deep Navy Overlay */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/images/final-cta-bg.webp"
          alt=""
          width={960}
          height={540}
          unoptimized
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#071C35]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#00B8D9]">
          {businessConfig.tagline}
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Don&rsquo;t Wait Until Water Damage Gets Worse.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
          Protect your property from water leakage, seepage and dampness with
          professional waterproofing solutions.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/#quick-enquiry"
            prefetch={false}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#145DE0] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition hover:bg-[#0F4BB8]"
          >
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            <span>Request Site Inspection</span>
          </Link>

          <Link
            href="/contact"
            prefetch={false}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071C35] shadow-md transition hover:bg-[#F4F7FA]"
          >
            <span>Get a Waterproofing Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-[#071C35] shadow-md transition hover:bg-[#1DA851] hover:text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp Us</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
