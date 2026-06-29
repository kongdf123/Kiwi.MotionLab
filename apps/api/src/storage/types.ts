export interface StoredSample {
  timestamp: number

  force: number
}

export interface StoredSession {
  sessionId: string

  athleteId: string

  startedAt: number

  samples: StoredSample[]
}
