"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { quickEnquiryServiceOptions } from "@/data/services";
import { locationNames } from "@/data/locations";
import {
  formatWhatsAppEnquiryMessage,
  getWhatsAppHref,
  isWhatsAppConfigured,
} from "@/config/business";

interface ServiceEnquiryFormProps {
  id?: string;
  compact?: boolean;
  defaultService?: string;
  defaultLocation?: string;
  heading?: string;
  subheading?: string;
}

interface FormErrors {
  name?: string;
  mobile?: string;
  service?: string;
  location?: string;
  requirement?: string;
}

function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    const ten = digits.slice(1);
    return /^[6-9]\d{9}$/.test(ten) ? ten : null;
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    const ten = digits.slice(2);
    return /^[6-9]\d{9}$/.test(ten) ? ten : null;
  }
  return null;
}

export function ServiceEnquiryForm({
  id = "quick-enquiry-form",
  compact = false,
  defaultService = "",
  defaultLocation = "",
  heading,
  subheading,
}: ServiceEnquiryFormProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState(defaultService);
  const [location, setLocation] = useState(defaultLocation);
  const [requirement, setRequirement] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappReady = isWhatsAppConfigured();

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!normalizeIndianMobile(mobile)) {
      next.mobile =
        "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }
    if (!service) {
      next.service = "Please select a service.";
    }
    if (!location) {
      next.location = "Please select your Hyderabad location.";
    }
    if (requirement.trim().length < 6) {
      next.requirement = "Please briefly describe your requirement.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const normalizedMobile = normalizeIndianMobile(mobile) || mobile.trim();
    const formatted = formatWhatsAppEnquiryMessage({
      name,
      mobile: `+91 ${normalizedMobile}`,
      service,
      location,
      requirement,
    });

    const href = getWhatsAppHref(formatted);
    setSubmittedMessage(formatted);
    setSubmittedHref(href);
    setCopied(false);

    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200/90">
      {(heading || subheading) && (
        <div className="mb-6">
          {heading && (
            <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="mt-1.5 text-sm text-[#4B5563]">{subheading}</p>
          )}
        </div>
      )}

      <form id={id} onSubmit={handleSubmit} noValidate className="space-y-4">
        <div
          className={`grid grid-cols-1 gap-4 ${
            compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"
          }`}
        >
          {/* Customer Name */}
          <div>
            <label
              htmlFor={`${id}-name`}
              className="block text-sm font-medium text-[#111827] mb-1.5"
            >
              Customer Name <span className="text-red-600">*</span>
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${id}-name-err` : undefined}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#1463DF] focus:outline-none"
            />
            {errors.name && (
              <p
                id={`${id}-name-err`}
                className="mt-1 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor={`${id}-mobile`}
              className="block text-sm font-medium text-[#111827] mb-1.5"
            >
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              id={`${id}-mobile`}
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="10-digit Indian mobile"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                if (errors.mobile) setErrors({ ...errors, mobile: undefined });
              }}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? `${id}-mobile-err` : undefined}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#1463DF] focus:outline-none"
            />
            {errors.mobile && (
              <p
                id={`${id}-mobile-err`}
                className="mt-1 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>

          {/* Select Service */}
          <div>
            <label
              htmlFor={`${id}-service`}
              className="block text-sm font-medium text-[#111827] mb-1.5"
            >
              Select Service <span className="text-red-600">*</span>
            </label>
            <select
              id={`${id}-service`}
              name="service"
              value={service}
              onChange={(e) => {
                setService(e.target.value);
                if (errors.service) setErrors({ ...errors, service: undefined });
              }}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? `${id}-service-err` : undefined}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1463DF] focus:outline-none"
            >
              <option value="">Choose a service</option>
              {quickEnquiryServiceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p
                id={`${id}-service-err`}
                className="mt-1 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.service}</span>
              </p>
            )}
          </div>

          {/* Select Location */}
          <div>
            <label
              htmlFor={`${id}-location`}
              className="block text-sm font-medium text-[#111827] mb-1.5"
            >
              Select Location <span className="text-red-600">*</span>
            </label>
            <select
              id={`${id}-location`}
              name="location"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (errors.location) setErrors({ ...errors, location: undefined });
              }}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? `${id}-loc-err` : undefined}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1463DF] focus:outline-none"
            >
              <option value="">Choose your area</option>
              {locationNames.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
              <option value="Other Area in Hyderabad">
                Other Area in Hyderabad
              </option>
            </select>
            {errors.location && (
              <p
                id={`${id}-loc-err`}
                className="mt-1 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.location}</span>
              </p>
            )}
          </div>
        </div>

        {/* Describe Requirement + Submit */}
        <div
          className={`grid grid-cols-1 gap-4 ${
            compact ? "lg:grid-cols-[1fr_auto] lg:items-start" : ""
          }`}
        >
          <div>
            <label
              htmlFor={`${id}-requirement`}
              className="block text-sm font-medium text-[#111827] mb-1.5"
            >
              Describe Your Requirement <span className="text-red-600">*</span>
            </label>
            <textarea
              id={`${id}-requirement`}
              name="requirement"
              rows={compact ? 2 : 3}
              placeholder="Briefly explain the plumbing issue, bathroom work, water meter need, or tile grouting requirement..."
              value={requirement}
              onChange={(e) => {
                setRequirement(e.target.value);
                if (errors.requirement)
                  setErrors({ ...errors, requirement: undefined });
              }}
              aria-invalid={Boolean(errors.requirement)}
              aria-describedby={
                errors.requirement ? `${id}-req-err` : undefined
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#1463DF] focus:outline-none"
            />
            {errors.requirement && (
              <p
                id={`${id}-req-err`}
                className="mt-1 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.requirement}</span>
              </p>
            )}
          </div>

          <div className={compact ? "lg:pt-7" : ""}>
            <button
              type="submit"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-bold text-[#0B1F3A] shadow-sm transition hover:bg-[#1DA851] hover:text-white cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Send Enquiry on WhatsApp</span>
            </button>
          </div>
        </div>
      </form>

      {/* Post-submission message preview / WhatsApp link */}
      {submittedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-[#111827]"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#0B1F3A]">
                  {whatsappReady
                    ? "Your WhatsApp enquiry message is ready"
                    : "Enquiry details formatted — business WhatsApp number pending setup"}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {whatsappReady
                    ? "If WhatsApp did not open automatically, click the button below."
                    : "Once the official WhatsApp number is configured in business settings, this button redirects directly to WhatsApp."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {submittedHref && (
                <a
                  href={submittedHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#0B1F3A] hover:bg-[#1DA851] hover:text-white"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-white/90 p-3 text-xs text-slate-700 border border-emerald-100 font-sans">
            {submittedMessage}
          </pre>
        </div>
      )}
    </div>
  );
}
