export interface SocialLinks {
  facebook: string;
  instagram: string;
  googleBusinessProfile: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  googleReviewUrl?: string;
}

export interface BusinessConfig {
  /**
   * Proposed customer-facing brand (subject to business owner confirmation).
   */
  companyName: string;
  /**
   * Official registered business name preserved for accurate identification.
   */
  legalName: string;
  brandSubtitle: string;
  tagline: string;
  establishedYear: number;
  yearsOfExperience: number;
  category: string;
  address: {
    locality: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
    footerShort: string;
  };
  geo: {
    latitude: number;
    longitude: number;
    dms: string;
  };
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  businessHours: string;
  socialLinks: SocialLinks;
  siteUrl: string;
  /**
   * Toggle proposed services or property categories before publishing.
   */
  disabledServices: string[];
  disabledProperties: string[];
  /**
   * Genuine verified customer reviews only. Section remains hidden while empty.
   */
  reviews: CustomerReview[];
}

export const businessConfig: BusinessConfig = {
  companyName: "ARYAN Waterproofing Solutions",
  legalName: "ARYAN Waterproofing Solutions",
  brandSubtitle: "Professional Waterproofing Specialists",
  tagline: "Stop Leakage. Protect Your Property.",
  establishedYear: 2012,
  yearsOfExperience: 16,
  category: "Waterproofing and Water Leakage Treatment Services",
  address: {
    locality: "Miyapur",
    street: "Kalapuram Basti",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500049",
    country: "IN",
    full: "Miyapur, Kalapuram Basti, Hyderabad, Telangana – 500049, India.",
    footerShort: "Miyapur, Kalapuram Basti, Hyderabad – 500049.",
  },
  geo: {
    latitude: 17.499278,
    longitude: 78.36475,
    dms: "17°29'57.4\"N 78°21'53.1\"E",
  },
  phone: "+919949335076",
  phoneDisplay: "+91 99493 35076",
  whatsappNumber: "919949335076",
  whatsappDisplay: "+91 99493 35076",
  email: "",
  businessHours: "",
  socialLinks: {
    facebook: "",
    instagram: "",
    googleBusinessProfile: "",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://aryanwaterproofingsolutions.vercel.app",
  disabledServices: [],
  disabledProperties: [],
  reviews: [],
};

export function isPhoneConfigured(): boolean {
  return businessConfig.phone.trim().length > 0;
}

export function isWhatsAppConfigured(): boolean {
  return businessConfig.whatsappNumber.replace(/\D/g, "").length >= 10;
}

export function isEmailConfigured(): boolean {
  return businessConfig.email.trim().length > 0;
}

export function getTelHref(): string | null {
  const cleaned = businessConfig.phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

export function getWhatsAppHref(message?: string): string | null {
  const digits = businessConfig.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getMapsSearchUrl(): string {
  const { latitude, longitude } = businessConfig.geo;
  return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
}

export function getMapsEmbedUrl(): string {
  const { latitude, longitude } = businessConfig.geo;
  return `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;
}

export function formatWhatsAppEnquiryMessage(payload: {
  name: string;
  mobile: string;
  location: string;
  propertyType: string;
  service: string;
  problem: string;
}): string {
  return [
    `Hello ${businessConfig.companyName},`,
    "",
    "I would like to request a waterproofing inspection / quote:",
    `*Full Name:* ${payload.name.trim()}`,
    `*Mobile Number:* ${payload.mobile.trim()}`,
    `*Property Location:* ${payload.location.trim()}`,
    `*Property Type:* ${payload.propertyType.trim()}`,
    `*Waterproofing Service:* ${payload.service.trim()}`,
    `*Leakage Problem:* ${payload.problem.trim()}`,
  ].join("\n");
}
