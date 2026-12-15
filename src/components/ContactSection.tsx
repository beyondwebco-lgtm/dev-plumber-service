import Link from "next/link";
import {
  MapPin,
  Phone,
  Navigation,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  businessConfig,
  getMapsEmbedUrl,
  getMapsSearchUrl,
  getTelHref,
  getWhatsAppHref,
  isEmailConfigured,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from "@/config/business";
import { locationsData } from "@/data/locations";
import { ServiceEnquiryForm } from "./ServiceEnquiryForm";

interface ContactSectionProps {
  defaultService?: string;
  defaultLocation?: string;
}

export function ContactSection({
  defaultService,
  defaultLocation,
}: ContactSectionProps) {
  const telHref = getTelHref();
  const phoneReady = isPhoneConfigured();
  const waReady = isWhatsAppConfigured();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to request a waterproofing site inspection.`
  );
  const emailReady = isEmailConfigured();
  const mapsUrl = getMapsSearchUrl();
  const mapsEmbedUrl = getMapsEmbedUrl();

  return (
    <section
      id="contact-us"
      className="py-16 sm:py-20 bg-[#F4F7FA] border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#145DE0]">
            Contact Us
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#071C35]">
            Schedule a Waterproofing Inspection or Request a Quote
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Contact {businessConfig.companyName} in Miyapur, Hyderabad to
            discuss terrace, roof, bathroom, wall seepage, tank, or grouting
            requirements.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Brand Info, Action Buttons, Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071C35] text-[#00B8D9]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#071C35]">
                    {businessConfig.companyName}
                  </h3>
                  <p className="text-xs font-medium text-[#145DE0]">
                    {businessConfig.brandSubtitle} &bull; Est.{" "}
                    {businessConfig.establishedYear} ({businessConfig.yearsOfExperience}{" "}
                    Years)
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Official Business Entity: {businessConfig.legalName}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#111827] border-t border-slate-100 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#145DE0]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#071C35]">Address</p>
                    <p className="text-[#4B5563]">{businessConfig.address.full}</p>
                  </div>
                </div>

                {businessConfig.businessHours.trim() && (
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#145DE0]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#071C35]">
                        Business Hours
                      </p>
                      <p className="text-[#4B5563]">
                        {businessConfig.businessHours}
                      </p>
                    </div>
                  </div>
                )}

                {emailReady && (
                  <p className="text-sm text-[#4B5563] pl-8">
                    Email:{" "}
                    <a
                      href={`mailto:${businessConfig.email}`}
                      className="font-medium text-[#145DE0] hover:underline"
                    >
                      {businessConfig.email}
                    </a>
                  </p>
                )}

                <div className="pt-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#071C35]">
                    Service Areas ({locationsData.length} Hyderabad Locations)
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {locationsData.map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/service-areas/${loc.slug}`}
                        className="rounded-md bg-[#F4F7FA] px-2 py-1 text-[11px] font-medium text-[#071C35] hover:bg-[#145DE0] hover:text-white transition"
                      >
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {phoneReady && telHref ? (
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#071C35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#145DE0]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{businessConfig.phoneDisplay || "Call Now"}</span>
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600"
                  >
                    <Phone className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>Phone pending setup</span>
                  </span>
                )}

                {waReady && waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#071C35] transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                ) : (
                  <a
                    href="#contact-enquiry-form"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#071C35] transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Form</span>
                  </a>
                )}
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#145DE0]/30 bg-[#F4F7FA] px-4 py-2.5 text-sm font-semibold text-[#145DE0] transition hover:bg-[#145DE0] hover:text-white"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <iframe
                title={`Google Map location for ${businessConfig.companyName}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 sm:h-80 w-full border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-[#F4F7FA] px-4 py-2.5 text-xs text-[#4B5563]">
                <span className="font-medium text-[#071C35]">
                  Pin: {businessConfig.geo.dms}
                </span>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#145DE0] hover:underline"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Waterproofing Enquiry Form */}
          <div id="contact-enquiry-form" className="lg:col-span-7">
            <ServiceEnquiryForm
              id="contact-page-enquiry-form"
              defaultService={defaultService}
              defaultLocation={defaultLocation}
              heading="Request a Waterproofing Quote"
              subheading="Share your property details and leakage symptoms to prepare an immediate WhatsApp enquiry."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
