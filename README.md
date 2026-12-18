# CareBridge India — medical tourism lead website

A fast, mobile-friendly lead-generation website for a medical tourism facilitator in India.

- **Stack:** Next.js (App Router) + Tailwind CSS, ready for Vercel
- **Pages:** Home, Treatments, Contact / Free Quote, Privacy Policy, Terms of Service
- **Lead capture:** Google Sheets (Apps Script webhook) + email notification (Resend)
- **No database:** leads go straight to your Sheet and your inbox
- **Company details:** all placeholders live in `src/config/site.ts`

> **Placeholders:** Before going live, change the company name, email, phone and WhatsApp number in `src/config/site.ts`. Also read the Privacy Policy and Terms templates and get them reviewed for your business.

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # then fill in values when you have them
npm run dev
```

Open <http://localhost:3000>.

**No keys yet?** The form still works in local development. It shows the success message and logs the enquiry in the terminal instead of sending it. In production, at least one delivery channel must be configured.

Checks:

```bash
npm run typecheck
npm run lint
npm run build
npm start        # serves the production build on http://localhost:3000
```

---

## 2. Change your company details

Edit `src/config/site.ts`:

```ts
name: "CareBridge India",
email: "hello@carebridgeindia.example",
phone: "+91 00000 00000",
whatsapp: "910000000000", // digits only, country code first
```

The header, footer, WhatsApp button, contact page, legal pages, metadata and email template all read from this file. Treatment names, descriptions and form options are in `src/data/treatments.ts` and `src/data/form-options.ts`.

---

## 3. Set up Google Sheets

1. Create a new Google Sheet (for example, "Medical tourism leads").
2. Open **Extensions → Apps Script**.
3. Delete the sample code and paste the contents of `scripts/google-apps-script.gs`.
4. Create a shared secret and put it in `SHARED_SECRET` at the top of the script:

   ```bash
   openssl rand -hex 24
   ```

5. Click **Deploy → New deployment → Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Click **Deploy** and allow access when Google asks. (Google shows a warning because the script is yours; choose **Advanced → Go to project (unsafe)** to continue.)
7. Copy the **Web app URL** (it ends with `/exec`).
8. Put the URL and the same secret in `.env.local`:

   ```bash
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/XXXXXXXX/exec
   GOOGLE_SHEETS_WEBHOOK_SECRET=the-same-long-random-value
   ```

9. Test it: open the `/exec` URL in a browser. You should see
   `{"ok":true,"message":"Enquiry webhook is running."}`

New leads go to a tab named **Leads**, which the script creates with headers on the first submission. If you edit the script later, use **Deploy → Manage deployments → Edit → New version → Deploy**.

---

## 4. Set up email notifications with Resend

1. Create a Resend account at <https://resend.com> and create an API key.
2. Verify your sending domain in Resend (Domains → Add domain → add the DNS records).
3. For a quick test before you verify a domain, you can use `RESEND_FROM="CareBridge India <onboarding@resend.dev>"`. Resend only delivers this test sender to the email address that owns the Resend account.
4. Fill in `.env.local`:

   ```bash
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
   RESEND_FROM="CareBridge India <leads@yourdomain.com>"
   LEAD_NOTIFY_EMAIL=you@yourdomain.com
   ```

`Reply-To` is set to the patient's email, so you can reply to the notification directly. To notify more than one inbox, separate addresses with commas in `LEAD_NOTIFY_EMAIL`.

---

## 5. How lead capture works

- `src/app/api/leads/route.ts` receives the form, checks a hidden honeypot field, validates every field on the server, and applies a rate limit of 5 valid enquiries per IP every 10 minutes.
- `src/lib/notify.ts` sends the lead to Google Sheets and Resend at the same time.
- If one channel fails but the other succeeds, the visitor sees the success message and the failure is logged in your Vercel function logs.
- If both fail, the visitor sees an error and can try again or use WhatsApp/email.
- In production with no provider configured, the API returns a clear "not ready" error and logs which env vars are missing. It never shows a fake success.

**Rate-limit note:** the basic rate limit is stored in memory for each server instance. It slows casual spam, but it is not a global limit across all Vercel instances. For stronger protection later, connect a shared store such as Upstash Redis.

**Medical report upload was skipped.** Vercel Functions accept request bodies up to 4.5 MB by default, so a 5 MB PDF/JPG cannot pass through the default API route reliably. The form instead tells patients that reports can follow by email or WhatsApp after the first reply. To add uploads later, use direct browser-to-storage uploads (for example Vercel Blob client uploads) and store only the file link with the lead.

---

## 6. Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel link

vercel env add NEXT_PUBLIC_SITE_URL production
vercel env add GOOGLE_SHEETS_WEBHOOK_URL production
vercel env add GOOGLE_SHEETS_WEBHOOK_SECRET production
vercel env add RESEND_API_KEY production
vercel env add RESEND_FROM production
vercel env add LEAD_NOTIFY_EMAIL production

vercel --prod
```

