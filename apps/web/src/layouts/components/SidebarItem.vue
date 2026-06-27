<template>
  <RouterLink
    :to="to"
    class="flex items-center gap-4 h-12 px-4 rounded-xl transition-all hover:bg-[var(--surface-2)]"
    :class="{
      'bg-[var(--surface-2)]': active,
    }"
  >
    <span class="w-6 text-center shrink-0">
      {{ icon }}
    </span>

    <span v-if="!collapsed" class="truncate">
      {{ label }}
    </span>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { useRoute } from 'vue-router'

const props = defineProps<{
  to: string
  icon: string
  label: string
  collapsed: boolean
}>()

const route = useRoute()

const active = computed(() => route.path === props.to)
</script>
