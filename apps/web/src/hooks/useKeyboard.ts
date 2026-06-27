import { onMounted } from 'vue'
import { useShellStore } from '@/stores/shell'

export function useKeyboard() {
  const shell = useShellStore()

  onMounted(() => {
    window.addEventListener(
      'keydown',

      (e) => {
        if (e.metaKey && e.key === 'k') {
          e.preventDefault()

          shell.togglePalette()
        }
      },
    )
  })
}
