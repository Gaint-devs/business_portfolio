<script setup lang="ts">
import { partners } from '~/data/work'
</script>

<template>
  <section id="collaborations" class="section-y relative overflow-hidden bg-bg-soft/60">
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div
        class="absolute left-1/2 top-0 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-gold-400/10 blur-[130px]"
      />
    </div>

    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Collaborations"
        title="The companies we build alongside"
        description="Enterprise delivery is rarely a solo effort. These are the organisations our engineers work with on joint platforms, payments and large-scale integration work."
      />

      <div class="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(partner, i) in partners"
          :key="partner.name"
          v-motion
          :initial="{ opacity: 0, y: 26 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: (i % 4) * 100 } }"
          class="surface-card glow-border group flex flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
        >
          <span
            class="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface-2 font-display text-lg font-extrabold tracking-tight text-brand-300 transition-colors duration-300 group-hover:border-brand-500/50"
          >
            {{ partner.initials }}
          </span>

          <h3 class="mt-5 font-display text-base font-bold leading-snug">{{ partner.name }}</h3>

          <p class="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-400">
            {{ partner.kind }}
          </p>
          <span class="gold-rule mt-3 block w-10" />

          <p class="mt-3 text-sm leading-relaxed text-fg-muted">{{ partner.role }}</p>
        </article>
      </div>

      <p class="mt-8 text-center text-xs text-fg-muted">
        Partner and client engagements are referenced with permission; commercial detail is shared
        under NDA.
      </p>
    </div>
  </section>
</template>
