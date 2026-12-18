import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Sitemap for search engines. Update the list if you add a page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${siteConfig.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${siteConfig.url}/treatments`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${siteConfig.url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
