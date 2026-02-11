import { Module } from '@nestjs/common';
import { QueueService } from './queue.service';
import { BullModule } from '@nestjs/bullmq';
import { MongooseModule } from '@nestjs/mongoose';
import { Job, JobSchema } from '../jobs/schemas/job.schema';
import { ImportLog, ImportLogSchema } from '../import-logs/schemas/import-log.schema';
import { QueueProcessor } from './queue.processor';
import { ImportLogsGateway } from '../import-logs/import-logs.gateway';
import { JobsGateway } from '../jobs/jobs.gateway';
import { AnalyticsGateway } from '../analytic/analytic.gateway';
import { AnalyticService } from '../analytic/analytic.service';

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
  providers: [
    QueueService,
    QueueProcessor,
    ImportLogsGateway,
    JobsGateway,
    AnalyticsGateway,
    AnalyticService,
  ],
})
export class QueueModule {}
