import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { contactLinks, siteConfig } from "@/config/site";
import { treatments } from "@/data/treatments";

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/treatments", label: "Treatments" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#why-india", label: "Why India" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Get a free quote" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto w-full max-w-6xl px-5 pb-28 pt-14 sm:px-8 sm:pt-16 md:pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_0.75fr_1fr_1.15fr] lg:gap-8">
          {/* Brand */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              We help international patients plan safe, affordable treatment in India with
              accredited hospitals and clear, upfront cost estimates.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Free to enquire. No obligation. Reply {siteConfig.responsePromise}.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Treatments */}
          <nav aria-label="Treatments">
            <h2 className="text-sm font-bold text-white">Treatments</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {treatments.slice(0, 5).map((treatment) => (
                <li key={treatment.id}>
                  <Link
                    href={`/contact?treatment=${treatment.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/treatments"
                  className="font-semibold text-brand-200 transition-colors hover:text-white"
                >
                  View all treatments
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-bold text-white">Contact</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={contactLinks.phone}
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.email}
                  className="flex items-start gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <span>India · Serving international patients</span>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">{siteConfig.hours}</p>
          </div>
        </div>

        {/* Important disclaimer */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-xs leading-relaxed text-slate-400 sm:p-6 sm:text-[0.8rem]">
          <strong className="font-semibold text-slate-200">Important:</strong> {siteConfig.name}{" "}
          is a medical tourism facilitator. We are not a hospital or a doctor. We do not provide
          medical advice, diagnosis or treatment, and we do not guarantee treatment outcomes. Cost
          figures shown on this website are indicative and are not a medical or financial quote.
          Always consult a qualified doctor before making treatment decisions.
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
