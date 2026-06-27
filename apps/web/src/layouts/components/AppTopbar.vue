<template>
  <header
    class="h-[72px] border-b border-[var(--border)] px-6 flex justify-between items-center"
  >
    <div class="flex gap-3">
      <button @click="shell.toggleSidebar()">☰</button>

      <h1>Performance Intelligence</h1>
    </div>

    <button @click="shell.togglePalette()">⌘K</button>
  </header>
</template>

<script setup lang="ts">
import { useShellStore } from '@/stores/shell'

const shell = useShellStore()
</script>
