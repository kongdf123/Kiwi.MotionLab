<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)]">Metrics</div>

    <div class="mt-3 space-y-2">
      <div>Peak Force: {{ peak }}</div>
      <div>Samples: {{ session.forceData.length }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const peak = computed(() => Math.max(...session.forceData, 0))
</script>
