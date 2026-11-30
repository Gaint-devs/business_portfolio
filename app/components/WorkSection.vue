<script setup lang="ts">
import { workItems, type WorkCategory } from '~/data/work'

type Filter = 'All' | WorkCategory

const categories = computed<Filter[]>(() => [
  'All',
  ...Array.from(new Set(workItems.map((item) => item.category))),
])

const activeFilter = ref<Filter>('All')

const visibleItems = computed(() =>
  activeFilter.value === 'All'
    ? workItems
    : workItems.filter((item) => item.category === activeFilter.value),
)
</script>

<template>
  <section id="work" class="section-y relative bg-bg-soft/60">
    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Selected work"
        title="Platforms in production"
        description="A representative sample of systems our engineers have designed, built and still support — across SaaS, education, commerce and operations."
      />

      <!-- Filters -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 460 } }"
        class="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10"
        role="tablist"
        aria-label="Filter work by category"
      >
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          role="tab"
          :aria-selected="activeFilter === category"
          class="focus-ring rounded-xl border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
          :class="
            activeFilter === category
              ? 'border-brand-500 bg-brand-500/10 text-fg'
              : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
          "
          @click="activeFilter = category"
        >
          {{ category }}
        </button>
      </div>

      <div class="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(item, i) in visibleItems"
          :key="item.id"
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: (i % 3) * 110 } }"
        >
          <WorkCard :item="item" class="h-full" />
        </div>
      </div>

      <p class="mt-8 text-center text-xs text-fg-muted">
        Client names and commercial details are shared under NDA on request.
      </p>
    </div>
  </section>
</template>
