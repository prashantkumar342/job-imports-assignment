import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { QueueService } from './queue.service';

@Processor('job-import') // must match queue name
export class QueueProcessor extends WorkerHost {
  constructor(private readonly queueService: QueueService) {
    super();
  }

  async process(job: Job<any>): Promise<any> {
    return this.queueService.process(job);
  }
}
