import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

/** Compact header used by the inner pages (treatments, contact, legal). */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-100 bg-[#f6fbfa]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#dff5f1_0%,_transparent_58%)]" />
        <div className="bg-plus-grid absolute inset-y-0 right-0 w-1/2 opacity-55 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-ocean-100/70 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-18 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.35rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}
