import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageSeoInput {
  /** Page title without the company name. */
  title: string;
  description: string;
  /** Path that starts with "/" - used for the canonical URL and social tags. */
  path: string;
}

/**
 * Builds matching title, description, canonical, OpenGraph and Twitter tags
 * for one page. The share image comes from src/app/opengraph-image.tsx.
 */
export function buildPageMetadata({ title, description, path }: PageSeoInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const imageAlt = `${siteConfig.name} - Affordable, quality surgery in India`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      // Rendered by src/app/opengraph-image.tsx (1200 x 630 PNG).
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: "/twitter-image", width: 1200, height: 630, alt: imageAlt }],
    },
  };
}
