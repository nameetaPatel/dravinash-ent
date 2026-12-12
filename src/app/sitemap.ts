import type { MetadataRoute } from "next";
import { SERVICES, SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about-doctor", "/our-services", "/doctor-talks", "/blog", "/contact-us", "/book-appointment"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, lastModified: new Date() })),
  ];
}
