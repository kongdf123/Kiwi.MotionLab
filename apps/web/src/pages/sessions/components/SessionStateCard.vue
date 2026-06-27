<template>
  <div class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)]">Session State</div>

    <div class="text-xl font-bold mt-2">
      {{ session.state }}
    </div>

    <div class="text-sm text-[var(--muted)] mt-2">
      Latest Force: {{ session.latestForce }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()
</script>
