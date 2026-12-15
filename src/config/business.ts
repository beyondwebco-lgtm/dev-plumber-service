export interface SocialLinks {
  facebook: string;
  instagram: string;
  googleBusinessProfile: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  googleReviewUrl?: string;
}

export interface BusinessConfig {
  companyName: string;
  shortName: string;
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
  /**
   * Configure the official business phone number (e.g. "+919XXXXXXXXX")
   * and display format before publishing. Left blank until confirmed by the owner.
   */
  phone: string;
  phoneDisplay: string;
  /**
   * Configure the WhatsApp number in international format without "+" or spaces
   * (e.g. "919XXXXXXXXX") before publishing.
   */
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  socialLinks: SocialLinks;
  /**
   * Set NEXT_PUBLIC_SITE_URL in Vercel or update this canonical domain before production.
   */
  siteUrl: string;
  /**
   * Toggle sub-service visibility once confirmed with the business owner.
   */
  disabledSubServices: string[];
  /**
   * Genuine customer reviews only. Section remains hidden while empty.
   */
  reviews: CustomerReview[];
}

export const businessConfig: BusinessConfig = {
  companyName: "Dev Plumbing and Tiles Work",
  shortName: "Dev Plumbing",
  establishedYear: 2012,
  yearsOfExperience: 16,
  category: "Plumbing, Bathroom Renovation, Water Meter Work and Grouting Services",
  address: {
    locality: "Miyapur",
    street: "Kalapuram Basti",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500049",
    country: "IN",
    full: "Miyapur, Kalapuram Basti, Hyderabad, Telangana – 500049",
    footerShort: "Miyapur, Kalapuram Basti, Hyderabad – 500049",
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
  socialLinks: {
    facebook: "",
    instagram: "",
    googleBusinessProfile: "",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://devplumbingandtileswork.vercel.app",
  disabledSubServices: [],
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
  service: string;
  location: string;
  requirement: string;
}): string {
  return [
    `Hello ${businessConfig.companyName},`,
    "",
    "I would like to book / enquire about a service:",
    `*Name:* ${payload.name.trim()}`,
    `*Mobile:* ${payload.mobile.trim()}`,
    `*Service:* ${payload.service.trim()}`,
    `*Location:* ${payload.location.trim()}`,
    `*Requirement:* ${payload.requirement.trim()}`,
  ].join("\n");
}
