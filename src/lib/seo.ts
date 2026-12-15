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
  ogImage = "/images/hero-plumber.webp",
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
          height: 800,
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
    "@type": ["Plumber", "HomeAndConstructionBusiness"],
    "@id": `${absoluteUrl("/")}#business`,
    name: businessConfig.companyName,
    description:
      "Professional plumbing, bathroom renovation, water meter work, and tile grouting services in Miyapur and surrounding areas of Hyderabad. Established in 2012.",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/logo.webp"),
    image: absoluteUrl("/images/hero-plumber.webp"),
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
      "Plumbing Services",
      "Bathroom Renovation",
      "Water Meter Installation",
      "Tile Grouting",
      "Epoxy Grouting",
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
    image: image ? absoluteUrl(image) : absoluteUrl("/images/hero-plumber.webp"),
    provider: {
      "@type": "Plumber",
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
