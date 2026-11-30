/** Services, solutions, process and engagement content — static data, edit freely. */

export type ServiceIcon =
  | 'Compass'
  | 'Workflow'
  | 'Boxes'
  | 'Building2'
  | 'Users'
  | 'IdCard'
  | 'Globe'
  | 'Gauge'
  | 'PencilRuler'

export interface Service {
  title: string
  description: string
  icon: ServiceIcon
  points: string[]
}

/**
 * The nine core service lines. Order matters — the first three are what most
 * enquiries start with.
 */
export const services: Service[] = [
  {
    title: 'Project & Product Consultation',
    description:
      'Before a line of code is written we map the business process, the data it produces and the decisions it should drive — then scope the build into phases you can fund and measure.',
    icon: 'Compass',
    points: ['Discovery & requirement mapping', 'Scope, phasing & estimation', 'Build vs. buy assessment'],
  },
  {
    title: 'System Design & Architecture',
    description:
      'Architecture that holds up as the business grows: clean domain boundaries, a data model that will not need rewriting, and the integration contracts your other systems depend on.',
    icon: 'PencilRuler',
    points: ['Domain & database design', 'API contracts & service splits', 'Scalability and failure planning'],
  },
  {
    title: 'Business Process Automation',
    description:
      'The manual work between your teams — approvals, reconciliation, order routing, reporting, notifications — rebuilt as reliable background workflows that run without anyone chasing them.',
    icon: 'Workflow',
    points: ['Workflow & approval engines', 'Scheduled jobs and queues', 'Courier, SMS & payment automation'],
  },
  {
    title: 'ERP Platforms',
    description:
      'Operations, inventory, procurement, accounting and reporting in one system that reflects how your company actually runs, instead of forcing your company into someone else’s template.',
    icon: 'Building2',
    points: ['Inventory & procurement', 'Accounting & reporting modules', 'Multi-branch, multi-currency'],
  },
  {
    title: 'CRM Systems',
    description:
      'Pipelines, lead routing, follow-up automation and customer history in one place — with real-time task tracking and dashboards that tell managers where every deal stands.',
    icon: 'Users',
    points: ['Lead capture & pipeline stages', 'Task tracking in real time', 'Sales & service dashboards'],
  },
  {
    title: 'HR Management Systems',
    description:
      'Employee records, attendance, leave, payroll inputs, appraisals and org structure — role-secured, auditable and connected to the rest of your stack.',
    icon: 'IdCard',
    points: ['Attendance & leave workflows', 'Payroll inputs & payslips', 'Appraisal and role management'],
  },
  {
    title: 'Custom Product Engineering',
    description:
      'Greenfield products built from scratch — from the first wireframe to a deployed, monitored, documented platform with a roadmap you own.',
    icon: 'Boxes',
    points: ['Scratch builds, start to launch', 'Multi-tenant SaaS foundations', 'Documented handover'],
  },
  {
    title: 'Corporate Web & Brand Presence',
    description:
      'Business portfolios, corporate sites and landing systems engineered for speed and search — built on the same stack as our products, so marketing never waits on engineering.',
    icon: 'Globe',
    points: ['Company & portfolio sites', 'SEO, schema & Core Web Vitals', 'Funnel and campaign pages'],
  },
  {
    title: 'Optimisation & Platform Rescue',
    description:
      'We take over existing systems: profile the slow paths, pay down the critical debt, fix what is broken and hand back a platform your team can move on again — with before and after numbers.',
    icon: 'Gauge',
    points: ['Performance & query tuning', 'Legacy code rescue', 'Maintenance & support retainers'],
  },
]

/* ------------------------------------------------------------------ */

export type SolutionIcon =
  | 'GraduationCap'
  | 'Layers'
  | 'ShoppingCart'
  | 'Network'
  | 'LineChart'
  | 'Headset'

export interface Solution {
  name: string
  blurb: string
  icon: SolutionIcon
  capabilities: string[]
}

/** Platform categories we have production experience in. */
export const solutions: Solution[] = [
  {
    name: 'Learning & Assessment (LMS)',
    blurb:
      'Course delivery, question banks, timed examinations, subscriptions and analytics — including IELTS and admissions-focused platforms built for Bangladeshi institutions.',
    icon: 'GraduationCap',
    capabilities: ['Course & batch delivery', 'Exam engine & question banks', 'IELTS / test-prep modules', 'Instructor dashboards'],
  },
  {
    name: 'SaaS Products',
    blurb:
      'Multi-tenant platforms with billing, plans, role-based access, admin tooling and the automation that keeps operations running without manual intervention.',
    icon: 'Layers',
    capabilities: ['Tenancy & plan management', 'Subscriptions & billing', 'Usage metering', 'Admin & analytics consoles'],
  },
  {
    name: 'eCommerce & Commerce Ops',
    blurb:
      'Storefronts, funnel builders, checkout and the operational layer behind them — order routing, courier handovers, returns and reconciliation.',
    icon: 'ShoppingCart',
    capabilities: ['Storefront & page builders', 'Checkout & payment gateways', 'Order & courier automation', 'Inventory sync'],
  },
  {
    name: 'Enterprise Integration',
    blurb:
      'Connecting the systems that do not talk to each other: mobile financial services, courier networks, SMS gateways, ERPs and third-party APIs, with webhooks and reconciliation handled properly.',
    icon: 'Network',
    capabilities: ['Payment & MFS integrations', 'Voice, IVR & call-centre APIs', 'Courier & logistics APIs', 'Webhooks & reconciliation'],
  },
  {
    name: 'Data, Tracking & Reporting',
    blurb:
      'Dashboards leadership trusts, plus marketing measurement done correctly — server-side conversion tracking, consent handling and reporting that reconciles with finance.',
    icon: 'LineChart',
    capabilities: ['Operational dashboards', 'Server-side conversion tracking', 'GA4 / GTM architecture', 'Scheduled reports'],
  },
  {
    name: 'Managed Support & SRE',
    blurb:
      'Once a platform is live it needs owners: monitoring, releases, backups, incident response and a roadmap that keeps moving quarter after quarter.',
    icon: 'Headset',
    capabilities: ['Monitoring & alerting', 'CI/CD and release management', 'Backups & recovery drills', 'Quarterly roadmap reviews'],
  },
]

