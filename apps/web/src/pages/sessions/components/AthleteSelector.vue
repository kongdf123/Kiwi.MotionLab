<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)] mb-3">Athlete</div>

    <div
      v-for="a in athletes"
      :key="a.id"
      class="p-2 rounded hover:bg-[var(--surface-2)] cursor-pointer"
      @click="session.selectAthlete(a)"
    >
      {{ a.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const athletes = [
  { id: 1, name: 'Athlete A' },
  { id: 2, name: 'Athlete B' },
  { id: 3, name: 'Athlete C' },
]
</script>
