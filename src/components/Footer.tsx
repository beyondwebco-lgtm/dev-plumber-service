import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import {
  businessConfig,
  getMapsSearchUrl,
  getTelHref,
  getWhatsAppHref,
  isEmailConfigured,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from "@/config/business";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Works", href: "/our-works" },
  { label: "Contact Us", href: "/contact" },
];

const footerServices = [
  { label: "Plumbing", href: "/services/plumbing" },
  { label: "Bathroom Renovation", href: "/services/bathroom-renovation" },
  { label: "Water Meter Work", href: "/services/water-meter-work" },
  { label: "Grouting Work", href: "/services/grouting-work" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const telHref = getTelHref();
  const phoneReady = isPhoneConfigured();
  const waReady = isWhatsAppConfigured();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to enquire about a plumbing or renovation service.`
  );
  const emailReady = isEmailConfigured();
  const mapsUrl = getMapsSearchUrl();

  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company Information */}
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm font-semibold text-white">
              {businessConfig.companyName}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Professional plumbing and bathroom renovation services in
              Hyderabad since {businessConfig.establishedYear}.
            </p>
            <div className="inline-flex flex-wrap gap-2 pt-1">
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-cyan-200">
                Established {businessConfig.establishedYear}
              </span>
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-cyan-200">
                {businessConfig.yearsOfExperience} Years Experience
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/service-areas"
                  className="text-slate-300 transition hover:text-white"
                >
                  Service Areas (15 Locations)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]"
                  aria-hidden="true"
                />
                <span>{businessConfig.address.footerShort}</span>
              </li>

              {phoneReady && telHref && (
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#06B6D4]"
                    aria-hidden="true"
                  />
                  <a href={telHref} className="hover:text-white transition">
                    {businessConfig.phoneDisplay || businessConfig.phone}
                  </a>
                </li>
              )}

              {waReady && waHref && (
                <li className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    WhatsApp: {businessConfig.whatsappDisplay || businessConfig.phoneDisplay}
                  </a>
                </li>
              )}

              {emailReady && (
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#06B6D4]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="hover:text-white transition break-all"
                  >
                    {businessConfig.email}
                  </a>
                </li>
              )}

              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Credit Bar */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              &copy; {currentYear} {businessConfig.companyName}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-white transition"
              >
                Terms and Conditions
              </Link>
            </div>
          </div>

          <p className="text-slate-400">
            Designed &amp; Developed by{" "}
            <span className="font-medium text-slate-200">Beyond Webco</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
