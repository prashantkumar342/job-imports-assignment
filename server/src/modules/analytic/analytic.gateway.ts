import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  namespace: '/analytics',
  cors: true,
})
export class AnalyticsGateway {
  @WebSocketServer()
  server: Server;

  emitNewAnalytics(log: any) {
    this.server.emit('analytics:new', log);
  }
}
