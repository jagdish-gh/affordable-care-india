/**
 * Shared lead shape and validation. The server always runs this, even though the
 * browser also checks required fields, so bad data never reaches Google Sheets
 * or the notification email.
 */
import { BEST_TIMES, CONTACT_METHODS, COUNTRIES } from "@/data/form-options";
import { treatmentOptions } from "@/data/treatments";

export interface Lead {
  fullName: string;
  country: string;
  email: string;
  phone: string;
  whatsapp: string;
  treatment: string;
  description: string;
  contactMethod: string;
  bestTime: string;
  consent: true;
}

export type LeadField = keyof Lead;
export type FieldErrors = Partial<Record<LeadField, string>>;

export type ValidationResult =
  | { ok: true; data: Lead }
  | { ok: false; errors: FieldErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^(?:\+|00)[1-9]\d{6,14}$/;
const NAME_MIN = 2;
const NAME_MAX = 100;
const DESCRIPTION_MIN = 10;
const DESCRIPTION_MAX = 3000;

const allowedCountries = new Set<string>(COUNTRIES);
const allowedTreatments = new Set<string>(treatmentOptions.map((option) => option.value));
const allowedContactMethods = new Set<string>(CONTACT_METHODS.map((option) => option.value));
const allowedBestTimes = new Set<string>(BEST_TIMES.map((option) => option.value));

/** Reads a string field from an unknown payload. */
function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Converts common phone formats to E.164-ish text: +14155551234.
 * Accepts "+" or "00" as the international prefix, and strips spaces,
 * brackets, dots and dashes. Returns an empty string when the format is wrong.
 */
export function normalizePhone(value: string): string {
  const compact = value.trim().replace(/[\s().-]/g, "");
  if (!PHONE_PATTERN.test(compact)) return "";
  return compact.startsWith("00") ? `+${compact.slice(2)}` : compact;
}

export function validateLeadPayload(payload: unknown): ValidationResult {
  const input = (payload ?? {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const fullName = asText(input.fullName).replace(/\s+/g, " ").trim();
  if (fullName.length < NAME_MIN) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length > NAME_MAX) {
    errors.fullName = `Please keep your name under ${NAME_MAX} characters.`;
  }

  const country = asText(input.country).trim();
  if (!allowedCountries.has(country)) {
    errors.country = "Please choose your country from the list.";
  }

  const email = asText(input.email).trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = normalizePhone(asText(input.phone));
  if (!phone) {
    errors.phone = "Enter your phone number with country code, for example +1 555 123 4567.";
  }

  const rawWhatsapp = asText(input.whatsapp).trim();
  const whatsapp = rawWhatsapp ? normalizePhone(rawWhatsapp) : "";
  if (rawWhatsapp && !whatsapp) {
    errors.whatsapp = "Enter a valid WhatsApp number with country code, or leave this blank.";
  }

  const treatment = asText(input.treatment).trim();
  if (!allowedTreatments.has(treatment)) {
    errors.treatment = "Please choose the treatment you need.";
  }

  const description = asText(input.description).trim();
  if (description.length < DESCRIPTION_MIN) {
    errors.description = "Please add a short description of the condition (at least 10 characters).";
  } else if (description.length > DESCRIPTION_MAX) {
    errors.description = `Please keep the description under ${DESCRIPTION_MAX} characters.`;
  }

  const contactMethod = asText(input.contactMethod).trim();
  if (!allowedContactMethods.has(contactMethod)) {
    errors.contactMethod = "Please choose how you would like us to contact you.";
  }

  const bestTime = asText(input.bestTime).trim();
  if (!allowedBestTimes.has(bestTime)) {
    errors.bestTime = "Please choose a good time to contact you.";
  }

  if (input.consent !== true) {
    errors.consent = "Please tick the consent box so we can contact you.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      fullName,
      country,
      email,
      phone,
      whatsapp,
      treatment,
      description,
      contactMethod,
      bestTime,
      consent: true,
    },
  };
}
