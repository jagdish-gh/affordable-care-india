import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  Bone,
  Droplets,
  Eye,
  HeartPulse,
  PersonStanding,
  Ribbon,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Treatment, TreatmentIcon } from "@/data/treatments";

/** Maps a treatment icon name from the data file to a Lucide icon. */
const TREATMENT_ICONS: Record<TreatmentIcon, LucideIcon> = {
  heart: HeartPulse,
  joint: Bone,
  cancer: Ribbon,
  ivf: Baby,
  dental: Smile,
  cosmetic: Sparkles,
  eye: Eye,
  transplant: Droplets,
  spine: PersonStanding,
};

interface TreatmentCardProps {
  treatment: Treatment;
  /** "compact" = home page link card, "detailed" = treatments page card with button. */
  variant?: "compact" | "detailed";
}

export function TreatmentCard({ treatment, variant = "compact" }: TreatmentCardProps) {
  const Icon = TREATMENT_ICONS[treatment.icon];
  const quoteHref = `/contact?treatment=${treatment.id}`;

  if (variant === "detailed") {
    return (
      <article className="flex h-full flex-col rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-24px_rgba(12,36,48,0.28)] transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-13 w-13 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
            <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="rounded-full bg-mist px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.13em] text-slate-500">
            Free quote
          </span>
        </div>

        <h3 className="mt-6 text-[1.35rem] font-extrabold tracking-tight text-ink">
          {treatment.name}
        </h3>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-slate-600">
          {treatment.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Example procedures">
          {treatment.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-200/70"
            >
              {tag}
            </li>
          ))}
        </ul>

        <Link
          href={quoteHref}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-14px_rgba(20,125,122,0.95)] transition-colors hover:bg-brand-700"
        >
          Get a free quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> for {treatment.name}</span>
        </Link>
      </article>
    );
  }

  return (
    <Link
      href={quoteHref}
      className="group flex h-full flex-col rounded-[1.6rem] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-24px_rgba(12,36,48,0.25)] transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
          <Icon className="h-5.5 w-5.5" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <ArrowUpRight
          className="h-5 w-5 text-slate-300 transition-colors group-hover:text-brand-600"
          aria-hidden="true"
        />
      </div>

      <h3 className="mt-5 text-lg font-extrabold tracking-tight text-ink">{treatment.name}</h3>
      <p className="mt-2 flex-1 text-[0.94rem] leading-relaxed text-slate-600">
        {treatment.summary}
      </p>

      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
        Get a free quote
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
