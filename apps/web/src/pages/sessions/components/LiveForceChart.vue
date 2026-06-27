<template>
  <div
    class="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] h-full"
  >
    <div class="text-sm text-[var(--muted)] mb-2">Live Force Stream</div>

    <div class="h-[400px] flex items-end gap-1">
      <div
        v-for="(v, i) in session.forceData"
        :key="i"
        class="w-1 bg-[var(--primary)]"
        :style="{ height: v / 10 + 'px' }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSessionStore } from '@/stores/session'
import { onMounted } from 'vue'

const session = useSessionStore()

onMounted(() => {
  // setInterval(() => {
  //   const value = Math.floor(500 + Math.random() * 500)
  //   session.pushForce(value)
  // }, 300)
})
</script>
