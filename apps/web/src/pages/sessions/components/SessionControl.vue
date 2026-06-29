<template>
  <div
    class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2"
  >
    <div class="text-sm text-[var(--muted)]">Controls</div>

    <button @click="session.start" class="btn">Start</button>
    <button @click="session.pause" class="btn">Pause</button>
    <button @click="session.reset" class="btn">Reset</button>
    <button @click="session.replay" class="btn">Replay</button>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()
</script>

<style>
.btn {
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  background: var(--surface-2);
}
</style>
