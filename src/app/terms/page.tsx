import { LegalDisclaimer } from "@/components/legal-disclaimer";
import { PageHero } from "@/components/page-hero";
import { contactLinks, siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description: `The terms that apply when you use the ${siteConfig.name} website or ask us for a treatment quote.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The ground rules for using this website and our medical travel facilitation service."
      />

      <section className="bg-mist py-12 sm:py-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card sm:p-10 lg:p-12">
            <p className="text-sm text-slate-500">
              Last updated: {siteConfig.legalLastUpdated}
            </p>

            <LegalDisclaimer className="mt-6" />

            <div className="legal-prose mt-8">
              <p>
                These Terms of Service (&ldquo;Terms&rdquo;) govern your use of this website and
                the facilitation services offered by {siteConfig.name} (&ldquo;we&rdquo;,
                &ldquo;us&rdquo;, &ldquo;our&rdquo;). By using this website or sending an enquiry,
                you agree to these Terms. If you do not agree, please do not use the website.
              </p>

              <h2>1. What we do</h2>
              <p>
                {siteConfig.name} is a medical tourism facilitator. We help international patients
                learn about treatment options in India, request cost estimates, and connect with
                hospitals and doctors. We may also help coordinate appointments, travel planning
                and follow-up.
              </p>
              <p>
                We are not a hospital, clinic, doctor or other healthcare provider. We do not
                practise medicine, and using this website does not create a doctor&ndash;patient
                relationship between you and us.
              </p>

              <h2>2. No medical advice and no guaranteed outcomes</h2>
              <p>
                All information on this website is general information for people considering
                treatment in India. It is not medical advice, diagnosis or treatment, and it is not
                a substitute for advice from a qualified doctor. Always speak to a qualified
                healthcare professional about your condition.
              </p>
              <p>
                Medical treatment involves risks, and results vary from patient to patient. We do
                not guarantee that any treatment will be suitable for you, that it will be
                successful, or that any particular outcome will be achieved. Hospitals and treating
                doctors are responsible for clinical decisions and the care they provide.
              </p>

              <h2>3. Quotes and estimates</h2>
              <p>
                Enquiries and quotes are free, with no obligation to travel. Any price shown on
                this website or in an initial estimate is indicative only and is not a binding
                offer. A final quote or estimate must come from the hospital in writing.
              </p>
              <p>
                Estimates can change after the hospital reviews your reports or examines you. They
                can also change because of complications, a longer stay, different implants or
                medicines, exchange rates, hospital policy or unexpected tests. Always check what
                a quote includes and excludes before you agree to treatment.
              </p>

              <h2>4. Your responsibilities</h2>
              <ul>
                <li>
                  Give us and your treating doctor accurate, complete and up-to-date information,
                  including your medical history, medicines, allergies and previous treatments.
                </li>
                <li>Share medical reports when requested and tell us if anything changes.</li>
                <li>Follow the advice of your treating doctor before and after treatment.</li>
                <li>
                  Make sure you have a valid passport, any visa you need, travel insurance and
                  enough funds for your treatment and stay.
                </li>
                <li>Ask questions if anything in a quote or treatment plan is unclear.</li>
              </ul>
              <p>
                We are not responsible for delays, losses or costs caused by information that is
                late, incomplete or wrong.
              </p>

              <h2>5. Hospitals and other third parties</h2>
              <p>
                Hospitals, doctors, laboratories, travel providers and other third parties are
                independent of us. We do not control them and are not responsible for their acts
                or omissions. If you choose to go ahead, your relationship with the hospital and
                doctor is governed by their own terms, consent forms and policies. We can help you
                raise a concern with a hospital, but clinical responsibility remains with the
                treating hospital and doctor.
              </p>

              <h2>6. Payments</h2>
              <p>
                This website does not collect payments. Unless we agree with you separately in
                writing, you pay hospitals and other service providers directly. We do not hold
                your treatment funds.
              </p>

              <h2>7. Travel and visas</h2>
              <p>
                You are responsible for your travel documents and for any visa application. We may
                help with information or request an invitation letter from the hospital, but we do
                not guarantee that a visa will be granted. Visa and entry rules can change without
                notice.
              </p>

              <h2>8. Limitation of liability</h2>
              <p>
                To the extent the law allows, {siteConfig.name} is not liable for indirect,
                incidental or consequential loss, or for loss connected with medical treatment
                provided by a hospital or doctor. Nothing in these Terms limits any liability that
                cannot be limited by law.
              </p>

              <h2>9. Intellectual property</h2>
              <p>
                The content, design, logo and text on this website belong to us or our licensors.
                You may view and print pages for your personal, non-commercial use. Please do not
                copy, republish or use our content commercially without written permission.
              </p>

              <h2>10. Privacy</h2>
              <p>
                Our <a href="/privacy">Privacy Policy</a> explains how we collect and use personal
                information. It forms part of these Terms.
              </p>

              <h2>11. Links to other websites</h2>
              <p>
                This website may link to websites run by hospitals or other third parties. We do
                not control those websites and are not responsible for their content, security or
                privacy practices. Please read their terms before sharing information with them.
              </p>

              <h2>12. Governing law</h2>
              <p>
                These Terms are governed by the laws of India, and the courts in India have
                jurisdiction over any dispute, unless the law where you live gives you a right to
                bring a claim in your local courts that cannot be excluded.
              </p>

              <h2>13. Changes to these Terms</h2>
              <p>
                We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date
                shows when they changed. If you continue to use the website after a change, you
                accept the revised Terms.
              </p>

              <h2>14. Contact us</h2>
              <p>If you have questions about these Terms, contact {siteConfig.name}:</p>
              <ul>
                <li>
                  Email: <a href={contactLinks.email}>{siteConfig.email}</a>
                </li>
                <li>
                  Phone: <a href={contactLinks.phone}>{siteConfig.phone}</a>
                </li>
                <li>
                  WhatsApp:{" "}
                  <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">
                    message us on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
