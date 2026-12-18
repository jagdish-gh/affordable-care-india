/**
 * Options for the enquiry form. Keep these lists in one place so the browser and
 * the server validate against exactly the same values.
 */
export const COUNTRIES = [
  "Afghanistan",
  "Australia",
  "Bahrain",
  "Bangladesh",
  "Belgium",
  "Bhutan",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Cameroon",
  "Canada",
  "China",
  "Colombia",
  "Croatia",
  "Czechia",
  "Denmark",
  "Egypt",
  "Ethiopia",
  "Finland",
  "France",
  "Germany",
  "Ghana",
  "Greece",
  "Hungary",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kuwait",
  "Kyrgyzstan",
  "Malaysia",
  "Maldives",
  "Mauritius",
  "Mexico",
  "Mongolia",
  "Mozambique",
  "Myanmar",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Oman",
  "Pakistan",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saudi Arabia",
  "Singapore",
  "Somalia",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Sweden",
  "Switzerland",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Tunisia",
  "Turkey",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uzbekistan",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
  "Other",
] as const;

export const CONTACT_METHODS = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
] as const;

export const BEST_TIMES = [
  { value: "anytime", label: "Anytime" },
  { value: "morning", label: "Morning (8 am – 12 pm)" },
  { value: "afternoon", label: "Afternoon (12 pm – 4 pm)" },
  { value: "evening", label: "Evening (4 pm – 9 pm)" },
] as const;

export type ContactMethod = (typeof CONTACT_METHODS)[number]["value"];
export type BestTime = (typeof BEST_TIMES)[number]["value"];

export function getContactMethodLabel(value: string): string {
  return CONTACT_METHODS.find((method) => method.value === value)?.label ?? value;
}

export function getBestTimeLabel(value: string): string {
  return BEST_TIMES.find((time) => time.value === value)?.label ?? value;
}
