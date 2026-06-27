<template>
  <div class="rounded-xl p-6 bg-[var(--surface)] border border-[var(--border)]">
    <div class="text-sm text-[var(--muted)]">
      {{ title }}
    </div>

    <div class="text-5xl font-bold mt-4">
      {{ value }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string

  value: string
}>()
</script>
