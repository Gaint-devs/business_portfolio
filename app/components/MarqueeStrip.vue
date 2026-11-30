<script setup lang="ts">
import { marquee } from '~/data/stack'

// Duplicated once so the -50% keyframe loops seamlessly.
const track = [...marquee, ...marquee]
</script>

<template>
  <section aria-hidden="true" class="relative border-y border-line bg-surface/50 py-4">
    <!-- fade the strip into the page on both edges -->
    <div
      class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28"
    />
    <div
      class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28"
    />

    <div class="flex w-max animate-marquee items-center gap-8 sm:gap-12">
      <span
        v-for="(item, i) in track"
        :key="`${item}-${i}`"
        class="flex items-center gap-8 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.14em] text-fg-muted sm:gap-12 sm:text-[15px]"
      >
        {{ item }}
        <span class="h-1 w-1 rounded-full bg-gold-400/70" />
      </span>
    </div>
  </section>
</template>
