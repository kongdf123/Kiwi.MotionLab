export interface SessionEvent {
  force: any
  type: 'session:data'

  sessionId: string

  athleteId: string

  timestamp: number

  payload: {
    force: number
  }
}
