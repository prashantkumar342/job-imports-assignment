import { Injectable, Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Job as JobSchema } from '../jobs/schemas/job.schema';
import { ImportLog } from '../import-logs/schemas/import-log.schema';
import { JobFeedItem } from '../jobs/types/job.types';
import { ImportLogsGateway } from '../import-logs/import-logs.gateway';
import { JobsGateway } from '../jobs/jobs.gateway';
import { AnalyticService } from '../analytic/analytic.service';

@Injectable()
export class QueueService {
  private readonly logger = new Logger(QueueService.name);

  constructor(
    private importLogsGateway: ImportLogsGateway,
    private jobsGateway: JobsGateway,
    private analyticsService: AnalyticService,
    @InjectModel(JobSchema.name) private jobModel: Model<JobSchema>,
    @InjectModel(ImportLog.name) private importLogModel: Model<ImportLog>,
  ) {}

  async process(job: Job<any>): Promise<boolean> {
    if (job.name !== 'import-jobs') return true;

    const { jobs, source } = job.data as {
      jobs: JobFeedItem[];
      source: string;
    };

    let newJobs = 0;
    let updatedJobs = 0;
    let failedJobs = 0;
    const failedReasons: string[] = [];

    for (const item of jobs) {
      try {
        const jobId = item?.guid?._ || item?.link;
        if (!jobId) continue;

        const existing = await this.jobModel.findOne({ jobId });

        const payload = {
          jobId,
          title: item.title,
          company: item['job_listing:company'] || '',
          location: item['job_listing:location'] || '',
          jobType: item['job_listing:job_type'] || '',
          description: item.description || '',
          contentHtml: item['content:encoded'] || '',
          image: item['media:content']?.url || '',
          url: item.link,
          postedAt: item.pubDate ? new Date(item.pubDate) : undefined,
          source,
        };

        if (existing) {
          await this.jobModel.updateOne({ jobId }, payload);
          updatedJobs++;
        } else {
          const newJob = await this.jobModel.create(payload);
          this.jobsGateway.emitNewJob(newJob);
          newJobs++;
        }
      } catch (err: unknown) {
        failedJobs++;
        if (err instanceof Error) failedReasons.push(err.message);
      }
    }

    // create import log + emit realtime event
    const log = await this.importLogModel.create({
      fileName: source,
      totalFetched: jobs.length,
      totalImported: newJobs + updatedJobs,
      newJobs,
      updatedJobs,
      failedJobs,
      failedReasons,
    });

    this.importLogsGateway.emitNewLog(log);
    await this.analyticsService.emitLatestAnalytics();

    this.logger.log(`Import done | new:${newJobs} updated:${updatedJobs} failed:${failedJobs}`);

    return true;
  }
}
