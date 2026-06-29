import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets'
import { Inject } from '@nestjs/common'

import { Server, Socket } from 'socket.io'

import { SessionEvent } from './contracts/session-event'
import { AnalyticsService } from './analytics/analytics.service'
import { SessionStore } from './storage/session.store'

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class SessionGateway {
  // constructor(private readonly analyticsService: AnalyticsService) {
  //   console.log('Analytics injected:', !!analyticsService)
  // }
  constructor(
    @Inject(AnalyticsService)
    private readonly analyticsService: AnalyticsService,
    @Inject(SessionStore) private readonly sessionStore: SessionStore,
  ) {
    console.log('Analytics injected:', !!analyticsService)
  }

  @WebSocketServer()
  server!: Server

  // -------------------------
  // JOIN ROOM
  // -------------------------

  @SubscribeMessage('session:join')
  joinSession(
    @ConnectedSocket()
    client: Socket,

    @MessageBody()
    sessionId: string,
  ) {
    client.join(sessionId)

    console.log(`join ${client.id} → ${sessionId}`)
  }

  // -------------------------
  // LEAVE ROOM
  // -------------------------

  @SubscribeMessage('session:leave')
  leaveSession(
    @ConnectedSocket()
    client: Socket,

    @MessageBody()
    sessionId: string,
  ) {
    client.leave(sessionId)

    console.log(`leave ${client.id}`)
  }

  // -------------------------
  // STREAM
  // -------------------------

  @SubscribeMessage('session:data')
  handleData(
    @MessageBody()
    payload: SessionEvent,
  ) {
    //console.log(payload)
    this.sessionStore.append(
      payload.sessionId,
      payload.athleteId,
      payload.payload.force,
      payload.timestamp,
    )

    this.server.to(payload.sessionId).emit('session:data', payload)

    const force = payload?.payload?.force

    if (typeof force !== 'number') {
      console.warn('Invalid force payload', payload)

      return
    }

    const metrics = this.analyticsService?.ingest(payload.sessionId, force)

    this.server.to(payload.sessionId).emit('session:metrics', metrics)
  }

  // -------------------------
  // REPLAY
  // -------------------------
  @SubscribeMessage('session:replay')
  async replay(
    @MessageBody()
    sessionId: string,
  ) {
    const session = this.sessionStore.get(sessionId)

    if (!session) return

    for (const sample of session.samples) {
      await new Promise((r) => setTimeout(r, 100))

      this.server.to(sessionId).emit(
        'session:data',

        {
          sessionId,

          payload: {
            force: sample.force,
          },
        },
      )
    }
  }
}
