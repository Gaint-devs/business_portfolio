import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Keep the build dir in the project root (Nuxt 4 defaults it into
  // node_modules/.cache, which breaks asset path resolution in dev on Windows).
  buildDir: '.nuxt',

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Fully static company site. `npm run generate` prerenders every route to
  // plain HTML/CSS/JS in .output/public — no server, no API, no database.
  ssr: true,

  runtimeConfig: {
    public: {
      // Canonical, Open Graph and schema.org URLs are built from this.
      // Explicit env var wins; on Vercel the production domain is picked up
      // automatically so a deploy never advertises a domain that is not live.
      //   NUXT_PUBLIC_SITE_URL=https://giantdevs.com npm run generate
      siteUrl:
        process.env.NUXT_PUBLIC_SITE_URL ||
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
          ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
          : 'https://giantdevs.vercel.app'),
    },
  },

  modules: ['@vueuse/motion/nuxt'],

  css: ['~/styles/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      failOnError: false,
    },
  },

  app: {
    // Subpath hosting (GitHub Pages etc.) — set NUXT_APP_BASE_URL=/repo-name/
    // before `npm run generate`. Cloudflare / Netlify / Vercel need nothing.
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    buildAssetsDir: 'assets',
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#05070e', media: '(prefers-color-scheme: dark)' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
        },
      ],
    },
  },

  features: {
    // Keep the shipped CSS lean.
    inlineStyles: false,
  },
})
