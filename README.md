# Local Service Business Landing Page

A clean, mobile-first marketing site for a local service business (originally designed for **Arvin Auto & Tire Co.**, an auto repair shop). Built from a Claude Design handoff and ready to deploy to Vercel in one click.

- **Stack:** Next.js 14 (App Router) + React 18 + TypeScript + Tailwind CSS
- **Design:** Bricolage Grotesque + Geist + Geist Mono · cream/ink/red palette · rounded cards
- **One-file config:** edit `config/site.ts` to swap business name, phone, services, testimonials, FAQ, hours, address
- **Form-ready:** plug in Formspree, Zapier, Make, n8n, Google Sheets, or your own email webhook in 30 seconds

---

## Sections included

`TopBar` · `Hero` · `Services` · `Why Choose Us` · `How It Works` · `Quote Form` · `Testimonials` · `FAQ` · `Contact` · `Sticky Call CTA` · `Footer`

The sticky call button is mobile-only and tap-dials your shop. The site is fully responsive: mobile-first at 390px, with breakpoints at `md` (768px) and `lg` (1024px) that switch services to 4-up, how-it-works to 3-up, and reveal a desktop nav.

---

## Quick start

```bash
npm install
cp .env.example .env.local        # optional — only needed for live form submissions
npm run dev
```

Open <http://localhost:3000>.

---

## Customize for your business

**1. Edit `config/site.ts`.** Everything user-facing lives there:

- Business name, tagline, meta description, og:url
- Phone (display + `tel:` href), email, address, hours, open status
- Services grid (8 tiles by default — add/remove freely)
- "Why choose us" reasons
- 3 how-it-works steps
- Testimonials
- FAQ entries
- Form heading, CTA copy, and service dropdown options
- Optional Google Maps embed URL

**2. Update the logo letter.** Change `site.initial` ("A" by default) for the top-bar tile. To swap in an image logo, replace the `<span>` inside [components/TopBar.tsx](components/TopBar.tsx) with `<Image src=… />`.

**3. Choose an icon for each service.** Pick from the `IconName` union in `config/site.ts` (oil, brake, ac, tire, diag, battery, trans, susp, shield, family, check, van, wrench, phone, pin, clock, mail, star, arrow, plus, minus). To add a new icon, drop the SVG path into [components/Icon.tsx](components/Icon.tsx) and extend `IconName`.

**4. Add real photos.** The hero ships with a striped placeholder card on desktop. Replace the decorative block in [components/Hero.tsx](components/Hero.tsx) with `<Image>` from `next/image`.

**5. Swap in a real map.** Set `site.mapEmbedUrl` to a Google Maps embed URL (`https://www.google.com/maps/embed?…`) — the Contact section will render the iframe instead of the stylized placeholder.

**6. Recolor.** The full design palette is in [tailwind.config.ts](tailwind.config.ts) under `theme.extend.colors`. Change `brand`, `navy`, `bg`, `yellow` to match your brand.

---

## Hook up the quote form

The form `POST`s a JSON body to `process.env.NEXT_PUBLIC_QUOTE_ENDPOINT`:

```json
{
  "name": "Maria Lopez",
  "phone": "(661) 555-0123",
  "vehicle": "2014 Honda Civic",
  "service": "Brakes",
  "notes": "Grinding noise…",
  "submittedAt": "2026-05-26T10:32:00.000Z",
  "source": "website-quote-form"
}
```

Pick any service that accepts a JSON webhook. Paste the URL into `.env.local` (or your Vercel project env vars):

```bash
NEXT_PUBLIC_QUOTE_ENDPOINT=https://formspree.io/f/xyzabc123
```

### Integration recipes

