<script setup lang="ts">
import { Check, ArrowUpRight, Star } from 'lucide-vue-next'
import { engagements } from '~/data/services'
</script>

<template>
  <section id="engage" class="section-y relative bg-bg-soft/60">
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        class="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-gold-400/10 blur-[120px]"
      />
    </div>

    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Engagement models"
        title="Four ways to work with us"
        description="Pick the commercial shape that fits the stage you are at. Every model includes architect oversight and documented handover."
      />

      <div class="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(model, i) in engagements"
          :key="model.name"
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: (i % 4) * 100 } }"
          class="surface-card glow-border relative flex flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
          :class="model.featured ? 'ring-1 ring-brand-500/40' : ''"
        >
          <span
            v-if="model.featured"
            class="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-brand-600/30"
          >
            <Star class="h-3 w-3" />
            Most requested
          </span>

          <h3 class="font-display text-base font-bold leading-snug">{{ model.name }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-fg-muted">{{ model.summary }}</p>

          <p class="mt-4 rounded-lg border border-line bg-surface-2/70 p-3 text-xs leading-relaxed text-fg-muted">
            <span class="font-semibold text-fg">Best for:</span> {{ model.bestFor }}
          </p>

          <ul class="mt-5 flex-1 space-y-2 border-t border-line pt-4">
            <li
              v-for="feature in model.includes"
              :key="feature"
              class="flex items-start gap-2 text-xs font-medium text-fg-muted"
            >
              <Check class="mt-px h-3.5 w-3.5 shrink-0 text-signal-400" />
              {{ feature }}
            </li>
          </ul>

          <a
            href="#contact"
            class="focus-ring mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-400 transition-colors hover:text-brand-300"
          >
            Start here
            <ArrowUpRight class="h-3.5 w-3.5" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
