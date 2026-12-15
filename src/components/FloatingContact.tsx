"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import {
  businessConfig,
  getTelHref,
  getWhatsAppHref,
} from "@/config/business";

export function FloatingContact() {
  const pathname = usePathname();
  const telHref = getTelHref();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to enquire about your plumbing or renovation services.`
  );
  const bookingHref = pathname === "/" ? "#quick-enquiry" : "/#quick-enquiry";

  return (
    <>
      {/* Desktop & Tablet Floating Buttons (bottom-right, clear of footer) */}
      <div
        aria-label="Quick Contact Actions"
        className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col gap-3"
      >
        {telHref ? (
          <a
            href={telHref}
            aria-label="Call Dev Plumbing and Tiles Work"
            title="Call Now"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-white shadow-lg ring-2 ring-white transition hover:bg-[#1463DF] hover:scale-105"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href="/contact"
            aria-label="Contact Dev Plumbing and Tiles Work"
            title="Contact Us"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-white shadow-lg ring-2 ring-white transition hover:bg-[#1463DF] hover:scale-105"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </Link>
        )}

        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Dev Plumbing and Tiles Work"
            title="WhatsApp Us"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition hover:bg-[#1DA851] hover:scale-105"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href={bookingHref}
            aria-label="WhatsApp Enquiry Form"
            title="Quick WhatsApp Enquiry"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#0B1F3A] shadow-lg ring-2 ring-white transition hover:bg-[#1DA851] hover:text-white hover:scale-105"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div
        role="region"
        aria-label="Mobile Quick Action Bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(11,31,58,0.08)]"
      >
        <div className="grid grid-cols-3 divide-x divide-slate-200">
          {telHref ? (
            <a
              href={telHref}
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#0B1F3A] active:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-[#1463DF]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#0B1F3A] active:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-[#1463DF]" aria-hidden="true" />
              <span>Call Now</span>
            </Link>
          )}

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#0B1F3A] active:bg-slate-100"
            >
              <MessageCircle
                className="h-4 w-4 text-[#1DA851]"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </a>
          ) : (
            <Link
              href={bookingHref}
              className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-[#0B1F3A] active:bg-slate-100"
            >
              <MessageCircle
                className="h-4 w-4 text-[#1DA851]"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </Link>
          )}

          <Link
            href={bookingHref}
            className="flex flex-col items-center justify-center gap-1 bg-[#1463DF] py-2.5 text-xs font-semibold text-white active:bg-[#0F51BA]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Service</span>
          </Link>
        </div>
      </div>
    </>
  );
}
