import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  namespace: '/import-logs',
  cors: true,
})
export class ImportLogsGateway {
  @WebSocketServer()
  server: Server;

  emitNewLog(log: any) {
    this.server.emit('import-log:new', log);
  }
}
