import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  namespace: '/job',
  cors: true,
})
export class JobsGateway {
  @WebSocketServer()
  server: Server;

  emitNewJob(job: any) {
    this.server.emit('job:new', job);
  }
}
