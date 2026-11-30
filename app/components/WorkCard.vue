<script setup lang="ts">
import { ArrowUpRight, TrendingUp } from 'lucide-vue-next'
import type { WorkItem } from '~/data/work'

const props = defineProps<{ item: WorkItem }>()

/** Deterministic gradient for items without a cover image. */
const fallbackGradient = computed(() => {
  const palettes = [
    'from-brand-600 via-brand-500 to-signal-500',
    'from-brand-700 via-brand-600 to-gold-500',
    'from-signal-500 via-brand-500 to-brand-700',
  ]
  const index = props.item.id.length % palettes.length
  return palettes[index]
})
</script>

<template>
  <article
    class="surface-card glow-border group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
  >
    <!-- Cover -->
    <div class="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
      <img
        v-if="item.cover"
        :src="item.cover"
        :alt="`${item.title} — ${item.sector}`"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div v-else class="h-full w-full bg-gradient-to-br" :class="fallbackGradient">
        <div class="grid h-full place-items-center">
          <span class="font-display text-2xl font-extrabold text-white/90">
            {{ item.title }}
          </span>
        </div>
      </div>

      <!-- legibility scrim + meta -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
        <span
          class="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur"
        >
          {{ item.category }}
        </span>
        <span class="text-[11px] font-medium text-white/80">{{ item.year }}</span>
      </div>
    </div>

    <!-- Body -->
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-400">
        {{ item.sector }}
      </p>
      <h3 class="mt-2 flex items-center gap-1.5 font-display text-lg font-bold">
        {{ item.title }}
        <ArrowUpRight
          v-if="item.liveUrl"
          class="h-4 w-4 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </h3>

      <p class="mt-3 text-sm leading-relaxed text-fg-muted">{{ item.description }}</p>

      <ul class="mt-4 space-y-1.5">
        <li
          v-for="highlight in item.highlights"
          :key="highlight"
          class="flex items-start gap-2 text-xs font-medium text-fg-muted"
        >
          <span class="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-400" />
          {{ highlight }}
        </li>
      </ul>

      <div class="mt-5 flex flex-wrap gap-1.5">
        <span
          v-for="tech in item.stack"
          :key="tech"
          class="rounded-md border border-line bg-surface-2 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-fg-muted"
        >
          {{ tech }}
        </span>
      </div>

      <p
        class="mt-5 flex items-start gap-2 border-t border-line pt-4 text-xs font-medium leading-relaxed text-fg"
      >
        <TrendingUp class="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal-400" />
        {{ item.outcome }}
      </p>
    </div>
  </article>
</template>
