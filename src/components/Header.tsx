"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarCheck, Phone, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import {
  businessConfig,
  getTelHref,
  getWhatsAppHref,
} from "@/config/business";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Works", href: "/our-works" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerPathname, setDrawerPathname] = useState<string | null>(null);
  const drawerOpen = drawerPathname === pathname;

  const telHref = getTelHref();
  const waHref = getWhatsAppHref(
    `Hello ${businessConfig.companyName}, I would like to enquire about a plumbing or renovation service.`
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
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#1463DF]"
            aria-label="Dev Plumbing and Tiles Work Home"
          >
            <Logo variant="dark" />
          </Link>

          {/* Desktop single-line navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap text-sm font-medium transition-colors py-1.5 border-b-2 ${
                    active
                      ? "text-[#1463DF] border-[#1463DF]"
                      : "text-[#111827] border-transparent hover:text-[#1463DF]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={pathname === "/" ? "#quick-enquiry" : "/#quick-enquiry"}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1463DF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F51BA] active:scale-[0.99]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book a Service</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerPathname(pathname)}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-[#0B1F3A] hover:bg-slate-100"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (outside sticky backdrop-blur header) */}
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
          className="fixed inset-0 bg-[#0B1F3A]/60 backdrop-blur-xs"
          onClick={() => setDrawerPathname(null)}
          aria-hidden="true"
        />
        <div
          className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-250 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <Logo variant="dark" />
            <button
              type="button"
              onClick={() => setDrawerPathname(null)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Menu Links" className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerPathname(null)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition ${
                    active
                      ? "bg-[#F4F7FB] text-[#1463DF]"
                      : "text-[#111827] hover:bg-slate-50"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#1463DF]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-slate-200 p-4 space-y-2.5 bg-[#F4F7FB]">
            <Link
              href={pathname === "/" ? "#quick-enquiry" : "/#quick-enquiry"}
              onClick={() => setDrawerPathname(null)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1463DF] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F51BA]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book a Service</span>
            </Link>

            <div className="grid grid-cols-2 gap-2">
              {telHref ? (
                <a
                  href={telHref}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#0B1F3A]"
                >
                  <Phone className="h-4 w-4 text-[#1463DF]" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  onClick={() => setDrawerPathname(null)}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#0B1F3A]"
                >
                  <Phone className="h-4 w-4 text-[#1463DF]" aria-hidden="true" />
                  <span>Contact</span>
                </Link>
              )}

              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="/#quick-enquiry"
                  onClick={() => setDrawerPathname(null)}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-[#0B1F3A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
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
