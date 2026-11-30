<script setup lang="ts">
/**
 * The Giant Devs monogram — a geometric "G" on a sapphire tile.
 * Pure SVG so it stays crisp at any size and needs no web font.
 */
withDefaults(defineProps<{ size?: number }>(), { size: 40 })

// Unique gradient ids so several marks can share a page safely.
const uid = useId()
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 48 48"
    role="img"
    aria-label="Giant Devs"
    class="shrink-0"
  >
    <defs>
      <linearGradient :id="`gd-tile-${uid}`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--color-brand-500)" />
        <stop offset="55%" stop-color="var(--color-brand-600)" />
        <stop offset="100%" stop-color="var(--color-brand-700)" />
      </linearGradient>
      <linearGradient :id="`gd-edge-${uid}`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--color-gold-300)" stop-opacity="0.95" />
        <stop offset="100%" stop-color="var(--color-gold-400)" stop-opacity="0.15" />
      </linearGradient>
    </defs>

    <rect x="1" y="1" width="46" height="46" rx="13" :fill="`url(#gd-tile-${uid})`" />
    <rect
      x="1"
      y="1"
      width="46"
      height="46"
      rx="13"
      fill="none"
      :stroke="`url(#gd-edge-${uid})`"
      stroke-width="1.5"
    />

    <!-- geometric G: a near-full arc closed by an inward bar -->
    <path
      d="M31.8 16.2 A 11 11 0 1 0 35 24 L 25.5 24"
      fill="none"
      stroke="#ffffff"
      stroke-width="4"
      stroke-linecap="round"
    />
  </svg>
</template>
