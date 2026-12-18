import Link from "next/link";
import {
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { contactLinks, siteConfig } from "@/config/site";
import { treatmentOptions } from "@/data/treatments";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Get a free quote",
  description:
    "Tell us about your treatment needs and get a free, no-obligation cost estimate from a medical tourism facilitator. We reply within 24 hours.",
  path: "/contact",
});

const HERO_POINTS = ["Free quote", "Reply within 24 hours", "No obligation"];

const NEXT_STEPS = [
  {
    number: "01",
    title: "We read your enquiry",
    description: `We reply ${siteConfig.responsePromise} using your preferred contact method.`,
  },
  {
    number: "02",
    title: "We prepare your options",
    description:
      "If needed, we will ask for your medical reports by email or WhatsApp. Then we share suitable hospital options with a cost estimate.",
  },
  {
    number: "03",
    title: "You decide — no pressure",
    description: "Ask questions, compare your options, and choose what feels right for you.",
  },
];

interface ContactPageProps {
  // Next.js 16 passes searchParams as a Promise.
  searchParams: Promise<{ treatment?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const rawTreatment = Array.isArray(params.treatment) ? params.treatment[0] : params.treatment;

  // Preselect the treatment when a visitor arrives from a treatment card.
  let initialTreatment = "";
  if (rawTreatment && treatmentOptions.some((option) => option.value === rawTreatment)) {
    initialTreatment = rawTreatment;
  }

  return (
    <>
      <PageHero
        eyebrow="Free quote"
        title="Get your free treatment quote"
        description="Share a few details about your condition. Our care coordinator will reply within 24 hours with the next steps — no obligation."
      >
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-slate-600">
          {HERO_POINTS.map((point) => (
            <li key={point} className="flex items-center gap-1.5">
              <span className="grid h-4.5 w-4.5 place-items-center rounded-full bg-brand-100 text-brand-700">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-mist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10">
          {/* Lead form */}
          <LeadForm initialTreatment={initialTreatment} />

          {/* Helpful sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="rounded-[1.75rem] bg-ink p-6 text-white shadow-card sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
                What happens next
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight">
                A real person, a clear plan.
              </h2>

              <ol className="mt-6 space-y-5">
                {NEXT_STEPS.map((step) => (
                  <li key={step.number} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-xs font-extrabold text-brand-100 ring-1 ring-inset ring-white/15">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-card sm:p-7">
              <h2 className="text-lg font-extrabold tracking-tight text-ink">
                Prefer to talk first?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Our care coordinator is available {siteConfig.hours}.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#1fa855] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#178f47]"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={contactLinks.phone}
                    className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-brand-200 hover:bg-brand-50"
                  >
                    <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    Call us
                  </a>
                  <a
                    href={contactLinks.email}
                    className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-brand-200 hover:bg-brand-50"
                  >
                    <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    Email us
                  </a>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Phone: {siteConfig.phone}
                <br />
                Email: <span className="break-all">{siteConfig.email}</span>
              </p>
            </div>

            <div className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-sm leading-relaxed text-brand-900 ring-1 ring-inset ring-brand-100">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              <p>
                <strong className="font-bold">Your privacy matters.</strong> We use your details
                only to respond to your enquiry and prepare a plan. Read our{" "}
                <Link
                  href="/privacy"
                  className="font-bold underline decoration-brand-300 decoration-2 underline-offset-2 hover:text-brand-700"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <p className="px-1 text-xs leading-relaxed text-slate-500">
              {siteConfig.name} is a medical tourism facilitator, not a hospital or a doctor. We do
              not provide medical advice or guarantee treatment outcomes.{" "}
              <Link
                href="/terms"
                className="font-semibold underline underline-offset-2 hover:text-brand-700"
              >
                Read the full terms
                <ArrowRight className="ml-0.5 inline h-3 w-3" aria-hidden="true" />
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
