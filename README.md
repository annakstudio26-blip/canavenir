# Canavenir

Website for Canavenir: practical help for people preparing to live in Canada. French (default), English and Arabic (right to left). Designed by AnnakStudio.

Next.js App Router, React, TypeScript, Tailwind CSS, Motion, GSAP, Lenis, Lucide.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

`npm run build && npm start` runs the production version. `npm run lint` and `npx tsc --noEmit` check the code.

## Edit the content

Every text is written once, with its three languages side by side: `l("français", "English", "العربية")`.

| To change | Edit |
| --- | --- |
| Email, Instagram, business facts | `src/lib/site.ts` |
| Menus, buttons, page texts | `src/content/ui.ts` |
| The 10 services and their FAQ | `src/content/services.ts` |
| Arrival plan: stages, questions, tasks | `src/content/planner.ts` |
| Packages, prices, comparison | `src/content/packages.ts` |
| General FAQ | `src/content/faq.ts` |
| Articles | `src/content/articles.ts` |
| Links to official sites | `src/content/links.ts` |
| Privacy, terms, disclaimer | `src/content/legal.ts` |
| Colours, type, window shape | `src/app/globals.css` |
| Temporary logo | `src/components/layout/Logo.tsx`, `src/app/icon.svg` |

- **Prices**: replace `price: null` with a text to show it.
- **Service or guide**: each service has `kind: "guide"` (free information) or `kind: "support"` (something the Canavenir team does). Only set `support` for services the business has confirmed.

## Settings

See `.env.example`. Set `NEXT_PUBLIC_SITE_URL` before the production build: it feeds the canonical addresses, the sitemap and social previews. `NEXT_PUBLIC_*` values are read at build time, so rebuild after changing them.

On Netlify, import the repository and keep the detected Next.js settings. The site uses its Netlify address automatically until `NEXT_PUBLIC_SITE_URL` is set.

### Contact form

`POST /api/inquiry` sends requests to a webhook (`INQUIRY_WEBHOOK_URL`, any CRM or automation tool), to an inbox through Resend, or both. The visitor sees a confirmation only when a destination accepted the request. With nothing configured, the form says the request was not sent and offers a prefilled email.

The rate limit (5 requests per 10 minutes and address) lives in memory, per server instance. Add a firewall rule for a strict limit.

The arrival plan stays in the visitor's browser (`localStorage`). It is only sent if the visitor attaches it to a contact request.

## Confirm before launch

- [ ] Which services the team really delivers, in which cities
- [ ] Package contents and prices
- [ ] WhatsApp number, booking link and form destination
- [ ] Team names, roles, portraits and story (About page shows a placeholder)
- [ ] Legal name, address, and a legal review of privacy, terms and disclaimer (marked as templates)
- [ ] Official logo file
- [ ] Any partnership: confirm wording and logo rights before publishing it
- [ ] The official links, and the general information on SIN, health coverage and taxes
- [ ] English and Arabic proofreading by native speakers

## Images

Photographs come from Unsplash (Unsplash License). `arrivals.jpg`, `first-home.jpg` and `plateau.jpg` were generated with AI (ElevenLabs); the people do not exist, and the disclaimer page says so. Check that the ElevenLabs plan used covers commercial use, or replace them.
