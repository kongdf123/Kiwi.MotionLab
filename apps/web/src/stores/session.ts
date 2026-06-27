import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type SessionState = 'IDLE' | 'READY' | 'RUNNING' | 'PAUSED' | 'COMPLETED'

export const useSessionStore = defineStore('session', () => {
  const state = ref<SessionState>('IDLE')

  const selectedAthlete = ref<any>(null)

  const forceData = ref<number[]>([])

  function selectAthlete(a: any) {
    selectedAthlete.value = a
    state.value = 'READY'
  }

  function start() {
    state.value = 'RUNNING'
    forceData.value = []
  }

  function pause() {
    state.value = 'PAUSED'
  }

  function reset() {
    state.value = 'IDLE'
    forceData.value = []
  }

  function pushForce(v: number) {
    if (state.value !== 'RUNNING') return
    forceData.value.push(v)
  }

  const latestForce = computed(() => forceData.value.at(-1) ?? 0)

  return {
    state,
    selectedAthlete,
    forceData,
    latestForce,
    selectAthlete,
    start,
    pause,
    reset,
    pushForce,
  }
})
