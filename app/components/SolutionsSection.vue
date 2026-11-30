<script setup lang="ts">
import {
  GraduationCap,
  Layers,
  ShoppingCart,
  Network,
  LineChart,
  Headset,
  ArrowRight,
} from 'lucide-vue-next'
import { solutions } from '~/data/services'

const icons = { GraduationCap, Layers, ShoppingCart, Network, LineChart, Headset }
</script>

<template>
  <section id="solutions" class="section-y relative">
    <div class="container-x">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Solutions"
          title="Platforms we already know how to build"
          description="Every category below is something we have shipped to production — so discovery starts from working patterns instead of a blank page."
        />
        <a href="#work" class="btn-ghost focus-ring shrink-0">
          Browse selected work
          <ArrowRight class="h-4 w-4" />
        </a>
      </div>

      <div class="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(solution, i) in solutions"
          :key="solution.name"
          v-motion
          :initial="{ opacity: 0, y: 22 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: (i % 3) * 100 } }"
          class="group relative flex flex-col bg-surface p-6 transition-colors duration-300 hover:bg-surface-2/70 sm:p-7"
        >
          <!-- top hairline that lights up on hover -->
          <span
            class="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand-500 via-signal-400 to-gold-400 transition-transform duration-500 group-hover:scale-x-100"
          />

          <span class="text-brand-400">
            <component :is="icons[solution.icon]" class="h-6 w-6" />
          </span>

          <h3 class="mt-5 font-display text-lg font-bold leading-snug">{{ solution.name }}</h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{{ solution.blurb }}</p>

          <ul class="mt-5 grid gap-1.5">
            <li
              v-for="capability in solution.capabilities"
              :key="capability"
              class="flex items-start gap-2 text-xs font-medium text-fg-muted"
            >
              <span class="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold-400" />
              {{ capability }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
