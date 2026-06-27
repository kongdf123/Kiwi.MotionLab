<template>
  <div
    v-if="shell.paletteOpen"
    class="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm"
    @click="shell.togglePalette()"
  >
    <!-- Panel -->
    <div
      class="mt-24 w-[720px] rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xl overflow-hidden"
      @click.stop
    >
      <!-- Input -->
      <div class="flex items-center px-4 h-14 border-b border-[var(--border)]">
        <span class="text-[var(--muted)] mr-2"> ⌘ </span>

        <input
          ref="inputRef"
          v-model="query"
          class="w-full bg-transparent outline-none text-sm"
          placeholder="Search athletes, sessions, devices..."
        />
      </div>

      <!-- Results -->
      <div class="max-h-[360px] overflow-auto">
        <div
          v-if="filteredItems.length === 0"
          class="p-6 text-sm text-[var(--muted)]"
        >
          No results
        </div>

        <div
          v-for="item in filteredItems"
          :key="item.id"
          class="px-4 py-3 hover:bg-[var(--surface-2)] cursor-pointer text-sm flex justify-between"
          @click="runCommand(item)"
        >
          <span>{{ item.label }}</span>

          <span class="text-xs text-[var(--muted)]">
            {{ item.type }}
          </span>
        </div>
      </div>

      <!-- Footer hint -->
      <div
        class="px-4 py-2 text-xs text-[var(--muted)] border-t border-[var(--border)]"
      >
        ESC to close · Enter to select
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'

import { useShellStore } from '../../stores/shell'

const shell = useShellStore()

const query = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

/**
 * Demo command set (we’ll replace with real domain commands in Sprint 4)
 */
const items = [
  {
    id: '1',
    label: 'Start New Session',
    type: 'action',
  },
  {
    id: '2',
    label: 'Go to Dashboard',
    type: 'nav',
  },
  {
    id: '3',
    label: 'Open Athlete List',
    type: 'nav',
  },
  {
    id: '4',
    label: 'View Live Devices',
    type: 'nav',
  },
]

const filteredItems = computed(() => {
  if (!query.value) return items

  return items.filter((i) =>
    i.label.toLowerCase().includes(query.value.toLowerCase()),
  )
})

function runCommand(item: any) {
  console.log('execute:', item)

  shell.togglePalette()
  query.value = ''
}

/**
 * Focus input when opened
 */
watch(
  () => shell.paletteOpen,
  async (open) => {
    if (open) {
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

/**
 * ESC to close
 */
function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    shell.togglePalette()
  }
}

watch(
  () => shell.paletteOpen,
  (open) => {
    if (open) {
      window.addEventListener('keydown', onKeyDown)
    } else {
      window.removeEventListener('keydown', onKeyDown)
    }
  },
)
</script>
