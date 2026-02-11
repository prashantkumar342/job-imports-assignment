import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import { Queue } from 'bullmq';
import { parseStringPromise } from 'xml2js';
import { JobFeedItem } from './types/job.types';
import { JobFeedXML } from 'src/common/types/xml-response.type';
import { SearchJobsDto } from './dto/job.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Job as JobSchema } from '../jobs/schemas/job.schema';
import { Model, Types } from 'mongoose';
import { ApiResponse } from 'src/common/utils/apiResponse';

@Injectable()
export class JobsService {
  private readonly logger = new Logger(JobsService.name);
  constructor(
    @InjectQueue('job-import') private jobQueue: Queue,
    @InjectModel(JobSchema.name) private jobModel: Model<JobSchema>,
  ) {}

  // ============= fetch jobs and push in queue =============
  async fetchAndQueue(feedUrl: string) {
    try {
      const { data } = await axios.get<string>(feedUrl, { timeout: 50000 });

      const json = (await parseStringPromise(data, {
        explicitArray: false,
        mergeAttrs: true,
      })) as JobFeedXML;

      const items = json?.rss?.channel?.item;
      if (!items) {
        this.logger.warn(`No jobs found from ${feedUrl}`);
        return [];
      }

      const jobs: JobFeedItem[] = Array.isArray(items) ? items : [items];

      // validate minimal fields
      const validJobs = jobs.filter((j) => j?.title && j?.link && j?.pubDate);

      if (!validJobs.length) {
        this.logger.warn(`Fetched but invalid structure from ${feedUrl}`);
        return [];
      }

      // push to queue
      const job = await this.jobQueue.add(
        'import-jobs',
        { jobs: validJobs, source: feedUrl },
        {
          attempts: 3,
          backoff: { type: 'exponential', delay: 3000 },
          removeOnComplete: true,
        },
      );

      this.logger.log(`Queued ${validJobs.length} jobs from ${feedUrl} | queueId=${job.id}`);

      return new ApiResponse('Jobs Fetched and Queued', validJobs);
    } catch (err: unknown) {
      if (err instanceof Error) {
        this.logger.error(`Feed error ${feedUrl} -> ${err.message}`);
      } else {
        this.logger.error(`Feed error ${feedUrl} -> ${String(err)}`);
      }
      return [];
    }
  }

  // ============= get jobs from our db =============
  async getJobs(data: SearchJobsDto) {
    const { page, limit, search } = data;
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const [jobs, total] = await Promise.all([
      this.jobModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.jobModel.countDocuments(filter),
    ]);

    return new ApiResponse('Jobs fetched successfully', {
      data: jobs,
      meta: {
        page,
        limit,
        total,
        hasMore: page * limit < total,
      },
    });
  }

  // ============= get a job =============
  async getJobById(id: string) {
    const jobObjId = new Types.ObjectId(id);
    const job = await this.jobModel.findById(jobObjId);

    if (!job) {
      throw new NotFoundException(`Job not found with id ${id}`);
    }
    return new ApiResponse('Job fetched successfully', job);
  }
}
