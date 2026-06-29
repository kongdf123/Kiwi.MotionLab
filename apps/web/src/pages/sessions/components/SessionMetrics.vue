<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)]">Metrics</div>

    <div class="mt-3 space-y-2">
      <MetricRow label="Peak Force" :value="metrics.peakForce" />

      <MetricRow label="Average Force" :value="metrics.avgForce" />

      <MetricRow label="Fatigue" :value="`${metrics.fatigueIndex}%`" />

      <MetricRow label="Samples" :value="metrics.sampleCount" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useSessionStore } from '@/stores/session'

import MetricRow from './MetricRow.vue'

const session = useSessionStore()

const { metrics } = storeToRefs(session)
</script>
