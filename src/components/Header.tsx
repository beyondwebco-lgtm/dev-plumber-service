"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ClipboardCheck, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { serviceNavItems } from "@/data/constants";
import {
  businessConfig,
  getTelHref,
  getWhatsAppHref,
} from "@/config/business";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Waterproofing Services", href: "/waterproofing-services", hasDropdown: true },
  { label: "Our Process", href: "/our-process" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerPathname, setDrawerPathname] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const drawerOpen = drawerPathname === pathname;
  const telHref = getTelHref();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to request a waterproofing site inspection.`
  );

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/waterproofing-services") {
      return (
        pathname === "/waterproofing-services" ||
        pathname.startsWith("/waterproofing/")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            prefetch={false}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#145DE0]"
          >
            <Logo variant="dark" />
          </Link>

          {/* Single-line Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={link.href}
                        prefetch={false}
                        className={`whitespace-nowrap text-[13px] xl:text-sm font-medium transition-colors py-2 border-b-2 ${
                          active
                            ? "text-[#145DE0] border-[#145DE0]"
                            : "text-[#111827] border-transparent hover:text-[#145DE0]"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((o) => !o)}
                        aria-expanded={dropdownOpen}
                        aria-label="Toggle waterproofing services menu"
                        className="p-0.5 text-[#4B5563] hover:text-[#145DE0] cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Services Dropdown Panel */}
                    <div
                      className={`absolute left-0 top-full pt-2 w-[320px] transition duration-150 ${
                        dropdownOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto visible"
                          : "opacity-0 -translate-y-1 pointer-events-none invisible"
                      }`}
                    >
                      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                        <div className="px-3 py-2 border-b border-slate-100 mb-1 flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#145DE0]">
                            Specialized Treatments
                          </span>
                          <Link
                            href="/waterproofing-services"
                            prefetch={false}
                            onClick={() => setDropdownOpen(false)}
                            className="text-xs font-semibold text-[#071C35] hover:text-[#145DE0]"
                          >
                            View All &rarr;
                          </Link>
                        </div>
                        <div className="grid grid-cols-1 max-h-[65vh] overflow-y-auto">
                          {serviceNavItems.map((svc) => (
                            <Link
                              key={svc.slug}
                              href={`/waterproofing/${svc.slug}`}
                              prefetch={false}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#111827] hover:bg-[#F4F7FA] hover:text-[#145DE0] transition"
                            >
                              <span>{svc.title}</span>
                              <span className="text-[10px] font-bold text-[#00B8D9]">
                                {svc.number}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className={`whitespace-nowrap text-[13px] xl:text-sm font-medium transition-colors py-2 border-b-2 ${
                    active
                      ? "text-[#145DE0] border-[#145DE0]"
                      : "text-[#111827] border-transparent hover:text-[#145DE0]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={pathname === "/" ? "#quick-enquiry" : "/#quick-enquiry"}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#145DE0] px-3.5 xl:px-4 py-2.5 text-xs xl:text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F4BB8] active:scale-[0.99]"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Request Site Inspection</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerPathname(pathname)}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-[#071C35] hover:bg-slate-100"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 overflow-hidden lg:hidden transition-[opacity,visibility] duration-200 ${
          drawerOpen
            ? "pointer-events-auto opacity-100 visible"
            : "pointer-events-none opacity-0 invisible"
        }`}
      >
        <div
          className="fixed inset-0 bg-[#071C35]/65 backdrop-blur-xs"
          onClick={() => setDrawerPathname(null)}
          aria-hidden="true"
        />
        <div
          className={`fixed top-0 right-0 h-full w-80 max-w-[86vw] bg-white shadow-2xl flex flex-col transition-transform duration-250 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
            <Logo variant="dark" compact />
            <button
              type="button"
              onClick={() => setDrawerPathname(null)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-[#071C35]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile Menu Links"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-1"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);

              if (link.hasDropdown) {
                return (
                  <div key={link.href} className="space-y-1">
                    <div className="flex items-center justify-between rounded-lg">
                      <Link
                        href={link.href}
                        prefetch={false}
                        onClick={() => setDrawerPathname(null)}
                        className={`flex-1 rounded-lg px-4 py-3 text-base font-medium ${
                          active
                            ? "bg-[#F4F7FA] text-[#145DE0]"
                            : "text-[#111827] hover:bg-slate-50"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((s) => !s)}
                        aria-expanded={mobileServicesOpen}
                        aria-label="Expand waterproofing services list"
                        className="p-3 text-slate-600 hover:text-[#145DE0]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="ml-4 pl-3 border-l-2 border-[#00B8D9]/40 space-y-0.5 py-1">
                        {serviceNavItems.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/waterproofing/${svc.slug}`}
                            prefetch={false}
                            onClick={() => setDrawerPathname(null)}
                            className="block rounded-md px-3 py-2 text-sm text-[#4B5563] hover:bg-[#F4F7FA] hover:text-[#145DE0]"
                          >
                            {svc.shortTitle}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  onClick={() => setDrawerPathname(null)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition ${
                    active
                      ? "bg-[#F4F7FA] text-[#145DE0]"
                      : "text-[#111827] hover:bg-slate-50"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#145DE0]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-slate-200 p-4 space-y-2.5 bg-[#F4F7FA]">
            <Link
              href={pathname === "/" ? "#quick-enquiry" : "/#quick-enquiry"}
              onClick={() => setDrawerPathname(null)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#145DE0] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F4BB8]"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Request Site Inspection</span>
            </Link>

            <div className="grid grid-cols-2 gap-2">
              {telHref ? (
                <a
                  href={telHref}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#071C35]"
                >
                  <Phone className="h-4 w-4 text-[#145DE0]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  onClick={() => setDrawerPathname(null)}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#071C35]"
                >
                  <Phone className="h-4 w-4 text-[#145DE0]" aria-hidden="true" />
                  <span>Contact</span>
                </Link>
              )}

              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-bold text-[#071C35]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="/#quick-enquiry"
                  onClick={() => setDrawerPathname(null)}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-bold text-[#071C35]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
