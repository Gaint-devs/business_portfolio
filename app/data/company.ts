/**
 * Company, contact and navigation details.
 * Everything on the site reads from here — edit this file, nothing else.
 *
 * ──────────────────────────────────────────────────────────────────
 * BEFORE GOING LIVE: confirm the four numbers in `stats` are accurate.
 * ──────────────────────────────────────────────────────────────────
 */

export interface SocialLink {
  name: string
  url: string
  /** lucide-vue-next icon name used in components */
  icon: 'Github' | 'Linkedin' | 'Facebook'
  handle: string
}

/** Fallback only — the real value comes from runtimeConfig.public.siteUrl. */
export const defaultSiteUrl = 'https://giantdevs.vercel.app'

export const company = {
  name: 'Giant Devs',
  legalName: 'Giant Devs',
  initials: 'GD',
  tagline: 'Enterprise software, engineered end to end',
  kicker: 'Software engineering company · Dhaka, Bangladesh',
  location: 'Dhaka, Bangladesh',
  timezone: 'GMT+6',

  headline: 'Enterprise software, engineered end to end.',
  headlineAccent: 'engineered end to end',
  subheadline:
    'Giant Devs is a Bangladeshi software engineering company building LMS, SaaS, eCommerce, ERP, CRM and HR platforms for businesses that have outgrown off-the-shelf tools — from system design and architecture through to deployment, optimisation and long-term ownership.',

  /** Short paragraph used in the About section. */
  about: [
    'Giant Devs is a product engineering team based in Dhaka. We design, build and operate the systems companies run on — learning platforms, SaaS products, commerce stacks, internal ERP, CRM and HR tooling — and we stay with them after launch.',
    'We work the way an in-house engineering department works, not the way an outsourcing shop does: one architect owns your system design, one team owns delivery, and every decision is documented so your business is never locked to a single developer.',
    'Our engineers deliver alongside partner firms and in-house product teams — Nextive Solution, bKash, BD Funnel Builder and ManyDial among them — and we ship integrations against the enterprise services the Bangladeshi market actually runs on: mobile financial services, courier networks, voice and SMS platforms, and marketing stacks.',
  ],

  /** Numbers shown in the hero strip — confirm before publishing. */
  stats: [
    { value: '4+', label: 'Years in production', hint: 'Shipping since 2021' },
    { value: '12+', label: 'Platforms delivered', hint: 'LMS · SaaS · CRM · commerce' },
    { value: '25+', label: 'Technologies in use', hint: 'Across the full stack' },
    { value: '100%', label: 'Remote-ready delivery', hint: 'Dhaka-based, globally available' },
  ],

  contact: {
    email: 'info.giantdevs@gmail.com',
    /** Shown to humans */
    phone: '+880 1798-339054',
    /** Used by tel: links */
    phoneIntl: '+8801798339054',
    /** Digits only, used by wa.me */
    whatsapp: '8801798339054',
    addressLine: 'Gulshan 1',
    city: 'Dhaka',
    country: 'Bangladesh',
    hours: 'Sun – Thu, 10:00 – 19:00 (GMT+6)',
    responseTime: 'We reply to every enquiry within one business day.',
  },

  /* ---------------------------- SEO ---------------------------- */
  seoTitle: 'Giant Devs — Enterprise Software Company in Bangladesh',
  seoDescription:
    'Giant Devs is a Bangladeshi software engineering company building LMS, SaaS, eCommerce, ERP, CRM and HR platforms. Project consultation, system design, automation and optimisation for enterprise teams.',
  ogImage: '/og-image.png',
  keywords: [
    'Giant Devs',
    'software company in Bangladesh',
    'enterprise software development Dhaka',
    'custom SaaS development',
    'LMS development company',
    'ERP and CRM development',
    'HR management software',
    'business process automation',
    'system design consultancy',
    'Laravel development company',
    'Nuxt and Vue development',
    'eCommerce development Bangladesh',
  ],

  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Gaint-devs',
      icon: 'Github',
      handle: 'Gaint-devs',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/company/90975028/',
      icon: 'Linkedin',
      handle: 'Giant Devs',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=100065264450163',
      icon: 'Facebook',
      handle: 'Giant Devs',
    },
  ] satisfies SocialLink[],
} as const

export const navLinks = [
  { label: 'Company', href: '#company' },
  { label: 'Partners', href: '#collaborations' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Engage', href: '#engage' },
  { label: 'Contact', href: '#contact' },
] as const
