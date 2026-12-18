"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  LockKeyhole,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { contactLinks, siteConfig } from "@/config/site";
import { BEST_TIMES, CONTACT_METHODS, COUNTRIES } from "@/data/form-options";
import { treatmentOptions } from "@/data/treatments";
import type { FieldErrors } from "@/lib/lead-validation";

type Status = "idle" | "submitting" | "success" | "error";

interface ApiResponse {
  ok?: boolean;
  message?: string;
  fieldErrors?: FieldErrors;
}

interface LeadFormProps {
  /** Treatment id preselected from a link such as /contact?treatment=ivf */
  initialTreatment?: string;
}

/** Small helper that renders a field error under an input. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-600">
      {message}
    </p>
  );
}

export function LeadForm({ initialTreatment = "" }: LeadFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const successRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  // Move focus to the result so keyboard and screen reader users notice it.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") alertRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Keep this object in sync with the fields expected by /api/leads.
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      country: String(formData.get("country") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      whatsapp: String(formData.get("whatsapp") ?? ""),
      treatment: String(formData.get("treatment") ?? ""),
      description: String(formData.get("description") ?? ""),
      contactMethod: String(formData.get("contactMethod") ?? ""),
      bestTime: String(formData.get("bestTime") ?? ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") ?? ""), // honeypot
    };

    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data: ApiResponse = {};
      try {
        data = (await response.json()) as ApiResponse;
      } catch {
        // The server may return an empty or non-JSON error page (for example a 413).
      }

      if (!response.ok || !data.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        setErrorMessage(
          data.message ||
            "We could not send your enquiry right now. Please try again in a moment.",
        );
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setErrorMessage(
        "We could not reach the server. Please check your internet connection and try again.",
      );
      setStatus("error");
    }
  }

  function startAnotherEnquiry() {
    setErrorMessage("");
    setFieldErrors({});
    setStatus("idle");
  }

  // ---------------------------------------------------------------- success
  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="flex min-h-[30rem] flex-col items-center justify-center rounded-[2rem] border border-brand-100 bg-white p-6 text-center shadow-card outline-none sm:p-10"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600 ring-8 ring-brand-50/60">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
          Enquiry received
        </p>
        <h2 className="mt-3 max-w-lg text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Thank you, we will contact you within 24 hours
        </h2>
        <p className="mt-4 max-w-md text-[0.975rem] leading-relaxed text-slate-600">
          Our care coordinator will review your details and reach out using your preferred
          contact method. Keep an eye on your WhatsApp, email or phone.
        </p>

        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#178f47]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Add a note on WhatsApp
          </a>
          <button
            type="button"
            onClick={startAnotherEnquiry}
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Send another enquiry
          </button>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          Your enquiry is handled under our{" "}
          <Link
            href="/privacy"
            className="font-semibold underline underline-offset-2 hover:text-brand-700"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    );
  }

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  // ------------------------------------------------------------------- form
  return (
    <div className="rounded-[2rem] border border-slate-200/80 bg-white p-5 shadow-card sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
        Tell us what you need
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Fields marked with <span className="font-bold text-red-500">*</span> are required. It
        takes about two minutes.
      </p>

      {/* Error summary. Focus moves here when a submission fails. */}
      {status === "error" && errorMessage && (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 outline-none"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-bold">{errorMessage}</p>
            {!hasFieldErrors && (
              <p className="mt-1 leading-relaxed">
                You can also reach us on{" "}
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-2"
                >
                  WhatsApp
                </a>{" "}
                or at{" "}
                <a
                  href={contactLinks.email}
                  className="font-bold break-all underline underline-offset-2"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        aria-busy={status === "submitting"}
        className="relative mt-6 space-y-7"
      >
        {/* Honeypot: hidden from people and assistive tech, visible to spam bots. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {/* ------------------------------ Your details */}
        <fieldset className="space-y-5">
          <legend className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
            Your details
          </legend>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="mb-1.5 block text-sm font-bold text-ink">
                Full name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="e.g. Sarah Johnson"
                className="field-input"
                aria-invalid={fieldErrors.fullName ? true : undefined}
                aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
              />
              <FieldError id="fullName-error" message={fieldErrors.fullName} />
            </div>

            <div>
              <label htmlFor="country" className="mb-1.5 block text-sm font-bold text-ink">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                id="country"
                name="country"
                required
                defaultValue=""
                autoComplete="country-name"
                className="field-input"
                aria-invalid={fieldErrors.country ? true : undefined}
                aria-describedby={fieldErrors.country ? "country-error" : undefined}
              >
                <option value="" disabled>
                  Select your country
                </option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              <FieldError id="country-error" message={fieldErrors.country} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-ink">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                className="field-input"
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
              />
              <FieldError id="email-error" message={fieldErrors.email} />
            </div>

            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-ink">
                Phone with country code <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                placeholder="+1 555 123 4567"
                className="field-input"
                aria-invalid={fieldErrors.phone ? true : undefined}
                aria-describedby={
                  fieldErrors.phone ? "phone-help phone-error" : "phone-help"
                }
              />
              <p id="phone-help" className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Include your country code, for example +1, +44 or +971.
              </p>
              <FieldError id="phone-error" message={fieldErrors.phone} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-bold text-ink">
                WhatsApp number <span className="font-medium text-slate-500">(optional)</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+1 555 123 4567"
                className="field-input"
                aria-invalid={fieldErrors.whatsapp ? true : undefined}
                aria-describedby={fieldErrors.whatsapp ? "whatsapp-error" : undefined}
              />
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Add this if it is different from your phone number.
              </p>
              <FieldError id="whatsapp-error" message={fieldErrors.whatsapp} />
            </div>

            <div>
              <label htmlFor="contactMethod" className="mb-1.5 block text-sm font-bold text-ink">
                Preferred contact method <span className="text-red-500">*</span>
              </label>
              <select
                id="contactMethod"
                name="contactMethod"
                required
                defaultValue=""
                className="field-input"
                aria-invalid={fieldErrors.contactMethod ? true : undefined}
                aria-describedby={fieldErrors.contactMethod ? "contactMethod-error" : undefined}
              >
                <option value="" disabled>
                  Select a contact method
                </option>
                {CONTACT_METHODS.map((method) => (
                  <option key={method.value} value={method.value}>
                    {method.label}
                  </option>
                ))}
              </select>
              <FieldError id="contactMethod-error" message={fieldErrors.contactMethod} />
            </div>
          </div>
        </fieldset>

        {/* ------------------------------ Treatment needs */}
        <fieldset className="space-y-5 border-t border-slate-100 pt-7">
          <legend className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
            Treatment needs
          </legend>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="treatment" className="mb-1.5 block text-sm font-bold text-ink">
                Treatment needed <span className="text-red-500">*</span>
              </label>
              <select
                id="treatment"
                name="treatment"
                required
                defaultValue={initialTreatment}
                className="field-input"
                aria-invalid={fieldErrors.treatment ? true : undefined}
                aria-describedby={fieldErrors.treatment ? "treatment-error" : undefined}
              >
                <option value="" disabled>
                  Select a treatment
                </option>
                {treatmentOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <FieldError id="treatment-error" message={fieldErrors.treatment} />
            </div>

            <div>
              <label htmlFor="bestTime" className="mb-1.5 block text-sm font-bold text-ink">
                Best time to contact <span className="text-red-500">*</span>
              </label>
              <select
                id="bestTime"
                name="bestTime"
                required
                defaultValue="anytime"
                className="field-input"
                aria-invalid={fieldErrors.bestTime ? true : undefined}
                aria-describedby={fieldErrors.bestTime ? "bestTime-error" : "bestTime-help"}
              >
                {BEST_TIMES.map((time) => (
                  <option key={time.value} value={time.value}>
                    {time.label}
                  </option>
                ))}
              </select>
              <p id="bestTime-help" className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Your local time.
              </p>
              <FieldError id="bestTime-error" message={fieldErrors.bestTime} />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="mb-1.5 block text-sm font-bold text-ink">
              Short description of the condition <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              required
              minLength={10}
              maxLength={3000}
              rows={5}
              placeholder="Tell us what is going on, how long it has lasted, and any treatment you have already tried."
              className="field-input"
              aria-invalid={fieldErrors.description ? true : undefined}
              aria-describedby={
                fieldErrors.description ? "description-help description-error" : "description-help"
              }
            />
            <p id="description-help" className="mt-1.5 text-xs leading-relaxed text-slate-500">
              No medical reports needed yet. If they would help, we will ask for them by email or
              WhatsApp. Please do not include ID numbers or payment details.
            </p>
            <FieldError id="description-error" message={fieldErrors.description} />
          </div>
        </fieldset>

        {/* ------------------------------ Consent and submit */}
        <div className="border-t border-slate-100 pt-6">
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-brand-600"
              aria-invalid={fieldErrors.consent ? true : undefined}
              aria-describedby={fieldErrors.consent ? "consent-error" : undefined}
            />
            <label htmlFor="consent" className="text-sm leading-relaxed text-slate-600">
              I agree that {siteConfig.name} may use the details above to contact me and prepare my
              free quote. I have read the{" "}
              <Link
                href="/privacy"
                className="font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-2 hover:text-brand-800"
              >
                Privacy Policy
              </Link>
              . <span className="font-bold text-red-500">*</span>
            </label>
          </div>
          <FieldError id="consent-error" message={fieldErrors.consent} />

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-ocean-600 px-7 py-4 text-base font-bold text-white shadow-[0_16px_32px_-14px_rgba(20,125,122,0.95)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
          >
            {status === "submitting" ? (
              <>
                <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
                Sending your enquiry…
              </>
            ) : (
              <>
                Send my enquiry
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
            <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
            <span>
              Your details are only used to respond to this enquiry and prepare your quote. We
              never sell your data.
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}
