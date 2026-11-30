/** Engineering capability — the stack we build and operate on. */

export interface StackGroup {
  title: string
  icon: 'Server' | 'Layers' | 'Database' | 'Network' | 'Container' | 'Code2'
  items: string[]
}

export const stackGroups: StackGroup[] = [
  {
    title: 'Backend engineering',
    icon: 'Server',
    items: ['Laravel', 'NestJS', 'Node.js', 'Express', 'REST API design', 'Queues & background jobs'],
  },
  {
    title: 'Frontend engineering',
    icon: 'Layers',
    items: ['Nuxt 3 / 4', 'Vue 3', 'Inertia.js', 'Pinia', 'Tailwind CSS', 'Accessible, responsive UI'],
  },
  {
    title: 'Data & persistence',
    icon: 'Database',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Schema design', 'Query optimisation'],
  },
  {
    title: 'Architecture',
    icon: 'Network',
    items: ['Microservices', 'Multi-tenancy', 'WebSockets / Socket.IO', 'Event-driven workflows', 'Third-party APIs'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'Container',
    items: ['Docker', 'Kubernetes', 'CI/CD pipelines', 'Laravel Vapor', 'Serverless deploys', 'Monitoring & logging'],
  },
  {
    title: 'Languages & tooling',
    icon: 'Code2',
    items: ['PHP', 'TypeScript', 'JavaScript', 'SQL', 'Git & GitHub', 'Automated testing'],
  },
]

/** Scrolling capability marquee under the hero. */
export const marquee: string[] = [
  'Laravel',
  'Nuxt',
  'Vue 3',
  'NestJS',
  'TypeScript',
  'Node.js',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Docker',
  'Kubernetes',
  'Socket.IO',
  'REST APIs',
  'Microservices',
  'CI/CD',
  'Multi-tenant SaaS',
  'Payment gateways',
]
