import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { TreatmentCard } from "@/components/treatment-card";
import { treatments } from "@/data/treatments";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Treatments",
  description:
    "Explore heart surgery, knee and hip replacement, cancer care, IVF, dental, cosmetic, eye, kidney or liver transplant and spine surgery in India. Get a free quote.",
  path: "/treatments",
});

const HIGHLIGHTS = [
  "9 treatment areas",
  "Free, itemised estimates",
  "Reply within 24 hours",
];

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="World-class care, at a fraction of the cost."
        description="From planned heart surgery to a single dental implant, we help you compare accredited hospitals and get a clear price before you travel."
      >
        <ul className="flex flex-wrap gap-2.5 text-sm font-semibold text-slate-700">
          {HIGHLIGHTS.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/85 px-4 py-2 shadow-sm"
            >
              <CheckCircle2 className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-labelledby="all-treatments-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="all-treatments-heading"
              className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Choose a treatment to get started
            </h2>
            <p className="mt-2.5 text-[0.975rem] leading-relaxed text-slate-600">
              Every card opens the enquiry form with that treatment already selected. Not sure
              what you need? Choose &ldquo;Not sure yet&rdquo; in the form and tell us about your
              symptoms.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} variant="detailed" />
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-500">
            Treatment options depend on your medical history and test results. We share hospital
            and cost information only. The final decision about suitability and treatment always
            rests with you and your treating doctor.
          </p>

          <div className="mt-10 rounded-[1.75rem] border border-brand-100 bg-brand-50/60 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div className="max-w-xl">
              <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                Not sure which treatment you need?
              </h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-600 sm:text-base">
                Describe your condition and we will help you find the right specialist. You can
                also ask us to review a diagnosis you already have.
              </p>
            </div>
            <Link
              href="/contact?treatment=not-sure"
              className="mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-14px_rgba(20,125,122,0.95)] transition-colors hover:bg-brand-700 sm:mt-0"
            >
              Ask for guidance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
