<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)]">History</div>

    <div class="mt-3">
      {{ sessionId }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useSessionStore } from '@/stores/session'

const { sessionId } = storeToRefs(useSessionStore())
</script>
