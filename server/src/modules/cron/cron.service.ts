import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { JobsService } from '../jobs/jobs.service';

@Injectable()
export class CronService {
  private readonly logger = new Logger(CronService.name);

  constructor(private readonly jobsService: JobsService) {}

  // every 1 hour
  @Cron('0 * * * *')
  async handleCron() {
    this.logger.log('Running hourly job import...');

    await this.jobsService.fetchAndQueue('https://jobicy.com/?feed=job_feed');
  }
}
