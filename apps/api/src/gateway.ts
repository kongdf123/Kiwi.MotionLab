import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets'

import { Server, Socket } from 'socket.io'

import { SessionEvent } from './contracts/session-event'

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class SessionGateway {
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
    this.server.to(payload.sessionId).emit('session:data', payload)
  }
}
