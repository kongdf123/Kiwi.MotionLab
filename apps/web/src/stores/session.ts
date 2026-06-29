import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { io, Socket } from 'socket.io-client'

export type SessionState = 'IDLE' | 'READY' | 'RUNNING' | 'PAUSED' | 'COMPLETED'

interface SessionDataEvent {
  sessionId: string
  timestamp: number
  payload: {
    force: number
  }
}

let socket: Socket | null = null

export const useSessionStore = defineStore('session', () => {
  // -----------------------------
  // STATE
  // -----------------------------
  const state = ref<SessionState>('IDLE')

  const selectedAthlete = ref<any>(null)

  const forceData = ref<number[]>([])

  const sessionId = ref<string | null>(null)

  const metrics = ref({
    peakForce: 0,
    avgForce: 0,
    fatigueIndex: 0,
    sampleCount: 0,
  })
  const history = ref<string[]>([])

  // -----------------------------
  // DERIVED
  // -----------------------------
  const latestForce = computed(() => forceData.value.at(-1) ?? 0)

  const peakForce = computed(() =>
    forceData.value.length ? Math.max(...forceData.value) : 0,
  )

  // -----------------------------
  // ACTIONS
  // -----------------------------
  // function selectAthlete(a: any) {
  //   selectedAthlete.value = a
  //   state.value = 'READY'
  // }
  function selectAthlete(athlete: any) {
    selectedAthlete.value = athlete
    sessionId.value = athlete.sessionId

    state.value = 'READY'
  }

  function start() {
    if (!selectedAthlete.value) {
      return
    }

    state.value = 'RUNNING'
    forceData.value = []
    sessionId.value = selectedAthlete.value.sessionId
    // `S-${Date.now()}`

    connectSocket()

    socket?.emit('session:join', sessionId.value)
  }

  function pause() {
    state.value = 'PAUSED'
  }

  function reset() {
    if (sessionId.value) {
      socket?.emit('session:leave', sessionId.value)
    }

    disconnectSocket()

    state.value = 'IDLE'
    forceData.value = []
  }

  function replay() {
    if (!sessionId.value) return

    socket?.emit(
      'session:replay',

      sessionId.value,
    )
  }

  function pushForce(v: number) {
    if (state.value !== 'RUNNING') return
    forceData.value.push(v)

    // prevent unbounded memory growth (important in real systems)
    if (forceData.value.length > 1000) {
      forceData.value.shift()
    }
  }

  // -----------------------------
  // SOCKET.IO LAYER (REAL-TIME)
  // -----------------------------
  function connectSocket() {
    if (socket) return

    socket = io('http://localhost:3000', {
      transports: ['websocket'],
    })

    socket.on('connect', () => {
      console.log('[Session] connected:', socket?.id)

      console.log('[Session] joining session:', sessionId.value)
      socket?.emit('session:join', sessionId.value)
    })

    // socket.on('session:data', (msg: SessionDataEvent) => {
    //   if (!msg?.payload?.force) return

    //   pushForce(msg.payload.force)
    // })
    socket.on('session:data', (msg: SessionDataEvent) => {
      if (msg.sessionId !== sessionId.value) {
        return
      }

      pushForce(msg.payload.force)
    })

    socket.on(
      'session:metrics',

      (data) => {
        if (data.sessionId !== sessionId.value) return

        metrics.value = data
      },
    )

    socket.on('disconnect', () => {
      console.log('[Session] disconnected')
    })
  }

  function disconnectSocket() {
    if (!socket) return

    socket.disconnect()
    socket = null
  }

  // -----------------------------
  // EXPOSE
  // -----------------------------
  return {
    // state
    state,
    selectedAthlete,
    forceData,
    metrics,
    sessionId,
    history,

    // derived
    latestForce,
    peakForce,

    // actions
    selectAthlete,
    start,
    pause,
    reset,
    replay,
  }
})
