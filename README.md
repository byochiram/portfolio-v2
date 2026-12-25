# KakRos portfolio

Portfolio of Rosidah Rahmati, live at https://kakros.id. Next.js; one static page.

## The page

- Sections: introduction, Selected work (at NOV XL Systems), Other projects, Skills,
  Background (education and certificates), Contact.
- Each case opens in a dialog on the same page (`components/CaseProvider.tsx`), with
  Overview, Process and Gallery tabs. The name, role, stack and tabs stay at the top of
  the dialog while the content under them scrolls. Its address is `/#case-<slug>`, so a link to a
  case can be shared, and the browser's Back button closes it.
- Games have a case too, plus a Play link that opens the game in a new tab.
- On a first visit a short greeting curtain (nine languages) plays once per browser
  session (`components/Intro.tsx`); a direct link to a case skips it.
- The navigation bar floats at the top and underlines the section being read; on
  screens up to 760px wide it folds into a menu button.

Colours: deep green with a lime accent, both set at the top of `app/globals.css`.
Typeface: Libre Franklin, kept in `app/fonts/` (SIL Open Font License,
`app/fonts/OFL.txt`).

## Run locally

1. Install Node.js 20 or newer.
2. Run:

```bash
npm install
npm run dev
```

3. Open `http://localhost:3000`.

Stop `npm run dev` before running `npm run build`: both write to `.next`, and a build
under a running dev server leaves it serving a broken cache.

## Edit the content

All text lives in `data/portfolio.ts`. To add a project, add an entry to `projects`:

- `slug` becomes the case address, `/#case-<slug>`
- `group: "nov"` puts it under Selected work, where `feature` fills its panel
- Other projects shows only the slugs listed in `shownOther` at the end of the file,
  in that order, each with a short context label
- `cover` is the image on the card and in the case; without it `previewUrl` is used
- `process` and `screenshots` are optional; a tab appears only when there is something in it

Images go in `public/projects/<name>/`. Use fictional data in screenshots of company
systems: this repository is public.

Styles are in `app/globals.css`, with the colours at the top.

## Deployment

Deployed to Vercel with the default Next.js settings. Two things in this project
need a Node runtime, so a plain static host will not do:

- `next/image` optimises the hero portrait per screen size. Without a server it
  falls back to shipping the full 923&times;1416 file to every device.
- The `headers()` block in `next.config.ts` carries the Content-Security-Policy,
  `Permissions-Policy` and HSTS. On a static host those headers have to be moved
  into the host's own config instead.

Steps:

1. Import `byochiram/portfolio-v2` into Vercel. Framework detection picks up
   Next.js; no build settings need changing.
2. Add `kakros.id` under Project Settings &rarr; Domains, then point the domain's
   DNS at Vercel as instructed there.
3. Leave `NEXT_PUBLIC_SITE_URL` unset. `app/layout.tsx` already falls back to
   `https://kakros.id`, so Open Graph URLs are correct without it. Only set it if
   the domain changes, or to make previews advertise their own `vercel.app` URL.
4. After the first deploy, open the site and each of the four games once and
   check the console. The CSP also applies to the bundled game pages, and they
   register service workers.

`Strict-Transport-Security` is sent without `preload`. Add it only when you are
sure `kakros.id` will stay HTTPS-only, because preload lists are slow to undo.
