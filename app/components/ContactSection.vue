<script setup lang="ts">
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Github,
  Linkedin,
  Facebook,
} from 'lucide-vue-next'
import { company } from '~/data/company'

const socialIcons = { Github, Linkedin, Facebook }

/**
 * Placeholder values in data/company.ts are written as [like this] so they are
 * obvious on the page — strip the brackets before putting them in a link.
 */
const clean = (value: string) => value.replace(/[[\]]/g, '').replace(/\s|-/g, '')
const mailTo = computed(() => `mailto:${company.contact.email.replace(/[[\]]/g, '')}`)
const telTo = computed(() => `tel:${clean(company.contact.phoneIntl)}`)
const whatsAppTo = computed(() => `https://wa.me/${clean(company.contact.whatsapp)}`)

const channels = computed(() => [
  { icon: Mail, label: 'Email', value: company.contact.email, href: mailTo.value },
  { icon: Phone, label: 'Phone', value: company.contact.phone, href: telTo.value },
  {
    icon: MapPin,
    label: 'Office',
    value: `${company.contact.addressLine}, ${company.contact.city}, ${company.contact.country}`,
    href: '',
  },
  { icon: Clock, label: 'Hours', value: company.contact.hours, href: '' },
])

/* ----------------------------- Form ----------------------------- */
const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
})

const serviceOptions = [
  'Project & product consultation',
  'System design & architecture',
  'Business process automation',
  'ERP / CRM / HR platform',
  'LMS or SaaS product',
  'eCommerce platform',
  'Optimisation of an existing system',
  'Something else',
]

const budgetOptions = [
  'Not decided yet',
  'Under BDT 3 lakh',
  'BDT 3 – 10 lakh',
  'BDT 10 – 25 lakh',
  'Above BDT 25 lakh',
  'Monthly retainer',
]

/**
 * Static site — no API. The form composes a pre-filled email and hands it to
 * the visitor's mail client, so nothing is lost and no backend is needed.
 */
function submit() {
  const lines = [
    `Name: ${form.name}`,
    `Company: ${form.company || '—'}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone || '—'}`,
    `Service: ${form.service || '—'}`,
    `Budget: ${form.budget || '—'}`,
    '',
    form.message,
  ]

  const subject = encodeURIComponent(
    `Project enquiry — ${form.company || form.name || 'New enquiry'}`,
  )
  const body = encodeURIComponent(lines.join('\n'))

  window.location.href = `${mailTo.value}?subject=${subject}&body=${body}`
}
</script>

<template>
  <section id="contact" class="section-y relative overflow-hidden">
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div
        class="absolute left-1/2 top-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[130px]"
      />
    </div>

    <div class="container-x">
      <div class="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <!-- Pitch + channels -->
        <div>
          <SectionHeading
            eyebrow="Start a conversation"
            title="Tell us what the system has to do."
            description="Send us the problem, the constraints and the deadline. We reply with an honest read on scope, approach and what it would take to build it properly."
          />

          <dl class="mt-8 grid gap-3 sm:grid-cols-2">
            <div
              v-for="channel in channels"
              :key="channel.label"
              class="surface-card flex items-start gap-3 p-4"
            >
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-2 text-brand-400">
                <component :is="channel.icon" class="h-4 w-4" />
              </span>
              <div class="min-w-0">
                <dt class="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                  {{ channel.label }}
                </dt>
                <dd class="mt-1 break-words text-sm font-semibold">
                  <a
                    v-if="channel.href"
                    :href="channel.href"
                    class="focus-ring transition-colors hover:text-brand-400"
                  >
                    {{ channel.value }}
                  </a>
                  <span v-else>{{ channel.value }}</span>
                </dd>
              </div>
            </div>
          </dl>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a
              :href="whatsAppTo"
              target="_blank"
              rel="noopener noreferrer"
              class="focus-ring surface-card group flex items-center gap-2.5 px-3.5 py-2.5 transition-colors hover:border-brand-500/60"
            >
              <MessageCircle class="h-4 w-4 text-fg-muted group-hover:text-brand-400" />
              <span class="text-xs font-semibold">WhatsApp</span>
            </a>

            <a
              v-for="social in company.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="focus-ring surface-card group flex items-center gap-2.5 px-3.5 py-2.5 transition-colors hover:border-brand-500/60"
            >
              <component :is="socialIcons[social.icon]" class="h-4 w-4 text-fg-muted group-hover:text-brand-400" />
              <span class="text-xs font-semibold">{{ social.name }}</span>
            </a>
          </div>

          <p class="mt-6 flex items-center gap-2 text-xs text-fg-muted">
            <span class="h-1.5 w-1.5 rounded-full bg-signal-400" />
            {{ company.contact.responseTime }}
          </p>
        </div>

        <!-- Form -->
        <form
          v-motion
          :initial="{ opacity: 0, y: 26 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 560 } }"
          class="surface-card glow-border p-5 sm:p-7"
          @submit.prevent="submit"
        >
          <div class="grid gap-4 sm:grid-cols-2">
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
                Your name *
              </span>
              <input
                v-model="form.name"
                type="text"
                required
                autocomplete="name"
                placeholder="Full name"
                class="focus-ring mt-2 w-full rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg placeholder:text-fg-muted/60"
              />
            </label>

            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
                Company
              </span>
              <input
                v-model="form.company"
                type="text"
                autocomplete="organization"
                placeholder="Organisation name"
                class="focus-ring mt-2 w-full rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg placeholder:text-fg-muted/60"
              />
            </label>

            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
                Email *
              </span>
              <input
                v-model="form.email"
                type="email"
                required
                autocomplete="email"
                placeholder="you@company.com"
                class="focus-ring mt-2 w-full rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg placeholder:text-fg-muted/60"
              />
            </label>

            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
                Phone / WhatsApp
              </span>
              <input
                v-model="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="+880 …"
                class="focus-ring mt-2 w-full rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg placeholder:text-fg-muted/60"
              />
            </label>

            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
                What do you need?
              </span>
              <select
                v-model="form.service"
                class="focus-ring mt-2 w-full rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg"
              >
                <option value="">Select a service</option>
                <option v-for="option in serviceOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </label>

            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
                Indicative budget
              </span>
              <select
                v-model="form.budget"
                class="focus-ring mt-2 w-full rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg"
              >
                <option value="">Select a range</option>
                <option v-for="option in budgetOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </label>
          </div>

          <label class="mt-4 block">
            <span class="text-xs font-semibold uppercase tracking-[0.1em] text-fg-muted">
              Project brief *
            </span>
            <textarea
              v-model="form.message"
              required
              rows="5"
              placeholder="What the system has to do, who will use it, what it has to integrate with, and when you need it live."
              class="focus-ring mt-2 w-full resize-y rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-sm text-fg placeholder:text-fg-muted/60"
            />
          </label>

          <button type="submit" class="btn-primary focus-ring mt-5 w-full py-3.5">
            Send enquiry
            <Send class="h-4 w-4" />
          </button>

          <p class="mt-3 text-center text-[11px] leading-relaxed text-fg-muted">
            Submitting opens your mail client with the brief pre-filled — nothing is stored on this
            site. Prefer email?
            <a :href="mailTo" class="focus-ring font-semibold text-brand-400 hover:underline">
              Write to us directly
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
