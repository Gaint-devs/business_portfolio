<script setup lang="ts">
import { Server, Layers, Database, Network, Container, Code2 } from 'lucide-vue-next'
import { stackGroups } from '~/data/stack'
import { integrations } from '~/data/work'

const icons = { Server, Layers, Database, Network, Container, Code2 }
</script>

<template>
  <section id="capability" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="Engineering capability"
        title="The stack we build and operate on"
        description="One team covering the whole path — interface, services, data, infrastructure and the integrations in between."
      />

      <div class="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(group, i) in stackGroups"
          :key="group.title"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, delay: (i % 3) * 100 } }"
          class="surface-card p-5 transition-colors duration-300 hover:border-line-strong sm:p-6"
        >
          <div class="flex items-center gap-3">
            <span class="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-brand-400">
              <component :is="icons[group.icon]" class="h-4 w-4" />
            </span>
            <h3 class="font-display text-sm font-bold uppercase tracking-[0.08em]">
              {{ group.title }}
            </h3>
          </div>

          <ul class="mt-4 flex flex-wrap gap-1.5">
            <li
              v-for="item in group.items"
              :key="item"
              class="rounded-md border border-line bg-surface-2/60 px-2.5 py-1 text-xs font-medium text-fg-muted"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Integrations -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 22 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 520 } }"
        class="surface-card mt-12 p-6 sm:p-7"
      >
        <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <div class="lg:w-72 lg:shrink-0">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Integrations we ship
            </p>
            <span class="gold-rule mt-3 block w-16" />
            <p class="mt-4 text-xs leading-relaxed text-fg-muted">
              Payment, courier, messaging and marketing platforms wired in with webhooks, retries
              and reconciliation handled — not just the happy path.
            </p>
          </div>

          <ul
            class="grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4"
          >
            <li
              v-for="item in integrations"
              :key="item"
              class="grid min-h-[72px] place-items-center bg-surface px-3 py-4 text-center text-xs font-semibold text-fg-muted transition-colors hover:text-fg"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
