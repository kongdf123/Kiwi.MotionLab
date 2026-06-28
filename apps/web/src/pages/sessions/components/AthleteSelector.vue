<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)] mb-3">Athlete</div>

    <div
      v-for="a in athletes"
      :key="a.id"
      class="p-2 rounded hover:bg-[var(--surface-2)] cursor-pointer"
      @click="
        session.selectAthlete({
          athleteId: a.id,
          sessionId: `S00${a.id.slice(-1)}`,
        })
      "
    >
      {{ a.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const athletes = [
  {
    id: 'A001',
    name: 'Runner Alpha',
  },

  {
    id: 'A002',
    name: 'Runner Beta',
  },
]
</script>
