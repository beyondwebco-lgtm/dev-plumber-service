import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  businessConfig,
  getMapsSearchUrl,
  getTelHref,
  getWhatsAppHref,
  isEmailConfigured,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from "@/config/business";

const footerServices = [
  { label: "Terrace Waterproofing", href: "/waterproofing/terrace-waterproofing" },
  { label: "Roof Waterproofing", href: "/waterproofing/roof-waterproofing" },
  { label: "Bathroom Waterproofing", href: "/waterproofing/bathroom-waterproofing" },
  { label: "Wall Seepage Treatment", href: "/waterproofing/wall-seepage-treatment" },
  { label: "Water Tank Waterproofing", href: "/waterproofing/water-tank-waterproofing" },
  { label: "Chemical Grouting", href: "/waterproofing/chemical-grouting" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/our-process" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const telHref = getTelHref();
  const phoneReady = isPhoneConfigured();
  const waReady = isWhatsAppConfigured();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to enquire about waterproofing services.`
  );
  const emailReady = isEmailConfigured();
  const mapsUrl = getMapsSearchUrl();

  return (
    <footer className="bg-[#071C35] text-white border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm font-semibold text-white">
              {businessConfig.companyName}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Professional waterproofing and water leakage treatment services
              since {businessConfig.establishedYear}.
            </p>
            <div className="inline-flex flex-wrap gap-2 pt-1">
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-[#00B8D9]">
                Established {businessConfig.establishedYear}
              </span>
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-[#00B8D9]">
                {businessConfig.yearsOfExperience} Years Experience
              </span>
            </div>
          </div>

          {/* Column 2: Waterproofing Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#00B8D9]">
              Waterproofing Services
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    prefetch={false}
                    className="inline-block py-1 text-slate-300 transition hover:text-white"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#00B8D9]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="inline-block py-1 text-slate-300 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#00B8D9]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8D9]"
                  aria-hidden="true"
                />
                <span>{businessConfig.address.footerShort}</span>
              </li>

              {phoneReady && telHref && (
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#00B8D9]"
                    aria-hidden="true"
                  />
                  <a href={telHref} className="hover:text-white transition">
                    {businessConfig.phoneDisplay || businessConfig.phone}
                  </a>
                </li>
              )}

              {waReady && waHref && (
                <li className="flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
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
                    className="h-4 w-4 shrink-0 text-[#00B8D9]"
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
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00B8D9] hover:text-cyan-200 transition"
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
                prefetch={false}
                className="inline-block py-1 hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                prefetch={false}
                className="inline-block py-1 hover:text-white transition"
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
