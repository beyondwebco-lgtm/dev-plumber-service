import {
  MapPin,
  Phone,
  Navigation,
  Building2,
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
    `Hello ${businessConfig.companyName}, I would like to enquire about a plumbing or renovation service.`
  );
  const emailReady = isEmailConfigured();
  const mapsUrl = getMapsSearchUrl();
  const mapsEmbedUrl = getMapsEmbedUrl();

  return (
    <section
      id="contact-us"
      className="py-16 sm:py-20 bg-[#F4F7FB] border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
            Contact Us
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Need Professional Plumbing or Renovation Services?
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Reach out to {businessConfig.companyName} in Miyapur, Hyderabad to
            discuss your requirement and request an estimate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Business Details, Buttons, Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0B1F3A]">
                    {businessConfig.companyName}
                  </h3>
                  <p className="text-xs font-medium text-[#1463DF]">
                    Established {businessConfig.establishedYear} &bull;{" "}
                    {businessConfig.yearsOfExperience} Years Experience
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#111827] border-t border-slate-100 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1463DF]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Address</p>
                    <p className="text-[#4B5563]">{businessConfig.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1463DF]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Service Scope</p>
                    <p className="text-[#4B5563]">
                      Residential &amp; Commercial work across Miyapur and 14
                      surrounding areas
                    </p>
                  </div>
                </div>

                {emailReady && (
                  <p className="text-sm text-[#4B5563] pl-8">
                    Email:{" "}
                    <a
                      href={`mailto:${businessConfig.email}`}
                      className="font-medium text-[#1463DF] hover:underline"
                    >
                      {businessConfig.email}
                    </a>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {phoneReady && telHref ? (
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1463DF]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {businessConfig.phoneDisplay || "Call Now"}
                    </span>
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600 text-center"
                  >
                    <Phone className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                    <span>Phone number pending setup</span>
                  </span>
                )}

                {waReady && waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                ) : (
                  <a
                    href="#contact-enquiry-form"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#1DA851] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Enquiry Form</span>
                  </a>
                )}
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1463DF]/30 bg-[#F4F7FB] px-4 py-2.5 text-sm font-semibold text-[#1463DF] transition hover:bg-[#1463DF] hover:text-white"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Google Map Embed using exact business geo coordinates */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <iframe
                title={`Google Map location for ${businessConfig.companyName}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 sm:h-80 w-full border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-[#F4F7FB] px-4 py-2.5 text-xs text-[#4B5563]">
                <span className="font-medium text-[#0B1F3A]">
                  Pin: {businessConfig.geo.dms}
                </span>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1463DF] hover:underline"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Service Enquiry Form */}
          <div id="contact-enquiry-form" className="lg:col-span-7">
            <ServiceEnquiryForm
              id="contact-page-enquiry-form"
              defaultService={defaultService}
              defaultLocation={defaultLocation}
              heading="Send Your Service Requirement"
              subheading="Fill in your details and requirement below to prepare your WhatsApp enquiry."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
