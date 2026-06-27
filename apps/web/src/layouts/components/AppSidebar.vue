<template>
  <aside
    class="h-full flex flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-all duration-300 overflow-hidden"
    :style="{
      width: open ? '280px' : '88px',
    }"
  >
    <!-- Header -->
    <div class="h-[72px] px-6 flex items-center justify-between shrink-0">
      <div class="flex items-center gap-3 min-w-0">
        <div
          class="w-10 h-10 rounded-xl bg-[var(--primary)] flex items-center justify-center text-white font-bold shrink-0"
        >
          ML
        </div>

        <div v-if="open" class="truncate">
          <div class="text-sm text-[var(--muted)]">MotionLab</div>

          <div class="text-xs opacity-70">Performance Platform</div>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-3 py-4">
      <SidebarItem to="/" icon="◫" label="Dashboard" :collapsed="!open" />

      <SidebarItem
        to="/session"
        icon="▶"
        label="Live Session"
        :collapsed="!open"
      />

      <SidebarItem
        to="/analytics"
        icon="◉"
        label="Analytics"
        :collapsed="!open"
      />

      <SidebarItem to="/reports" icon="▣" label="Reports" :collapsed="!open" />

      <SidebarItem to="/devices" icon="⌁" label="Devices" :collapsed="!open" />
    </nav>

    <!-- Footer -->
    <div class="border-t border-[var(--border)] p-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-[var(--surface-2)]" />

        <div v-if="open" class="min-w-0">
          <div class="text-sm truncate">Sports Scientist</div>

          <div class="text-xs text-[var(--muted)]">Online</div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import SidebarItem from './SidebarItem.vue'

defineProps<{
  open: boolean
}>()
</script>
