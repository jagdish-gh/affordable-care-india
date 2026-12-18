import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  Clock3,
  ClipboardList,
  FileText,
  HeartPulse,
  Languages,
  Plane,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq";
import { TreatmentCard } from "@/components/treatment-card";
import { siteConfig } from "@/config/site";
import { treatments } from "@/data/treatments";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Affordable, quality surgery in India",
  description:
    "Get a free treatment plan and cost estimate for surgery in India. We connect international patients with accredited hospitals and English-speaking doctors.",
  path: "/",
});

const STEPS = [
  {
    number: "01",
    title: "Send your enquiry",
    description:
      "Tell us about your condition, treatment needs and how you prefer to be contacted. It takes about two minutes.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Get a free quote and plan",
    description:
      "We match your needs with suitable accredited hospitals and share a clear cost estimate and care plan.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Travel and treatment",
    description:
      "Choose your hospital, get help with the travel checklist, and focus on your treatment and recovery.",
    icon: Plane,
  },
];

const TRUST_ITEMS = [
  { icon: BadgeCheck, title: "Accredited hospitals", detail: "NABH & JCI options" },
  { icon: Languages, title: "English-speaking doctors", detail: "Clear communication" },
  { icon: Wallet, title: "Free, no-obligation quote", detail: "Know the cost first" },
  { icon: Clock3, title: `Reply ${siteConfig.responsePromise}`, detail: "A real person, not a bot" },
];

const WHY_INDIA = [
  {
    icon: Wallet,
    title: "Significant cost savings",
    description:
      "Planned procedures in India often cost 50–80% less than private care in the US or UK, so your budget can go further.",
  },
  {
    icon: Building2,
    title: "Accredited hospitals",
    description:
      "We connect you with hospitals accredited by recognised bodies such as NABH and JCI, matched to the care you need.",
  },
  {
    icon: Languages,
    title: "English-speaking doctors",
    description:
      "Share your history, ask questions and understand your plan clearly. Interpreter support can be requested.",
  },
];

const COST_ROWS = [
  { name: "Heart surgery", saving: "50–70% less", india: "30–50%", barWidth: 40 },
  { name: "Knee replacement", saving: "60–80% less", india: "20–40%", barWidth: 30 },
  { name: "IVF cycle", saving: "50–70% less", india: "30–50%", barWidth: 40 },
];

