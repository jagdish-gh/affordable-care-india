import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { contactLinks, siteConfig } from "@/config/site";

/** Final call-to-action band used at the bottom of the marketing pages. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-brand-800 via-brand-700 to-ocean-800 px-6 py-14 text-center text-white shadow-soft sm:px-12 sm:py-16">
          {/* Decorative shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-brand-400/25 blur-3xl" />
            <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-ocean-300/20 blur-3xl" />
            <div className="bg-plus-grid absolute inset-0 opacity-20" />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-50 ring-1 ring-inset ring-white/15">
            Free, no-obligation quote
          </span>
          <h2
            id="cta-heading"
            className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            Get a clear answer before you decide.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-50/90 sm:text-lg">
            Tell us what you need. We will reply {siteConfig.responsePromise} with the next steps
            and a free cost estimate.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-brand-800 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-brand-50 sm:w-auto"
            >
              Get my free quote
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Link>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/20 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>

          <p className="mt-6 text-sm text-brand-100/80">
            No obligation · Reply {siteConfig.responsePromise} · Your information stays private
          </p>
        </div>
      </div>
    </section>
  );
}
