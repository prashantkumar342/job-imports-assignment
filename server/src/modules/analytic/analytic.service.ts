import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Job, JobDocument } from '../jobs/schemas/job.schema';
import { ImportLog, ImportLogDocument } from '../import-logs/schemas/import-log.schema';
import { ApiResponse } from 'src/common/utils/apiResponse';
import { AnalyticsGateway } from './analytic.gateway';

interface AggResult {
  total: number;
}

@Injectable()
export class AnalyticService {
  constructor(
    private analyticsGateway: AnalyticsGateway,
    @InjectModel(Job.name) private jobModel: Model<JobDocument>,
    @InjectModel(ImportLog.name) private importLogModel: Model<ImportLogDocument>,
  ) {}

  private getTodayRange() {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    return { start, end };
  }

  async getDashboardAnalytics() {
    const { totalJobs, totalImportLogs, totalImportsToday, totalNewJobsTodayAgg } =
      await this.calculateDashboardAnalytics();

    const totalNewJobsToday = (totalNewJobsTodayAgg as AggResult[])[0]?.total ?? 0;

    return new ApiResponse('Analytics', {
      totalJobs,
      totalImportLogs,
      today: {
        totalImports: totalImportsToday,
        newJobs: totalNewJobsToday,
      },
    });
  }

  async calculateDashboardAnalytics() {
    const { start, end } = this.getTodayRange();
    const [totalJobs, totalImportLogs, totalImportsToday, totalNewJobsTodayAgg] = await Promise.all(
      [
        this.jobModel.countDocuments(),

        this.importLogModel.countDocuments(),

        this.importLogModel.countDocuments({
          createdAt: { $gte: start, $lte: end },
        }),

        this.importLogModel.aggregate([
          {
            $match: {
              createdAt: { $gte: start, $lte: end },
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$newJobs' },
            },
          },
        ]),
      ],
    );
    return { totalJobs, totalImportLogs, totalImportsToday, totalNewJobsTodayAgg };
  }

  async emitLatestAnalytics() {
    const { totalJobs, totalImportLogs, totalImportsToday, totalNewJobsTodayAgg } =
      await this.calculateDashboardAnalytics();

    const totalNewJobsToday = (totalNewJobsTodayAgg as AggResult[])[0]?.total ?? 0;

    this.analyticsGateway.emitNewAnalytics({
      totalJobs,
      totalImportLogs,
      today: {
        totalImports: totalImportsToday,
        newJobs: totalNewJobsToday,
      },
    });
  }
}
