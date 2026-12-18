import Link from "next/link";
import { Plus } from "lucide-react";
import { contactLinks, siteConfig } from "@/config/site";

/** Frequently asked questions. Edit the answers here to match your policies. */
const FAQS = [
  {
    question: "How much can I save on treatment in India?",
    answer:
      "It depends on the procedure, hospital, city and your medical needs. Planned procedures in India often cost 50–80% less than private care in countries such as the US or UK. We give you a personal estimate after we review your details. The ranges on this site are illustrative, not a guarantee.",
  },
  {
    question: "Is the quote really free?",
    answer:
      "Yes. Sending an enquiry and getting a treatment plan and cost estimate is free, with no obligation to travel. We do not ask for payment through this website. Any treatment payment is made directly to the hospital or provider, as set out in your written estimate.",
  },
  {
    question: "How do you choose hospitals?",
    answer:
      "We look for hospitals accredited by recognised bodies such as NABH or JCI that offer the specialist care you need. We then share suitable options with you. You choose the hospital and doctor; we help coordinate the next steps.",
  },
  {
    question: "Do the doctors speak English?",
    answer:
      "Most specialists and care teams at the hospitals we work with speak English. If you prefer another language, tell us in your enquiry and we will ask the hospital whether an interpreter can be arranged.",
  },
  {
    question: "Do I need a medical visa?",
    answer:
      "Many international patients need a medical visa, and the rules depend on your nationality. If you decide to go ahead, we can guide you on the usual documents, such as an invitation letter from the hospital. Visa approval is always decided by the authorities.",
  },
  {
    question: "Are treatment outcomes guaranteed?",
    answer: `No. ${siteConfig.name} is a medical tourism facilitator, not a hospital or a doctor. We do not provide medical advice, and no treatment outcome is guaranteed. The final decision about treatment always rests with you and your treating doctor.`,
  },
  {
    question: "How will my information be used?",
    answer:
      "We use your details to reply to your enquiry and prepare a plan. We will ask for your permission before sharing them with a hospital or doctor. Read our Privacy Policy for the full details.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Questions patients ask before they travel.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Still unsure about something? Send a message on{" "}
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
            >
              WhatsApp
            </a>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
            >
              send an enquiry
            </Link>
            . A real person will reply.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white transition-colors open:border-brand-200 open:bg-brand-50/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-left text-base font-bold text-ink sm:px-6 sm:text-[1.05rem] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-brand-700 transition duration-200 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white"
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </summary>
              <div className="px-5 pb-5 text-[0.95rem] leading-relaxed text-slate-600 sm:px-6 sm:pb-6">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
