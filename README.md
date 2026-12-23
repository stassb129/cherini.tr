# CHERINI Türkiye

Separate presentation landing page for cherini.tr, built with Next.js 15, React 19, TypeScript, SCSS, GSAP and Lenis. Turkish is the default language; English and Russian are available in the header. Language preference is stored locally.

## Run

```sh
npm ci
npm run dev
```

Use Node 22. Open http://localhost:3001 for development. Production: `npm run build`, then `npm start` (port 3000). `npm run start:preview` uses port 3001.

## Coolify

See [DEPLOYMENT.md](DEPLOYMENT.md) for the Dockerfile build pack, port 3000, `/api/health`, DNS and build variables. `npm ci` uses the committed lockfile. Docker runs the standalone server as a non-root user.

The project lives in `C:/Users/user/Documents/web/cherini.tr` and uses its own installed dependencies and Git repository.

## Content

Manufacturer: MAKRO AYAKKABI İMALAT. Address transcribed from the supplied EAC declaration: Çırpıcı Mahallesi, Karanfil Sokak, No: 12/A, Zeytinburnu, İstanbul, Türkiye. The supplied document is a declaration of conformity, not a Turkish manufacturing licence. The landing does not publish applicant personal information. No invented production statistics, history, customer references or contact details are used.

Photos are illustrative stock images; they do not document the actual factory or products. Replace these before launch with brand photography. Photo sources: Unsplash, David Lezcano (https://unsplash.com/photos/NfZiOJzZgcg); Istanbul and leather texture sources recorded in ASSETS.md.

Search indexing is disabled unless `NEXT_PUBLIC_SITE_ENV=production` is set at build time. `NEXT_PUBLIC_SITE_URL` defaults to `https://cherini.tr`. See `.env.example`. Before a public launch: confirm the official Turkish spelling of the address, replace stock images and add verified business contacts. Russian can be removed from the Locale type, dictionaries, language buttons, persisted-language validation in src/app/page.tsx and src/app/production-content.ts.

## Manufacturing content

Public language choices are TR and EN. Russian translations remain in the source; set `SHOW_RUSSIAN` in `src/lib/locales.ts` to `true` to make RU available again. A previously saved RU preference falls back to Turkish while the flag is off. Document details, identifiers and the document disclosure control have been removed from the public page.

Client-approved terminology: «Зарубежное производство — Турция» / “Offshore manufacturing — Turkey” / “Yurt dışı üretim — Türkiye”. The client supplied the franchise arrangement and requested “stitched in Turkey” wording; these details are separate from the supplied declaration. The public presentation includes business footwear and excludes sports categories. The localized site uses `translate="no"` to avoid browser translation corrupting brand names and language controls.

`src/app/production-content.ts` contains the expanded manufacturing copy in Turkish, English and Russian. Materials, serial-production scope, adult autumn–winter scope, attachment methods and standards references come from the supplied declaration. The manufacturing-stage section is a general explanation, not a verified factory process sheet. Production capacity, delivery times, machinery, minimum orders and private-label services are not asserted. The page does not publish the applicant's personal information or the full unredacted declaration.
