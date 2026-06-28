<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)] mb-3">Athlete</div>

    <div class="space-y-1">
      <button
        v-for="a in athletes"
        :key="a.id"
        @click="select(a)"
        :class="[
          'w-full',
          'text-left',
          'p-3',
          'rounded-lg',
          'transition-all',
          'border',

          isSelected(a)
            ? ['bg-[var(--surface-2)]', 'border-[var(--primary)]']
            : [
                'bg-transparent',
                'border-transparent',
                'hover:bg-[var(--surface-2)]',
              ],
        ]"
      >
        <div class="flex items-center justify-between">
          <span>
            {{ a.name }}
          </span>

          <span
            v-if="isSelected(a)"
            class="text-[10px] px-2 py-1 rounded-full bg-[var(--primary)] text-white"
          >
            ACTIVE
          </span>
        </div>

        <div class="mt-1 text-xs text-[var(--muted)]">
          {{ a.id }}
        </div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'

import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const athletes = [
  {
    id: 'A001',
    name: 'Runner Alpha',
    sessionId: 'S001',
  },

  {
    id: 'A002',
    name: 'Runner Beta',
    sessionId: 'S002',
  },
]

const selectedAthlete = computed(() => session.selectedAthlete)

function select(athlete: (typeof athletes)[number]) {
  session.selectAthlete(athlete)
}

function isSelected(athlete: (typeof athletes)[number]) {
  return selectedAthlete.value?.id === athlete.id
}

onMounted(() => {
  if (!selectedAthlete.value) {
    select(athletes[0])
  }
})
</script>
