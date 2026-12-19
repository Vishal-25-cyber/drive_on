# Drive ON — Acting Driver & Valet Parking Service (Coimbatore)

Production website for **Drive ON** ("Your Car. Our Driver."), built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, Lucide React, and Resend.

## Pages

- `/` — Home (Hero, 4 highlights, brand intro, safety preview, interactive 5-service discovery, Coimbatore coverage map & ticker, CTA)
- `/about` — About Us (Split-screen narrative, core values, individuals vs. venues & organisers)
- `/services` — Services (Distinct showcases for Acting Driver, Night Safe Drive, Outstation Driver, Valet Parking, Wedding & Event Parking + 14 Coimbatore locations)
- `/why-choose-us` — Why Choose Us ("Safety Is Our Process" interactive 6-step workflow, valet custody rules, driver conduct rules)
- `/careers` — Careers (Acting Driver, Valet Attendant, Parking Supervisor roles, document checklist, validated application form)
- `/contact` — Reach Us (Verified contact directory, enquiry form, interactive Coimbatore coverage map, configurable Google Maps embed slot)

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Pending Business Confirmations

Update `src/lib/site-config.ts` or Vercel environment variables once confirmed:

1. Official email address (`NEXT_PUBLIC_BUSINESS_EMAIL`, `CONTACT_RECEIVER_EMAIL`, `RESEND_API_KEY`, verified `RESEND_FROM_EMAIL`)
2. Confirmed operating hours (`NEXT_PUBLIC_OPERATING_HOURS`)
3. Exact office street address and Google Maps embed URL (`NEXT_PUBLIC_BUSINESS_ADDRESS`, `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`)
4. Owner-approved driver screening steps under Step 3 Check (`siteConfig.safety.additionalScreeningSteps`)
5. Confirmation of WhatsApp Business activation on `86672 99454`
6. Minimum experience confirmation (`2+ years` for Acting Driver, `1+ years` for Parking Supervisor)
