import 'reflect-metadata'
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection
} from '@nestjs/websockets'

import { Server, Socket } from 'socket.io'

@WebSocketGateway({
  cors: {
    origin: '*'
  }
})
export class SessionGateway implements OnGatewayConnection {

  @WebSocketServer()
  server!: Server

  handleConnection(client: Socket) {
    console.log('connected:', client.id)
  }

  @SubscribeMessage('session:data')
  handleSessionData(client: Socket, payload: any) {
    this.server.emit('session:data', payload)
  }
}