export default function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* HERO                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative isolate overflow-hidden bg-[#f6fbfa]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#dff5f1_0%,_transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#e0f0fb_0%,_transparent_52%)]" />
          <div className="bg-plus-grid absolute inset-y-0 right-0 w-1/2 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" />
          <div className="absolute -right-28 top-16 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:pb-24 lg:pt-20">
          {/* Left: message and calls to action */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-brand-700 shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              Medical travel facilitator · India
            </p>

            <h1 className="mt-6 text-[2.2rem] font-extrabold leading-[1.07] tracking-[-0.035em] text-ink min-[400px]:text-[2.5rem] sm:text-6xl lg:text-[3.45rem] xl:text-[3.85rem]">
              <span className="block">Affordable, quality</span>
              <span className="relative mt-1 inline-block text-brand-700">
                surgery in India.
                <svg
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-brand-300 sm:-bottom-2 sm:h-3"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C62 2.8 147 2.2 297 7.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Connect with accredited hospitals and experienced doctors — without the high price
              tag. Send your details once and get a free treatment plan, cost estimate and travel
              checklist.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-base font-bold text-white shadow-[0_16px_32px_-14px_rgba(20,125,122,0.95)] transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Get a free quote
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>
              <Link
                href="/treatments"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-base font-bold text-ink transition-colors hover:border-brand-200 hover:bg-brand-50"
              >
                Explore treatments
              </Link>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-semibold text-slate-600">
              {["Free quote", "No obligation", "Reply within 24 hours"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span className="grid h-4.5 w-4.5 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: example care plan card */}
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-5 -z-10 rounded-[2.75rem] bg-gradient-to-br from-brand-200/70 via-white to-ocean-100/80 blur-xl"
            />

            <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-soft sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-ink">Your free care plan</p>
                    <p className="text-xs text-slate-500">A preview of what you get</p>
                  </div>
                </div>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-brand-700">
                  Free
                </span>
              </div>

              <div className="my-5 h-px bg-slate-100" />

              <div className="flex items-center gap-4 rounded-2xl bg-mist p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm ring-1 ring-slate-100">
                  <HeartPulse className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-slate-500">
                    Example treatment
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold tracking-tight text-ink">
                    Knee replacement
                  </p>
                  <p className="text-sm text-slate-600">Accredited hospital in India</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand-600 to-ocean-700 p-5 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-brand-100">
                      Typical savings
                    </p>
                    <p className="mt-1 text-4xl font-extrabold tracking-tight">60–80%</p>
                    <p className="mt-1 text-sm leading-snug text-brand-50/90">
                      versus private care in the US or UK*
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-inset ring-white/20">
                    <Wallet className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {[
                  "Hospital options matched to your needs",
                  "Estimated cost and length of stay",
                  "Travel and visa checklist",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-slate-700"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-mist px-3.5 py-3 text-xs font-medium text-slate-600">
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                No obligation. Your details stay private.
              </div>
            </div>

            {/* Floating chips (decorative highlights) */}
            <div className="absolute -top-4 right-3 flex items-center gap-2 rounded-full border border-white bg-white px-3.5 py-2 text-xs font-bold text-ink shadow-card sm:-right-4 sm:text-sm">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-brand-700">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Reply {siteConfig.responsePromise}
            </div>

            <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-2xl border border-white bg-white px-4 py-3 shadow-card sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-ink">Accredited hospital options</p>
                <p className="text-[0.68rem] text-slate-500">NABH / JCI network</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* TRUST STRIP                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section aria-label="What you can expect" className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-5 gap-y-6 px-5 py-7 sm:px-8 sm:py-8 lg:grid-cols-4 lg:gap-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-snug text-ink sm:text-[0.95rem]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* HOW IT WORKS                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section id="how-it-works" className="bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              From first question to treatment in three simple steps.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              No paperwork maze. No pressure. Just a clear plan and a real person to help you at
              every step.
            </p>
          </div>

          <ol className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className="flex flex-col rounded-[1.75rem] border border-slate-200/80 bg-mist/70 p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm ring-1 ring-brand-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-600/75">
                      Step {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-9 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
            >
              Start with a free enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* TREATMENTS                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="treatments-heading" className="bg-mist py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                Treatments
              </p>
              <h2
                id="treatments-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Care for the procedures patients travel to India for.
              </h2>
            </div>
            <Link
              href="/treatments"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand-200 hover:bg-brand-50 sm:self-auto"
            >
              View treatment details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} variant="compact" />
            ))}
          </div>

          <p className="mt-7 text-center text-sm text-slate-500">
            Need something else?{" "}
            <Link
              href="/contact?treatment=not-sure"
              className="font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-2 transition-colors hover:text-brand-800"
            >
              Ask us
            </Link>{" "}
            and we will help you find the right specialist.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* WHY INDIA                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section id="why-india" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Why India</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              High-quality care, without the high price tag.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              India has a deep pool of experienced specialists and modern, accredited hospitals.
              For international patients, that often means shorter waits and far lower costs.
            </p>

            <div className="mt-8 space-y-6">
              {WHY_INDIA.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-ink sm:text-lg">{item.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/70 p-4 text-sm leading-relaxed text-brand-900">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              <p>
                <strong className="font-bold">Free and transparent.</strong> We show you what the
                estimate covers before you decide. There is no obligation to travel.
              </p>
            </div>
          </div>

          {/* Illustrative cost comparison card */}
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white shadow-soft sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-ocean-500/20 blur-3xl"
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
                    Cost comparison
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                    Same procedure. Very different bill.
                  </h3>
                </div>
                <span className="hidden shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-brand-100 ring-1 ring-inset ring-white/15 sm:inline-flex">
                  Illustrative
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Private-pay cost index. US / UK private care = 100%.
              </p>

              <div className="mt-7 space-y-6">
                {COST_ROWS.map((row) => (
                  <div key={row.name}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-bold text-white">{row.name}</p>
                      <span className="rounded-full bg-brand-400/20 px-3 py-1 text-xs font-bold text-brand-100 ring-1 ring-inset ring-brand-300/20">
                        {row.saving}
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2.5">
                      <div>
                        <div className="flex justify-between text-xs text-slate-300">
                          <span>US / UK private care</span>
                          <span className="font-semibold">100%</span>
                        </div>
                        <div className="mt-1.5 h-2 rounded-full bg-white/10">
                          <div className="h-2 w-full rounded-full bg-white/35" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-brand-100">
                          <span>India (typical range)</span>
                          <span className="font-semibold text-white">{row.india}</span>
                        </div>
                        <div className="mt-1.5 h-2 rounded-full bg-white/10">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-brand-300 to-brand-400"
                            style={{ width: `${row.barWidth}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">
                *Illustrative ranges only, not a quote. Final costs depend on the hospital, doctor,
                procedure and length of stay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FAQ + FINAL CALL TO ACTION                                         */}
      {/* ------------------------------------------------------------------ */}
      <FaqSection />
      <CtaBand />
    </>
  );
}
