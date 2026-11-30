<script setup lang="ts">
import { Github, Linkedin, Facebook, ArrowUpRight } from 'lucide-vue-next'
import { company, navLinks } from '~/data/company'
import { services, solutions } from '~/data/services'

const socialIcons = { Github, Linkedin, Facebook }
const year = new Date().getFullYear()

const mailTo = `mailto:${company.contact.email.replace(/[[\]]/g, '')}`
const telTo = `tel:${company.contact.phoneIntl.replace(/[[\]\s-]/g, '')}`
</script>

<template>
  <footer class="relative overflow-hidden border-t border-line bg-bg-soft/70">
    <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

    <div class="container-x py-12 sm:py-14">
      <div class="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-3">
            <BrandMark :size="42" />
            <span>
              <span class="block font-display text-base font-extrabold leading-tight">
                {{ company.name }}
              </span>
              <span class="block text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
                {{ company.location }}
              </span>
            </span>
          </div>

          <p class="mt-5 max-w-sm text-sm leading-relaxed text-fg-muted">
            {{ company.tagline }}. We design, build and operate the platforms businesses run on —
            LMS, SaaS, commerce, ERP, CRM and HR systems.
          </p>

          <div class="mt-6 flex items-center gap-2.5">
            <a
              v-for="social in company.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.name"
              class="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-fg-muted transition-colors hover:border-brand-500/60 hover:text-brand-400"
            >
              <component :is="socialIcons[social.icon]" class="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        <!-- Services -->
        <nav aria-label="Services">
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Services</p>
          <span class="gold-rule mt-3 block w-10" />
          <ul class="mt-4 space-y-2.5">
            <li v-for="service in services.slice(0, 6)" :key="service.title">
              <a
                href="#services"
                class="focus-ring text-sm text-fg-muted transition-colors hover:text-fg"
              >
                {{ service.title }}
              </a>
            </li>
          </ul>
        </nav>

        <!-- Solutions -->
        <nav aria-label="Solutions">
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Solutions</p>
          <span class="gold-rule mt-3 block w-10" />
          <ul class="mt-4 space-y-2.5">
            <li v-for="solution in solutions" :key="solution.name">
              <a
                href="#solutions"
                class="focus-ring text-sm text-fg-muted transition-colors hover:text-fg"
              >
                {{ solution.name }}
              </a>
            </li>
          </ul>
        </nav>

        <!-- Company + contact -->
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Company</p>
          <span class="gold-rule mt-3 block w-10" />
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in navLinks" :key="link.href">
              <a
                :href="link.href"
                class="focus-ring text-sm text-fg-muted transition-colors hover:text-fg"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>

          <a :href="mailTo" class="focus-ring mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300">
            {{ company.contact.email }}
            <ArrowUpRight class="h-3.5 w-3.5" />
          </a>

          <a
            :href="telTo"
            class="focus-ring mt-2 block text-sm font-semibold text-fg transition-colors hover:text-brand-400"
          >
            {{ company.contact.phone }}
          </a>
        </div>
      </div>

      <!-- Bottom bar -->
      <div
        class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row"
      >
        <p class="text-xs text-fg-muted">
          © {{ year }} {{ company.legalName }}. All rights reserved.
        </p>
        <p class="flex items-center gap-2 text-xs text-fg-muted">
          <span class="h-1 w-1 rounded-full bg-gold-400" />
          Engineered in Dhaka, delivering worldwide
        </p>
      </div>
    </div>
  </footer>
</template>
