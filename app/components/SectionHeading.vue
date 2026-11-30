<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div
    v-motion
    :initial="{ opacity: 0, y: 24 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 500 } }"
    class="max-w-3xl"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <div
      class="flex items-center gap-3"
      :class="align === 'center' ? 'justify-center' : ''"
    >
      <span class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
        {{ eyebrow }}
      </span>
      <span class="gold-rule w-10" :class="align === 'center' ? 'hidden sm:block' : ''" />
    </div>

    <h2 class="mt-4 text-[1.75rem] font-extrabold leading-[1.15] sm:text-4xl lg:text-[2.6rem]">
      {{ title }}
    </h2>

    <p
      v-if="description"
      class="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base"
      :class="align === 'center' ? 'mx-auto max-w-2xl' : ''"
    >
      {{ description }}
    </p>
  </div>
</template>
