import { Module } from '@nestjs/common';
import { CronService } from './cron.service';
import { JobsModule } from '../jobs/jobs.module';

@Module({
  imports: [JobsModule],
  providers: [CronService],
})
export class CronModule {}
