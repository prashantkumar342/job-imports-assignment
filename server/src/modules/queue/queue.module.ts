import { Module } from '@nestjs/common';
import { QueueService } from './queue.service';
import { BullModule } from '@nestjs/bullmq';
import { MongooseModule } from '@nestjs/mongoose';
import { Job, JobSchema } from '../jobs/schemas/job.schema';
import { ImportLog, ImportLogSchema } from '../import-logs/schemas/import-log.schema';
import { QueueProcessor } from './queue.processor';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'job-import',
    }),
    MongooseModule.forFeature([
      { name: Job.name, schema: JobSchema },
      { name: ImportLog.name, schema: ImportLogSchema },
    ]),
    QueueModule,
  ],
  exports: [BullModule],
  providers: [QueueService, QueueProcessor],
})
export class QueueModule {}
