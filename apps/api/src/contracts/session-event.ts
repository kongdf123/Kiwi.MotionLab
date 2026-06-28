export interface SessionEvent {
  type: 'session:data'

  sessionId: string

  athleteId: string

  timestamp: number

  payload: {
    force: number
  }
}
