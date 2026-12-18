import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Brand logo: a heart with a pulse line + the company name from the config file.
 * `light` is used on dark backgrounds such as the footer.
 */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - home`}
      className={`inline-flex items-center gap-2.5 rounded-xl ${className}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[0.9rem] bg-gradient-to-br from-brand-500 to-ocean-600 text-white shadow-[0_8px_20px_-8px_rgba(15,115,163,0.75)]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M16 26.2S6.9 20.9 6.9 13.2a5.3 5.3 0 0 1 9.1-3.5 5.3 5.3 0 0 1 9.1 3.5c0 7.7-9.1 13-9.1 13Z"
            fill="currentColor"
          />
          <path
            d="M10.6 16.2h3l1.4-3.1 2 5.2 1.3-2.1h3.1"
            fill="none"
            stroke="#0f73a3"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.02rem] font-extrabold tracking-tight ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {siteConfig.name}
        </span>
        <span
          className={`mt-1 hidden whitespace-nowrap text-[0.58rem] font-bold uppercase tracking-[0.17em] sm:block ${
            light ? "text-brand-200" : "text-brand-600"
          }`}
        >
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
