"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, ClipboardCheck } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  businessConfig,
  getTelHref,
  getWhatsAppHref,
} from "@/config/business";

export function FloatingContact() {
  const pathname = usePathname();
  const telHref = getTelHref();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to enquire about waterproofing services.`
  );
  const quoteHref = pathname === "/" ? "#quick-enquiry" : "/#quick-enquiry";

  return (
    <>
      {/* Desktop & Tablet Floating Buttons */}
      <div
        aria-label="Quick Contact Actions"
        className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col gap-3"
      >
        {telHref ? (
          <a
            href={telHref}
            aria-label={`Call ${businessConfig.companyName}`}
            title="Call Now"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#071C35] text-white shadow-lg ring-2 ring-white transition hover:bg-[#145DE0] hover:scale-105"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href="/contact"
            aria-label={`Contact ${businessConfig.companyName}`}
            title="Contact Us"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#071C35] text-white shadow-lg ring-2 ring-white transition hover:bg-[#145DE0] hover:scale-105"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </Link>
        )}

        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${businessConfig.companyName}`}
            title="WhatsApp Us"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition hover:bg-[#1DA851] hover:scale-105"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
        ) : (
          <Link
            href={quoteHref}
            aria-label="WhatsApp Waterproofing Enquiry"
            title="Quick WhatsApp Enquiry"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#071C35] shadow-lg ring-2 ring-white transition hover:bg-[#1DA851] hover:text-white hover:scale-105"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </Link>
        )}
      </div>

      {/* Fixed Mobile Bottom Action Bar */}
      <div
        role="region"
        aria-label="Mobile Quick Action Bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(7,28,53,0.1)]"
      >
        <div className="grid grid-cols-3 divide-x divide-slate-200">
          {telHref ? (
            <a
              href={telHref}
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#071C35] active:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-[#145DE0]" aria-hidden="true" />
              <span>Call</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#071C35] active:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-[#145DE0]" aria-hidden="true" />
              <span>Call</span>
            </Link>
          )}

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#071C35] active:bg-slate-100"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1DA851]" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <Link
              href={quoteHref}
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#071C35] active:bg-slate-100"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1DA851]" />
              <span>WhatsApp</span>
            </Link>
          )}

          <Link
            href={quoteHref}
            className="flex flex-col items-center justify-center gap-1 bg-[#145DE0] py-2.5 text-xs font-semibold text-white active:bg-[#0F4BB8]"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Get Quote</span>
          </Link>
        </div>
      </div>
    </>
  );
}