Paste each value when prompted. Repeat the `vercel env add ... preview` commands if you also want working leads on preview deployments. `NEXT_PUBLIC_SITE_URL` must be your final URL, for example `https://your-domain.com` (no trailing slash).

### Option B — Vercel dashboard

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Add the six environment variables above under **Settings → Environment Variables**.
4. Click **Deploy**.

### After the first deploy

1. Open the live URL and submit a test enquiry.
2. Check the Google Sheet for a new row and your inbox for the Resend email.
3. Add your custom domain in Vercel → **Settings → Domains**.
4. Update `NEXT_PUBLIC_SITE_URL` to the custom domain and redeploy.
5. Run `npm run build` before each deploy if you want to catch errors locally.

Quick verification commands after deploy:

```bash
curl -s https://your-domain.com/api/leads \
  -H 'Content-Type: application/json' \
  -d '{"fullName":"Test Patient","country":"United States","email":"test@example.com","phone":"+1 555 123 4567","whatsapp":"","treatment":"ivf","description":"Testing the live enquiry form end to end.","contactMethod":"email","bestTime":"anytime","consent":true}'
```

Expected: `{"ok":true}`. Delete the test row from your Sheet afterwards.

---

## 7. Project map

```text
src/
  app/
    page.tsx                 Home
    treatments/page.tsx      Treatments
    contact/page.tsx         Contact / Free Quote
    privacy/page.tsx         Privacy Policy
    terms/page.tsx           Terms of Service
    api/leads/route.ts       Lead API (validation, honeypot, rate limit, delivery)
    opengraph-image.tsx      Social share image
    sitemap.ts, robots.ts, manifest.ts, icon.svg
    layout.tsx, globals.css
  components/                Header, footer, form, cards, FAQ, floating buttons
  config/site.ts             Company name and contact placeholders
  data/                      Treatments, countries, contact options
  lib/                       Validation, Google Sheets + Resend delivery, SEO helper
scripts/google-apps-script.gs  Paste into Google Apps Script
```

## 8. Notes on content and compliance

- Cost ranges on the site (50–80% lower, and the comparison card) are marked as illustrative examples, not quotes or guarantees.
- The footer, Privacy Policy and Terms say clearly that you are a facilitator, not a hospital or doctor, and that no medical advice or guaranteed outcomes are given.
- The privacy and terms pages are plain-language templates. They are not legal advice. Have a lawyer review them for your business, the countries you serve, and current Indian and international data protection rules before you rely on them.
- The site sets no analytics or advertising cookies. If you add tracking later, update the Privacy Policy.

## 9. Useful commands

```bash
npm run dev         # local development server
npm run typecheck   # TypeScript check
npm run lint        # ESLint
npm run build       # production build
npm start           # run the production build locally
vercel --prod       # deploy to Vercel (after linking and setting env vars)
```
