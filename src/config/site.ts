/**
 * EDIT THIS FILE to change company details, contact numbers, and site text.
 * Everything on the site reads from here, so you only need to update it once.
 */
export const siteConfig = {
  // ---- PLACEHOLDERS: replace these before you go live ----
  name: "CareBridge India",
  tagline: "Medical travel facilitator",
  email: "hello@carebridgeindia.example", // replace with your real inbox
  phone: "+91 00000 00000", // replace with your real phone number
  whatsapp: "910000000000", // digits only, country code first, no "+" or spaces

  // ---- General info ----
  hours: "Mon–Sat, 9:00 am – 7:00 pm IST",
  responsePromise: "within 24 hours",
  // Used in the sitemap, canonical links, and social share metadata.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://carebridge-india.vercel.app").replace(/\/$/, ""),
  legalLastUpdated: "18 December 2026",
  description:
    "Get a free treatment plan and cost estimate for quality surgery in India. We connect international patients with accredited hospitals and English-speaking doctors.",
} as const;

/** Ready-made contact links built from the values above. */
export const contactLinks = {
  phone: `tel:+${siteConfig.phone.replace(/\D/g, "")}`,
  whatsapp: `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`,
  email: `mailto:${siteConfig.email}`,
} as const;
