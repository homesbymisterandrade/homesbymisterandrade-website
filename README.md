# Homes by Mr. Andrade website

Bilingual (English / Spanish) website built with **Astro 7**, **Tailwind CSS 4** and a **Cloudflare Pages Function** for the contact and home valuation forms. Design follows the Official Brand Book v2.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build in /dist
```

Node 22 or newer.

## Where to edit things

| What | File |
| --- | --- |
| Phone, broker name, license numbers, email, social links | `src/data/site.ts` |
| Stock photos (temporary) | `src/data/site.ts` (`photos`) |
| All text, English and Spanish | `src/i18n/ui.ts` |
| Testimonials (real ones only, with permission) | `src/i18n/ui.ts` (`testimonials`) |
| Brand colors and fonts | `src/styles/global.css` |
| Mr. Andrade photos | `public/images/` |
| Logos | `public/brand/` |
| TREC IABS form | put the broker-completed PDF at `public/docs/iabs.pdf` |
| Contact form email sending | `functions/api/contact.ts` |

## Pages

| English | Spanish |
| --- | --- |
| `/` | `/es/` |
| `/services/` | `/es/servicios/` |
| `/about/` | `/es/sobre-mr-andrade/` |
| `/contact/` | `/es/contacto/` |
| `/privacy/` | `/es/privacidad/` |

## Before launch checklist

- [ ] Real phone, broker name, TX license and CA DRE numbers in `src/data/site.ts`
- [ ] Broker-completed IABS PDF at `public/docs/iabs.pdf`
- [ ] Sponsoring broker reviews the site (TREC advertising rules)
- [ ] Mr. Andrade approves the quote in the About section
- [ ] Resend API key and email variables set in Cloudflare
- [ ] Replace stock photos with your own when available

## Deploy

Pushing to `main` deploys automatically through Cloudflare Pages. See the Cloudflare section in the project handoff for one-time setup.
