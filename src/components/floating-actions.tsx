import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { contactLinks } from "@/config/site";

/**
 * Two conversion helpers that stay visible while the visitor scrolls:
 * - a floating WhatsApp button (all screen sizes)
 * - a sticky "Get a free quote" bar (mobile only)
 */
export function FloatingActions() {
  return (
    <>
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="fixed bottom-[5.75rem] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_16px_34px_-12px_rgba(15,92,60,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#178f47] sm:bottom-6 sm:right-6 sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.1} aria-hidden="true" />
        <span className="hidden text-sm font-bold sm:inline">Chat on WhatsApp</span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pb-[calc(0.7rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_-20px_rgba(12,36,48,0.4)] backdrop-blur md:hidden">
        <Link
          href="/contact"
          className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-ocean-600 px-5 text-base font-bold text-white shadow-[0_12px_26px_-14px_rgba(20,125,122,0.95)]"
        >
          Get a free quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