| Service          | Endpoint                                                                      | Notes                                                                                       |
| ---------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Formspree**    | `https://formspree.io/f/<your-form-id>`                                       | Free tier ships submissions to your email. Create form at <https://formspree.io>.           |
| **Zapier**       | `https://hooks.zapier.com/hooks/catch/<id>/<token>/`                          | Use the **Webhooks by Zapier → Catch Hook** trigger.                                        |
| **Make.com**     | `https://hook.us1.make.com/<id>`                                              | Use the **Webhooks → Custom webhook** module.                                               |
| **n8n**          | `https://your-n8n.example.com/webhook/quote`                                  | Add a **Webhook** trigger node, set HTTP Method = POST, Response Mode = "On Received".      |
| **Google Sheets**| `https://script.google.com/macros/s/<id>/exec`                                | Use a [Google Apps Script Web App](#google-sheets-via-apps-script) (recipe below).          |
| **Email webhook**| Your own `POST /quote` endpoint                                               | Build with anything (Resend, SendGrid, Postmark, AWS SES). Read `req.body` as JSON.         |

If you leave `NEXT_PUBLIC_QUOTE_ENDPOINT` empty, the form will still show the success state — submissions are logged to the browser console so you can verify the wiring before going live.

### Google Sheets via Apps Script

1. Create a new Google Sheet with columns: `submittedAt`, `name`, `phone`, `vehicle`, `service`, `notes`.
2. **Extensions → Apps Script** and paste:

```js
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    data.submittedAt, data.name, data.phone,
    data.vehicle, data.service, data.notes,
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy → New deployment → Web app** · Execute as: *Me* · Who has access: *Anyone*.
4. Copy the deployment URL into `NEXT_PUBLIC_QUOTE_ENDPOINT`.

### Spam protection

The form includes a hidden honeypot field (`company`) that real users never fill. Bot submissions are silently dropped before the network request. For higher-traffic sites, add Cloudflare Turnstile, hCaptcha, or a rate-limited Next.js Route Handler in front of the webhook.

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new> and import the repo.
3. (Optional) Add `NEXT_PUBLIC_QUOTE_ENDPOINT` under **Environment Variables**.
4. Click **Deploy**.

Build settings are auto-detected (`next build`). No further configuration needed.

### Custom domain

In the Vercel project: **Settings → Domains → Add** — point your DNS at the values Vercel shows.

---

## Project layout

```
.
├── app/
│   ├── globals.css         # Tailwind + small section-specific helpers
│   ├── layout.tsx          # Root layout, fonts, metadata
│   └── page.tsx            # Single landing page — composes all sections
├── components/
│   ├── Contact.tsx         # Navy band with hours, address, map
│   ├── FAQ.tsx             # Accordion with aria-expanded
│   ├── Footer.tsx          # Brand line + certifications
│   ├── Hero.tsx            # Headline, CTAs, trust strip
│   ├── HowItWorks.tsx      # 3-step grid
│   ├── Icon.tsx            # SVG icon library — extend here
│   ├── QuoteForm.tsx       # Submits to NEXT_PUBLIC_QUOTE_ENDPOINT
│   ├── Services.tsx        # 2/4-col service tile grid
│   ├── StickyCall.tsx      # Mobile-only floating call CTA
│   ├── Testimonials.tsx    # Snap-scroll on mobile, grid on desktop
│   ├── TopBar.tsx          # Sticky header with desktop nav
│   ├── WhyChooseUs.tsx     # Dark band, 5 reasons with yellow accents
│   └── ui.tsx              # SectionLabel, H2, Sub, Btn primitives
├── config/
│   └── site.ts             # ← EDIT THIS to make the template yours
├── design_handoff/         # Original Claude Design handoff (reference only)
├── .env.example
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Notes

- The original design specs in `design_handoff/` are kept for reference. They aren't bundled or shipped.
- Phone, address, and BAR registration number in the default config are fabricated for the demo. Replace them before publishing.
- LCP target: < 1.8s on a 4G connection. The page is statically rendered — no client JS on the server-rendered parts beyond the form and FAQ accordion.
- A11y: semantic landmarks (`<header>`, `<main>`, `<footer>`, `<section>`), `aria-expanded` on the FAQ, `aria-label` on the sticky call.

---

## License

MIT — use it, fork it, ship it.
