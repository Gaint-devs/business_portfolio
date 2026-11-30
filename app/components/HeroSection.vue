<script setup lang="ts">
import { ArrowUpRight, PhoneCall, Layers, Server, Database, ShieldCheck } from 'lucide-vue-next'
import { company } from '~/data/company'

/** Architecture layers drawn in the hero panel — illustrative, not data. */
const layers = [
  {
    icon: Layers,
    label: 'Experience layer',
    detail: 'Nuxt · Vue · Inertia',
    meta: 'Web · Admin · Mobile web',
  },
  {
    icon: Server,
    label: 'Service layer',
    detail: 'Laravel · NestJS · Queues',
    meta: 'REST · Events · Jobs',
  },
  {
    icon: Database,
    label: 'Data & integrations',
    detail: 'MySQL · MongoDB · Redis',
    meta: 'Payments · Courier · SMS',
  },
]
</script>

<template>
  <section id="home" class="relative overflow-hidden pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-40">
    <!-- backdrop -->
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="absolute inset-0 grid-backdrop opacity-70" />
      <div
        class="absolute -left-24 top-10 h-[26rem] w-[26rem] rounded-full bg-brand-500/20 blur-[130px] animate-drift"
      />
      <div
        class="absolute -right-20 top-40 h-[22rem] w-[22rem] rounded-full bg-signal-500/15 blur-[130px]"
      />
      <div
        class="absolute bottom-0 left-1/3 h-56 w-[30rem] rounded-full bg-gold-400/10 blur-[120px]"
      />
    </div>

    <div class="container-x">
      <div class="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <!-- Copy -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        >
          <span
            class="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted backdrop-blur"
          >
            <span class="relative grid h-2 w-2 place-items-center">
              <span class="absolute h-2 w-2 rounded-full bg-signal-400 animate-pulse-ring" />
              <span class="h-2 w-2 rounded-full bg-signal-400" />
            </span>
            {{ company.kicker }}
          </span>

          <h1
            class="mt-6 text-[2.35rem] font-extrabold leading-[1.06] sm:text-5xl lg:text-[3.3rem] xl:text-[3.6rem]"
          >
            Enterprise software,
            <span class="text-gradient">engineered end to end.</span>
          </h1>

          <p class="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-fg-muted sm:text-lg">
            {{ company.subheadline }}
          </p>

          <div class="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" class="btn-primary focus-ring">
              Request a consultation
              <ArrowUpRight class="h-4 w-4" />
            </a>
            <a href="#work" class="btn-ghost focus-ring">
              <PhoneCall class="h-4 w-4 text-brand-400" />
              See our work
            </a>
          </div>

          <div class="mt-9 flex items-center gap-4">
            <span class="gold-rule w-12 shrink-0" />
            <p class="text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">
              Consultation · Automation · ERP · CRM · HRM · LMS · SaaS · Commerce
            </p>
          </div>
        </div>

        <!-- Architecture panel -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 34 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 700, delay: 140 } }"
          class="relative"
        >
          <div
            class="absolute -inset-3 -z-10 rounded-[1.75rem] bg-gradient-to-br from-brand-500/20 via-transparent to-signal-400/15 blur-2xl"
          />

          <div class="surface-card glow-border overflow-hidden p-5 sm:p-6">
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-2.5">
                <ShieldCheck class="h-[18px] w-[18px] text-gold-400" />
                <span class="font-display text-sm font-bold">Delivery blueprint</span>
              </div>
              <span
                class="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-muted"
              >
                Reference architecture
              </span>
            </div>

            <div class="mt-5 space-y-3">
              <div
                v-for="(layer, i) in layers"
                :key="layer.label"
                v-motion
                :initial="{ opacity: 0, x: 18 }"
                :enter="{ opacity: 1, x: 0, transition: { duration: 500, delay: 320 + i * 120 } }"
                class="group relative flex items-center gap-4 rounded-xl border border-line bg-surface-2/60 p-3.5 transition-colors hover:border-brand-500/50"
              >
                <span
                  class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500/20 to-signal-400/15 text-brand-300"
                >
                  <component :is="layer.icon" class="h-[18px] w-[18px]" />
                </span>
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-semibold">{{ layer.label }}</p>
                  <p class="truncate text-xs text-fg-muted">{{ layer.detail }}</p>
                </div>
                <span
                  class="hidden shrink-0 text-[10px] font-medium uppercase tracking-wider text-fg-muted sm:block"
                >
                  {{ layer.meta }}
                </span>
              </div>
            </div>

            <div class="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-5">
              <div v-for="item in ['Docker', 'CI/CD', 'Monitoring']" :key="item" class="text-center">
                <p class="font-display text-[13px] font-bold">{{ item }}</p>
                <p class="mt-0.5 text-[10px] uppercase tracking-wider text-fg-muted">Standard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Stat strip -->
      <dl
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-16 lg:grid-cols-4"
      >
        <div
          v-for="stat in company.stats"
          :key="stat.label"
          class="flex flex-col items-center bg-surface px-5 py-6 text-center lg:px-6"
        >
          <dt class="order-2 mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">
            {{ stat.label }}
          </dt>
          <dd class="order-1 font-display text-3xl font-extrabold text-fg lg:text-[2.1rem]">
            {{ stat.value }}
          </dd>
          <p class="order-3 mt-1 text-[11px] text-fg-muted/80">{{ stat.hint }}</p>
        </div>
      </dl>
    </div>
  </section>
</template>
