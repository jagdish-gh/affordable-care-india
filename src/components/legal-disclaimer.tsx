import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

/** Clear facilitator disclaimer shown on the Privacy Policy and Terms pages. */
export function LegalDisclaimer({ className = "" }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3.5 rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm leading-relaxed text-brand-900 ${className}`}
    >
      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
      <p>
        <strong className="font-extrabold">Important:</strong> {siteConfig.name} is a medical
        tourism facilitator. We are not a hospital or a doctor. We do not provide medical advice,
        diagnosis or treatment, and we do not guarantee treatment outcomes. Cost figures on this
        website are indicative only.
      </p>
    </div>
  );
}
