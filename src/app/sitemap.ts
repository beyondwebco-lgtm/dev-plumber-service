import type { MetadataRoute } from "next";
import { waterproofingServices } from "@/data/services";
import { locationsData } from "@/data/locations";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/waterproofing-services",
    "/our-process",
    "/our-projects",
    "/service-areas",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: absoluteUrl(route || "/"),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = waterproofingServices.map((service) => ({
    url: absoluteUrl(`/waterproofing/${service.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const locationRoutes = locationsData.map((location) => ({
    url: absoluteUrl(`/service-areas/${location.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes];
}
