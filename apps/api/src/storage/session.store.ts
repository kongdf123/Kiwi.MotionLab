import { Injectable } from '@nestjs/common'

import { StoredSession } from './types'

@Injectable()
export class SessionStore {
  private sessions = new Map<string, StoredSession>()

  append(
    sessionId: string,

    athleteId: string,

    force: number,

    timestamp: number,
  ) {
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(
        sessionId,

        {
          sessionId,

          athleteId,

          startedAt: Date.now(),

          samples: [],
        },
      )
    }

    this.sessions.get(sessionId)!.samples.push({
      timestamp,

      force,
    })
  }

  get(sessionId: string) {
    return this.sessions.get(sessionId)
  }

  list() {
    return [...this.sessions.values()]
  }
}
