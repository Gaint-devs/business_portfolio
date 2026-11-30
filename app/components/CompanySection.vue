<script setup lang="ts">
import { ShieldCheck, Handshake, Target, Lock, MapPin, Clock, Building2 } from 'lucide-vue-next'
import { company } from '~/data/company'
import { pillars, industries } from '~/data/services'

const icons = { ShieldCheck, Handshake, Target, Lock }
</script>

<template>
  <section id="company" class="section-y relative">
    <div class="container-x">
      <div class="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <!-- Narrative -->
        <div>
          <SectionHeading
            eyebrow="The company"
            title="A product engineering team companies keep on retainer."
          />

          <div class="mt-6 space-y-4">
            <p
              v-for="(para, i) in company.about"
              :key="i"
              v-motion
              :initial="{ opacity: 0, y: 18 }"
              :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, delay: i * 90 } }"
              class="text-sm leading-relaxed text-fg-muted sm:text-[0.95rem]"
            >
              {{ para }}
            </p>
          </div>

          <!-- Fact row -->
          <dl class="mt-8 grid gap-3 sm:grid-cols-3">
            <div class="surface-card flex items-start gap-3 p-4">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <div>
                <dt class="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                  Headquarters
                </dt>
                <dd class="mt-1 text-sm font-semibold">{{ company.location }}</dd>
              </div>
            </div>
            <div class="surface-card flex items-start gap-3 p-4">
              <Clock class="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <div>
                <dt class="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                  Working hours
                </dt>
                <dd class="mt-1 text-sm font-semibold">{{ company.timezone }} · Sun–Thu</dd>
              </div>
            </div>
            <div class="surface-card flex items-start gap-3 p-4">
              <Building2 class="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <div>
                <dt class="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                  Engagements
                </dt>
                <dd class="mt-1 text-sm font-semibold">Retainer · Fixed scope</dd>
              </div>
            </div>
          </dl>

          <!-- Industries -->
          <div class="mt-8">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Industries served
            </p>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="industry in industries"
                :key="industry"
                class="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-fg-muted"
              >
                {{ industry }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Pillars -->
        <div class="grid content-start gap-4 sm:grid-cols-2">
          <article
            v-for="(pillar, i) in pillars"
            :key="pillar.title"
            v-motion
            :initial="{ opacity: 0, y: 26 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: (i % 2) * 110 } }"
            class="surface-card glow-border group relative flex flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
          >
            <span
              class="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface-2 text-gold-400 transition-colors duration-300 group-hover:border-gold-400/40"
            >
              <component :is="icons[pillar.icon]" class="h-[18px] w-[18px]" />
            </span>
            <h3 class="mt-5 font-display text-[1.0625rem] font-bold leading-snug">
              {{ pillar.title }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-fg-muted">{{ pillar.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
