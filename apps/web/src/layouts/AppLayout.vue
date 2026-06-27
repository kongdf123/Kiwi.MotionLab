<template>
  <div class="h-screen flex overflow-hidden bg-[var(--bg)]">
    <!-- Desktop Sidebar -->
    <div class="hidden md:block">
      <AppSidebar :open="shell.sidebarOpen" />
    </div>

    <!-- Main Area -->
    <div class="flex flex-1 flex-col min-w-0">
      <!-- Mobile Navigation -->
      <div
        class="md:hidden h-[72px] border-b border-[var(--border)] flex items-center px-4"
      >
        <button class="text-xl" @click="shell.toggleSidebar()">☰</button>

        <span class="ml-4 font-semibold"> MotionLab </span>
      </div>

      <!-- Topbar -->
      <AppTopbar />

      <!-- Workspace -->
      <main class="flex-1 overflow-auto p-8">
        <AppWorkspace>
          <slot />
        </AppWorkspace>
      </main>
    </div>

    <!-- Mobile Sidebar Overlay -->
    <Transition
      enter-active-class="transition duration-300"
      leave-active-class="transition duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="shell.sidebarOpen"
        class="fixed inset-0 z-50 md:hidden bg-black/50"
        @click="shell.toggleSidebar()"
      >
        <div class="h-full w-[280px]" @click.stop>
          <AppSidebar :open="true" />
        </div>
      </div>
    </Transition>

    <!-- Command Palette -->
    <CommandPalette />
  </div>
</template>

<script setup>
import { useShellStore } from '@/stores/shell'
import AppSidebar from './components/AppSidebar.vue'
import AppTopbar from './components/AppTopbar.vue'
import CommandPalette from './components/CommandPalette.vue'
import AppWorkspace from './components/AppWorkspace.vue'

const shell = useShellStore()
</script>
