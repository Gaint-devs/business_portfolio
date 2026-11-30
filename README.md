# Giant Devs — business portfolio

Single-page company portfolio for **Giant Devs**, a Bangladeshi software
engineering company. Static site: Nuxt 4 + Vue 3 + Tailwind CSS 4, prerendered
to plain HTML/CSS/JS — no server, no API, no database.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build into .output/public
npm run typecheck
```

## Before publishing — confirm these

Contact details in `app/data/company.ts` are filled in (info.giantdevs@gmail.com,
+880 1798-339054, Gulshan 1, Dhaka). Still unverified:

| Field | Where it appears |
| --- | --- |
| `stats` | Hero stat strip — 4+ years, 12+ platforms, 25+ technologies are placeholders |

Also review these client-facing claims:

- `partners` in `app/data/work.ts` — the named collaborators (Nextive Solution,
  bKash, BD Funnel Builder, ManyDial) appear in the Partners section, in the
  company narrative and in the nav. Confirm that each company is happy to be named publicly.
- `integrations` in `app/data/work.ts` — trim any platform the company does not
  actually integrate against.
- `app/data/work.ts` project outcomes — replace with real, quotable metrics
  when the clients approve them.

## Where the content lives

| File | Content |
| --- | --- |
| `app/data/company.ts` | Name, contact, stats, SEO, social links, nav |
| `app/data/services.ts` | 9 services, 6 solution categories, process, engagement models, pillars, industries |
| `app/data/work.ts` | Selected work, partners, integrations |
| `app/data/stack.ts` | Technology groups and the hero marquee |

Components read from those files only — to change copy, edit the data, not the
components. Project cover images live in `public/images/work/`.

## Social links

- Facebook — <https://www.facebook.com/profile.php?id=100065264450163>
- LinkedIn — <https://www.linkedin.com/company/90975028/>
- GitHub — <https://github.com/Gaint-devs>

## Open Graph image

`public/og-image.png` (1200×630) is the Facebook / LinkedIn / X share card.
Its source is `scripts/og-image.html` — edit that, then re-render it with
headless Chrome:

```bash
chrome --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --virtual-time-budget=6000 \
  --window-size=1200,630 --screenshot=public/og-image.png \
  scripts/og-image.html
```

Share scrapers will not render SVG — the image must stay a PNG or JPEG.

Scrapers cache aggressively — after redeploying, re-scrape the URL in the
[Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and
[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Deployment

The build output in `.output/public` is a plain static site.

- **Netlify** — `netlify.toml` is included (build `npm run generate`, publish
  `.output/public`).
- **Vercel / Cloudflare Pages** — same command and output directory; no extra
  config needed.
- **GitHub Pages** — serve from a subpath with
  `NUXT_APP_BASE_URL=/<repo-name>/ npm run generate`.

The site URL used for canonical links, Open Graph tags, schema.org data,
`robots.txt` and `sitemap.xml` resolves in this order:

1. `NUXT_PUBLIC_SITE_URL` — set this once a custom domain is live.
2. `VERCEL_PROJECT_PRODUCTION_URL` — supplied automatically by Vercel.
3. `https://giantdevs.vercel.app` — the fallback.

So Vercel needs no configuration today. When giantdevs.com goes live, add
`NUXT_PUBLIC_SITE_URL=https://giantdevs.com` as a build environment variable —
`robots.txt` and `sitemap.xml` are regenerated from it on every build by
`scripts/seo-files.mjs`.

## Notes for this machine

- `vite` is pinned to `7.1.5` in `overrides`. npm otherwise installs vite 8 as a
  peer, which pulls rolldown and crashes on config load
  (`Class extends value undefined`).
- `@oxc-parser`, `@oxc-minify` and `@oxc-transform` need their
  `binding-wasm32-wasi` packages present: Windows Smart App Control blocks the
  native `.node` bindings, and napi-rs then falls back to wasm.

## Contact form

The form has no backend — on submit it opens the visitor's mail client with the
brief pre-filled. To collect submissions server-side instead, point the form at
a form service (Formspree, Netlify Forms) or a small API route in `server/`.
