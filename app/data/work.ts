/**
 * Selected work, partners and integrations.
 *
 * cover: drop an image in /public/images/work/ and reference it as
 *        '/images/work/my-shot.webp'. Leave it as '' to fall back to the
 *        generated gradient cover.
 *
 * NOTE: `partners` and `integrations` are client-facing claims — trim any
 * entry the company does not currently work with before publishing.
 */

export type WorkCategory = 'SaaS' | 'Education' | 'eCommerce' | 'CRM' | 'ERP'

export interface WorkItem {
  id: string
  title: string
  /** One-line positioning used as the card subtitle */
  sector: string
  description: string
  cover: string
  stack: string[]
  category: WorkCategory
  /** Short, concrete capability highlights */
  highlights: string[]
  /** What the platform changed for the client */
  outcome: string
  year: string
  liveUrl: string
  featured?: boolean
}

export const workItems: WorkItem[] = [
  {
    id: 'bd-funnel-builder',
    title: 'BD Funnel Builder',
    sector: 'eCommerce SaaS platform',
    description:
      'A multi-tenant drag-and-drop website and funnel builder for eCommerce businesses, with a full CMS, built-in CRM and automated order and courier workflows running on a microservice architecture.',
    cover: '/images/work/bd-funnel-builder.webp',
    stack: ['Laravel', 'Node.js', 'Nuxt', 'Docker', 'MySQL'],
    category: 'SaaS',
    highlights: [
      'Drag-and-drop page & funnel builder',
      'CMS, CRM and admin consoles',
      'Automated order and courier handling',
    ],
    outcome: 'Merchants launch and operate a complete storefront without a developer.',
    year: '2023 — present',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'mcq-boss',
    title: 'MCQ Boss',
    sector: 'Assessment & test preparation',
    description:
      'An online MCQ and exam-preparation platform with managed question banks, timed mock tests and per-student performance analytics, served by a fully typed API.',
    cover: '/images/work/mcq-boss.webp',
    stack: ['Nuxt', 'NestJS', 'TypeScript', 'MongoDB'],
    category: 'Education',
    highlights: ['Question bank management', 'Timed mock examinations', 'Performance analytics'],
    outcome: 'Thousands of practice questions delivered with instant, per-topic scoring.',
    year: '2025',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'ota-crm',
    title: 'OTA CRM',
    sector: 'Travel & hospitality',
    description:
      'A customer relationship platform for the travel and OTA sector with real-time task tracking, event generation and review modules pushed over WebSockets.',
    cover: '/images/work/ota-crm.webp',
    stack: ['NestJS', 'Nuxt', 'Socket.IO', 'TypeScript'],
    category: 'CRM',
    highlights: ['Real-time task tracking', 'Automated event generation', 'Review & feedback modules'],
    outcome: 'Agents see pipeline changes the moment they happen, with no manual refresh.',
    year: '2024',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'coaching-manager',
    title: 'Coaching Manager',
    sector: 'Education operations',
    description:
      'An operations system for coaching centres covering batches, student enrolment, attendance, fee collection and reporting, with role-based administrative tooling.',
    cover: '/images/work/coaching-manager.webp',
    stack: ['Laravel', 'Inertia.js', 'Vue 3', 'MySQL', 'Tailwind CSS'],
    category: 'ERP',
    highlights: ['Batch & enrolment management', 'Attendance and fee tracking', 'Role-based access control'],
    outcome: 'Branch operations moved off spreadsheets and onto a single audited system.',
    year: '2024',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'online-lms',
    title: 'Online LMS Platform',
    sector: 'Learning management',
    description:
      'A learning management system for course delivery, examination modules, subscriptions and payments, with separate instructor and administrator tooling.',
    cover: '/images/work/online-lms.webp',
    stack: ['Laravel', 'Nuxt', 'MySQL'],
    category: 'Education',
    highlights: ['Course delivery & exams', 'Subscriptions and payments', 'Instructor dashboards'],
    outcome: 'Course sales, delivery and assessment run in one platform.',
    year: '2023',
    liveUrl: '',
  },
  {
    id: 'admission-assistant',
    title: 'Admission Assistant',
    sector: 'EdTech discovery platform',
    description:
      'A student admission guidance platform helping applicants explore institutions and courses, check eligibility and follow the admission process step by step.',
    cover: '/images/work/admission-assistant.webp',
    stack: ['Nuxt', 'Laravel', 'MySQL', 'Tailwind CSS'],
    category: 'Education',
    highlights: ['Institution & course discovery', 'Eligibility checking', 'Guided admission workflow'],
    outcome: 'Applicants self-serve answers that previously needed a counsellor call.',
    year: '2025',
    liveUrl: '',
  },
]

/* ------------------------------------------------------------------ */

export interface Partner {
  name: string
  /** Two-letter monogram shown on the card */
  initials: string
  kind: string
  role: string
}

/** Companies we collaborate with on enterprise delivery. */
export const partners: Partner[] = [
  {
    name: 'Nextive Solution',
    initials: 'NS',
    kind: 'Engineering collaboration',
    role: 'Joint enterprise delivery — shared architecture and embedded engineering teams.',
  },
  {
    name: 'bKash',
    initials: 'bK',
    kind: 'Enterprise collaboration',
    role: 'Mobile financial services work — payment flows, reconciliation and merchant integration.',
  },
  {
    name: 'BD Funnel Builder',
    initials: 'BD',
    kind: 'Product collaboration',
    role: 'eCommerce SaaS — funnel and storefront platform engineering.',
  },
  {
    name: 'ManyDial',
    initials: 'MD',
    kind: 'Platform collaboration',
    role: 'Programmable voice — automated call flows, IVR, cloud call centre and SMS wired into business systems.',
  },
]

/** Platforms and services our integrations are built against. */
export const integrations: string[] = [
  'bKash',
  'Nagad',
  'SSLCommerz',
  'Stripe',
  'Courier & logistics APIs',
  'SMS & voice gateways',
  'Meta Conversions API',
  'Google Analytics 4',
]
