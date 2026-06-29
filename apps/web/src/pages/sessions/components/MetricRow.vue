<template>
  <div
    class="flex items-center justify-between rounded-lg px-3 py-2 bg-[var(--surface-2)]"
  >
    <div class="text-sm text-[var(--muted)]">
      {{ label }}
    </div>

    <div class="text-sm font-medium">
      {{ value }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string

  value: string | number
}>()
</script>
