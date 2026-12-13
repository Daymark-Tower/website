# Daymark Tower website

Studio site and blog for **Daymark Tower**, the independent mobile game studio behind
*Find Hidden Animals: Inkyzoo* (`com.daymarktower.inkyzoo`).

Live at https://daymarktower.vercel.app (Vercel project `daymarktower` on bharadiyabhargav2002@gmail.com's
account; every push to `main` deploys). Built from the same stack and structure as the DuoStrick site,
with its own brand and content: none of DuoStrick's apps, posts, art, AdMob IDs or `app-ads.txt` are carried over.

Next.js 16 (App Router) · React 19 · Tailwind 4 · Markdown blog (gray-matter + marked).

## Run

```bash
npm install
npm run dev     # http://localhost:3001  (3000 is left free for the DuoStrick site)
npm run dev:poll  # same, but polls for changes; use when dev dies with "OS file watch limit reached"
npm run build   # also writes public/sitemap*.xml and robots.txt (next-sitemap, postbuild)
npm run lint
```

Fonts are self-hosted from `app/fonts/` (Bricolage Grotesque and Figtree, OFL, latin subset):
`next/font/google` failed on Vercel's Turbopack build.

## Before going live

`SITE_URL` / `SITE_HOST` in `lib/studio.ts` (and `siteUrl` in `next-sitemap.config.mjs`) point at
`daymarktower.vercel.app`; change all three if a custom domain is added. Still placeholders:

- `SUPPORT_EMAIL`: `hello@daymarktower.com` does not exist yet. Every "Notify me" button is a
  `mailto:` to this address.
- `PLAY_DEV_URL`: `null` until the Play developer account exists. Setting it adds the Google Play
  links to the footer, `/apps` and the Organization schema.
- `app-ads.txt`: add `public/app-ads.txt` with **Daymark Tower's own** AdMob publisher line if a
  game ever ships ads.
- The privacy policy's Inkyzoo section must match the game's Play Data safety form before launch.

## Where things live

- `data/apps.ts`: one `AppEntry` per game. `status: "coming-soon"` shows a "Notify me" button and
  skips the SoftwareApplication schema; switch to `"live"` and set `playStoreUrl` and `storeUpdated`
  on launch day. Icon goes in `public/<id>-icon.png`, screenshots in `public/apps/<id>/`, and the
  optional `gallery` strip (Inkyzoo's worlds) in `public/worlds/`.
- `content/posts/<slug>.md`: blog posts. `category` is one of Devlog, Design, Studio News or
  Tips & Tricks. Tag a post with one of a game's `postTags` to attach that game's CTA.
- `lib/og.tsx`: the shared social card used by every `opengraph-image` route.
- Brand: navy `#12224a`, signal red `#d4422a`, lamp amber `#e9a23b`; Bricolage Grotesque for
  headings, Figtree for text. Logo: `public/daymark-logo.png` (tower with a hiding cat; 512, 192,
  `app/icon.png`, `app/apple-icon.png`), plain tower alternate in `public/daymark-logo-plain.png`.
- Illustrations in `public/art/` were generated with Gemini from `design/gemini/prompts/` via
  `design/gemini/run.sh` (drives the signed-in debug Chrome on :9222 with the Inkyzoo repo's
  `Tools/gemini` scripts). Full-size originals stay in `design/gemini/`; the web copies are trimmed
  at the right and bottom edge to drop Gemini's corner mark.
- Inkyzoo art comes from the game repo (`Game/Inkybeans`): the icon from
  `Art/Gemini/kit4/v02-appicon.png`, screenshots from `Logs/device6/` (a development build) and
  worlds from `Art/Scenes/`. Replace the screenshots with store screenshots before launch.
