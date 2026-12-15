import type { Metadata } from "next";
import { businessConfig, getMapsSearchUrl } from "@/config/business";

export function absoluteUrl(path = "/"): string {
  const base = businessConfig.siteUrl.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? base : `${base}${cleanPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/hero-terrace.webp",
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(ogImage);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: businessConfig.companyName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: `${businessConfig.companyName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function getLocalBusinessJsonLd() {
  const sameAs = [
    businessConfig.socialLinks.facebook,
    businessConfig.socialLinks.instagram,
    businessConfig.socialLinks.googleBusinessProfile,
  ].filter(Boolean);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${absoluteUrl("/")}#business`,
    name: businessConfig.companyName,
    legalName: businessConfig.legalName,
    description:
      "Professional terrace, roof, bathroom, wall seepage, water tank, balcony, basement waterproofing and chemical grouting solutions in Miyapur and Hyderabad since 2012.",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/logo.webp"),
    image: absoluteUrl("/images/hero-terrace.webp"),
    foundingDate: String(businessConfig.establishedYear),
    hasMap: getMapsSearchUrl(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessConfig.geo.latitude,
      longitude: businessConfig.geo.longitude,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${businessConfig.address.street}, ${businessConfig.address.locality}`,
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.state,
      postalCode: businessConfig.address.postalCode,
      addressCountry: businessConfig.address.country,
    },
    areaServed: [
      "Miyapur",
      "Nizampet",
      "Pragathi Nagar",
      "Bachupally",
      "Kukatpally",
      "Chanda Nagar",
      "Ramachandrapuram",
      "Manikonda",
      "Kondapur",
      "Gachibowli",
      "HITECH City",
      "BHEL",
      "Nallagandla",
      "KPHB",
      "Madhapur",
    ].map((area) => ({
      "@type": "Place",
      name: `${area}, Hyderabad`,
    })),
    knowsAbout: [
      "Terrace Waterproofing",
      "Roof Waterproofing",
      "Bathroom Waterproofing",
      "Wall Seepage Treatment",
      "Water Tank Waterproofing",
      "Balcony Waterproofing",
      "Basement Waterproofing",
      "Chemical Grouting",
      "Tile Joint Waterproofing",
      "Crack Sealing",
    ],
  };

  if (businessConfig.phone.trim()) {
    schema.telephone = businessConfig.phone.trim();
  }
  if (businessConfig.email.trim()) {
    schema.email = businessConfig.email.trim();
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getServiceJsonLd({
  name,
  description,
  path,
  areaServed = "Miyapur, Hyderabad",
  image,
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    image: image ? absoluteUrl(image) : absoluteUrl("/images/hero-terrace.webp"),
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: businessConfig.companyName,
      "@id": `${absoluteUrl("/")}#business`,
    },
    areaServed: {
      "@type": "Place",
      name: areaServed,
    },
    serviceType: name,
  };
}
