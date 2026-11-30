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

`public/og-image.svg` is the share card source. Facebook and LinkedIn do not
render SVG share images — export it to a 1200×630 **PNG**, save it as
`public/og-image.png`, and change `ogImage` in `app/data/company.ts` to
`/og-image.png`.

## Deployment

The build output in `.output/public` is a plain static site.

- **Netlify** — `netlify.toml` is included (build `npm run generate`, publish
  `.output/public`).
- **Vercel / Cloudflare Pages** — same command and output directory; no extra
  config needed.
- **GitHub Pages** — serve from a subpath with
  `NUXT_APP_BASE_URL=/<repo-name>/ npm run generate`.

Set the live domain at build time so canonical URLs, Open Graph tags and the
schema.org data point at the right host:

```bash
NUXT_PUBLIC_SITE_URL=https://giantdevs.com npm run generate
```

Then update the domain in `public/robots.txt` and `public/sitemap.xml` too.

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
