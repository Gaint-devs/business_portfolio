<script setup lang="ts">
// Single-page company portfolio — every section is an anchor target for the nav.
import { company, defaultSiteUrl } from '~/data/company'
import { services, solutions, industries } from '~/data/services'
import { workItems } from '~/data/work'

const rawUrl = String(useRuntimeConfig().public.siteUrl || defaultSiteUrl)
const siteUrl = rawUrl.endsWith('/') ? rawUrl.slice(0, -1) : rawUrl

const canonical = `${siteUrl}/`
const ogImageUrl = `${siteUrl}${company.ogImage}`

useSeoMeta({
  title: company.seoTitle,
  description: company.seoDescription,
  keywords: company.keywords.join(', '),
  author: company.name,

  ogType: 'website',
  ogSiteName: company.name,
  ogTitle: company.seoTitle,
  ogDescription: company.seoDescription,
  ogUrl: canonical,
  ogImage: ogImageUrl,
  ogImageType: 'image/png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${company.name} — ${company.tagline}`,
  ogLocale: 'en_US',

  twitterCard: 'summary_large_image',
  twitterTitle: company.seoTitle,
  twitterDescription: company.seoDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: `${company.name} — ${company.tagline}`,

  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
})

/**
 * Structured data — tells search engines what the company is, what it sells
 * and which profiles belong to it.
 */
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${canonical}#organization`,
  name: company.name,
  legalName: company.legalName,
  description: company.seoDescription,
  url: canonical,
  logo: `${siteUrl}/favicon.svg`,
  image: ogImageUrl,
  email: company.contact.email.replace(/[[\]]/g, ''),
  telephone: company.contact.phoneIntl.replace(/[[\]]/g, ''),
  foundingLocation: 'Dhaka, Bangladesh',
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.contact.addressLine,
    addressLocality: company.contact.city,
    addressCountry: 'BD',
  },
  areaServed: 'Worldwide',
  knowsAbout: [...solutions.map((s) => s.name), ...industries],
  sameAs: company.socials.map((s) => s.url),
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: { '@id': `${canonical}#organization` },
    },
  })),
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: company.name,
  url: canonical,
  description: company.seoDescription,
  inLanguage: 'en',
  publisher: { '@id': `${canonical}#organization` },
}

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${company.name} — selected work`,
  itemListElement: workItems.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'SoftwareApplication',
      name: item.title,
      applicationCategory: 'BusinessApplication',
      description: item.description,
      keywords: item.stack.join(', '),
      author: { '@id': `${canonical}#organization` },
      ...(item.liveUrl ? { url: item.liveUrl } : {}),
    },
  })),
}

useHead({
  link: [{ rel: 'canonical', href: canonical }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(organizationSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(websiteSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(portfolioSchema) },
  ],
})
</script>

<template>
  <HeroSection />
  <MarqueeStrip />
  <CompanySection />
  <PartnersSection />
  <ServicesSection />
  <SolutionsSection />
  <WorkSection />
  <ProcessSection />
  <StackSection />
  <EngagementSection />
  <ContactSection />
</template>
