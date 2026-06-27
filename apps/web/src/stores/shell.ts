import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useShellStore = defineStore(
  'shell',

  () => {
    const sidebarOpen = ref(true)

    const paletteOpen = ref(false)

    function toggleSidebar() {
      sidebarOpen.value = !sidebarOpen.value
    }

    function togglePalette() {
      paletteOpen.value = !paletteOpen.value
    }

    return {
      sidebarOpen,

      paletteOpen,

      toggleSidebar,

      togglePalette,
    }
  },
)
