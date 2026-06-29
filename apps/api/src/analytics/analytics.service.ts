import { Injectable } from '@nestjs/common'

import { average, peak, fatigue } from './metrics'

@Injectable()
export class AnalyticsService {
  private sessions = new Map<string, number[]>()

  ingest(
    sessionId: string,
    force: number,
  ) {
    const current = this.sessions.get(sessionId) ?? []

    current.push(force)

    if (current.length > 100) {
      current.shift()
    }

    this.sessions.set(sessionId, current)

    return {
      sessionId,

      peakForce: peak(current),

      avgForce: Math.round(average(current)),

      fatigueIndex: fatigue(current),

      sampleCount: current.length,
    }
  }
}