/* ------------------------------------------------------------------ */

export interface ProcessStep {
  step: string
  title: string
  description: string
  deliverable: string
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Workshops with the people who will use the system. We document the current process, the constraints and the numbers success will be measured against.',
    deliverable: 'Requirement brief & success metrics',
  },
  {
    step: '02',
    title: 'Architect',
    description:
      'Data model, service boundaries, integration contracts and infrastructure plan — reviewed with your team before estimation is finalised.',
    deliverable: 'System design document & phased estimate',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Two-week increments against a visible board. Every increment is deployed to a staging environment you can open, click and comment on.',
    deliverable: 'Working software, every sprint',
  },
  {
    step: '04',
    title: 'Harden',
    description:
      'Load and edge-case testing, access control review, backup and recovery drills, performance budgets and documentation written for your team.',
    deliverable: 'Release checklist & handover docs',
  },
  {
    step: '05',
    title: 'Operate & scale',
    description:
      'Monitoring, incident response and a standing roadmap. We stay accountable for uptime and for the next phase of the product.',
    deliverable: 'SLA, monitoring & roadmap',
  },
]

/* ------------------------------------------------------------------ */

export interface Engagement {
  name: string
  summary: string
  bestFor: string
  includes: string[]
  featured?: boolean
}

export const engagements: Engagement[] = [
  {
    name: 'Consultation & System Design',
    summary:
      'A fixed-length engagement that turns an idea or a problem into an architecture, a scope and a credible plan — whether or not we build it.',
    bestFor: 'Teams deciding what to build, or why the current system keeps breaking',
    includes: [
      'Discovery workshops',
      'System design document',
      'Phased scope & estimate',
      'Technology recommendation',
    ],
  },
  {
    name: 'Fixed-Scope Product Build',
    summary:
      'A defined platform delivered end to end on an agreed scope, timeline and budget, with staged milestones and a documented handover.',
    bestFor: 'Funded projects with a clear outcome and a deadline',
    includes: [
      'Design, build, test, deploy',
      'Milestone-based billing',
      'Staging environment access',
      '30 days post-launch support',
    ],
    featured: true,
  },
  {
    name: 'Dedicated Engineering Squad',
    summary:
      'A standing team — engineers, an architect and a delivery lead — working as your extended department against your roadmap and your board.',
    bestFor: 'Product companies that need continuous capacity',
    includes: [
      'Monthly retained capacity',
      'Your tools, your board',
      'Architect oversight included',
      'Scale up or down quarterly',
    ],
  },
  {
    name: 'Optimisation Sprint',
    summary:
      'A short, measured intervention on a system you already run: find the bottlenecks, fix the worst of them, and report the before and after.',
    bestFor: 'Live platforms that are slow, fragile or expensive to run',
    includes: [
      'Performance & code audit',
      'Prioritised fix list',
      'Implementation of critical fixes',
      'Benchmarked results report',
    ],
  },
]

/* ------------------------------------------------------------------ */

export interface Pillar {
  title: string
  description: string
  icon: 'ShieldCheck' | 'Handshake' | 'Target' | 'Lock'
}

export const pillars: Pillar[] = [
  {
    title: 'Senior ownership, not hand-offs',
    description:
      'An architect owns your system for the life of the engagement. You are never explaining your business again to a new developer.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Enterprise-grade integration',
    description:
      'We build against the services the market runs on — mobile financial services, courier networks, SMS and marketing platforms — in direct collaboration with the companies behind them.',
    icon: 'Handshake',
  },
  {
    title: 'Measured outcomes',
    description:
      'Every engagement starts with the numbers it is meant to move, and every optimisation ships with a before-and-after benchmark.',
    icon: 'Target',
  },
  {
    title: 'No vendor lock-in',
    description:
      'Your repositories, your infrastructure accounts, your documentation. We write code your own team can take over, and we document it so they can.',
    icon: 'Lock',
  },
]

/* ------------------------------------------------------------------ */

export const industries: string[] = [
  'Education & test preparation',
  'Financial services & fintech',
  'Retail & eCommerce',
  'Travel & hospitality',
  'Logistics & courier',
  'Healthcare & diagnostics',
  'Manufacturing & distribution',
  'Agencies & marketing',
]
