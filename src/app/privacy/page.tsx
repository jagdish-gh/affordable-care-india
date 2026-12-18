import { LegalDisclaimer } from "@/components/legal-disclaimer";
import { PageHero } from "@/components/page-hero";
import { contactLinks, siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects the personal information you share through this website.`,
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we handle the information you share with us, and the choices you have."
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
                This Privacy Policy explains how {siteConfig.name} (&ldquo;we&rdquo;,
                &ldquo;us&rdquo;, &ldquo;our&rdquo;) collects, uses and protects personal
                information when you visit this website, send an enquiry, or contact us by phone,
                WhatsApp or email. By using this website or sending an enquiry, you agree to this
                policy.
              </p>

              <h2>1. Who we are</h2>
              <p>
                {siteConfig.name} is a medical tourism facilitator based in India. We help
                international patients learn about treatment options at hospitals in India and
                coordinate introductions, quotes and travel planning. We are not a hospital, clinic
                or medical practice.
              </p>

              <h2>2. Information we collect</h2>
              <p>We collect the following information when you use our enquiry form:</p>
              <ul>
                <li>Your full name and country of residence.</li>
                <li>Your email address, phone number and, if you choose to give it, WhatsApp number.</li>
                <li>The treatment you are interested in, a short description of your condition, your preferred contact method and the best time to contact you.</li>
                <li>Your consent to be contacted and to our use of your information.</li>
              </ul>
              <p>
                We also receive information you choose to send us later by email, WhatsApp or
                phone, including medical reports, test results or other health details. Our hosting
                provider may keep basic technical logs (such as IP address, browser type and pages
                visited) for security and to keep the website running.
              </p>

              <h2>3. How we use your information</h2>
              <ul>
                <li>To reply to your enquiry using the contact method you chose.</li>
                <li>To prepare a treatment plan and cost estimate, and to answer your questions.</li>
                <li>
                  To share suitable hospital or doctor options with you. We will ask for your
                  permission before sharing your details with a hospital or doctor.
                </li>
                <li>To help coordinate appointments, travel planning and follow-up.</li>
                <li>To keep records, prevent spam or misuse, and meet legal or tax duties.</li>
              </ul>
              <p>
                We do not sell or rent your personal information. We do not use your health
                information for advertising.
              </p>

              <h2>4. Health information</h2>
              <p>
                A description of your condition, and any medical reports you send later, may be
                sensitive health information. Please share only what is needed for us to help you.
                By sending this information, you consent to our using it to respond to your
                enquiry and prepare a plan. We will ask for your permission before sharing it with
                a hospital or doctor.
              </p>

              <h2>5. Who we share information with</h2>
              <p>We share personal information only as needed, including with:</p>
              <ul>
                <li>
                  Hospitals and doctors you agree to be introduced to, so they can review your
                  case and prepare an estimate.
                </li>
                <li>
                  Service providers that help us run the website and communications, such as
                  hosting (Vercel), email delivery (Resend) and Google Sheets for storing
                  enquiries. They may process data on our instructions.
                </li>
                <li>
                  Professional advisers, or authorities, where the law requires it or where it is
                  needed to protect rights and safety.
                </li>
              </ul>
              <p>
                Some of these providers may process information in other countries, including the
                United States and India. Wherever your information goes, we ask providers to use
                appropriate safeguards.
              </p>

              <h2>6. How long we keep information</h2>
              <p>
                We keep enquiry information for as long as needed to respond, arrange your care if
                you choose to proceed, and meet our legal, accounting or dispute-resolution duties.
                After that, we delete it or remove details that identify you.
              </p>

              <h2>7. How we protect information</h2>
              <p>
                We use reasonable technical and organisational steps to protect personal
                information. No method of sending or storing information online is completely
                secure, so we cannot promise absolute security. Please do not send payment details
                or identity documents through the enquiry form.
              </p>

              <h2>8. Your rights</h2>
              <p>
                Depending on where you live, laws such as India&rsquo;s Digital Personal Data
                Protection Act, 2023 or the EU General Data Protection Regulation may give you
                rights to:
              </p>
              <ul>
                <li>Ask for a copy of the personal information we hold about you.</li>
                <li>Ask us to correct information that is wrong or incomplete.</li>
                <li>Ask us to delete your information, or to restrict or object to its use.</li>
                <li>Withdraw your consent at any time.</li>
                <li>Ask for your information in a portable format.</li>
                <li>Complain to your local data protection authority.</li>
              </ul>
              <p>
                To use these rights, contact us using the details below. We may need to confirm
                your identity before we act. If you withdraw consent, we may not be able to answer
                your enquiry or continue helping you.
              </p>

              <h2>9. Children</h2>
              <p>
                This website is meant for adults. If a patient is under 18, a parent or legal
                guardian should send the enquiry and give consent on the patient&rsquo;s behalf.
              </p>

              <h2>10. Cookies and similar technologies</h2>
              <p>
                We do not set advertising or analytics cookies on this website. Our hosting
                provider may use strictly necessary security cookies or keep server logs to protect
                the site. If we add analytics or marketing tools later, we will update this policy
                and, where required, ask for consent first.
              </p>

              <h2>11. Changes to this policy</h2>
              <p>
                We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at
                the top shows when it changed. Please review it again before sending new
                information.
              </p>

              <h2>12. Contact us</h2>
              <p>
                For privacy questions or requests, contact {siteConfig.name}:
              </p>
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
