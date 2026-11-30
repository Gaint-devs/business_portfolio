<script setup lang="ts">
import { FileCheck } from 'lucide-vue-next'
import { processSteps } from '~/data/services'
</script>

<template>
  <section id="process" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="How we work"
        title="A delivery process you can audit"
        description="No black boxes. Each stage has a named deliverable you sign off on before the next one starts."
      />

      <!-- connecting rail -->
      <div class="relative mt-12">
        <span
          class="pointer-events-none absolute left-[22px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand-500/60 via-signal-400/40 to-transparent sm:block lg:left-0 lg:top-[22px] lg:h-px lg:w-full lg:bg-gradient-to-r"
        />

        <ol class="grid gap-7 sm:gap-8 lg:grid-cols-5 lg:gap-6">
          <li
            v-for="(item, i) in processSteps"
            :key="item.step"
            v-motion
            :initial="{ opacity: 0, y: 24 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: i * 90 } }"
            class="relative flex gap-5 sm:gap-6 lg:block"
          >
            <!-- node -->
            <span
              class="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface font-display text-xs font-extrabold text-brand-300 shadow-lg shadow-brand-600/10"
            >
              {{ item.step }}
            </span>

            <div class="lg:mt-5">
              <h3 class="font-display text-base font-bold lg:text-[1.0625rem]">{{ item.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-fg-muted">{{ item.description }}</p>
              <p
                class="mt-3 flex items-start gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-400"
              >
                <FileCheck class="mt-px h-3.5 w-3.5 shrink-0" />
                {{ item.deliverable }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
