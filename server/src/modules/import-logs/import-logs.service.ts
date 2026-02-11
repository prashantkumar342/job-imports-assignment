import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ImportLog } from './schemas/import-log.schema';
import { GetImportLogsDto } from './dto/logs.dto';
import { ApiResponse } from 'src/common/utils/apiResponse';
import { ImportLogEntity } from './types/logs.types';
import { ImportLogsGateway } from './import-logs.gateway';

@Injectable()
export class ImportLogsService {
  constructor(
    @InjectModel(ImportLog.name)
    private logModel: Model<ImportLog>,
    private gateway: ImportLogsGateway,
  ) {}

  // ============= get import logs =============
  async getImportLogs(query: GetImportLogsDto) {
    const { page, limit, search, fromDate, toDate } = query;
    const skip = (page - 1) * limit;

    const filter: {
      fileName?: { $regex: string; $options: string };
      createdAt?: { $gte?: Date; $lte?: Date };
    } = {};

    if (search) {
      filter.fileName = { $regex: search, $options: 'i' };
    }

    if (fromDate || toDate) {
      filter.createdAt = {};

      if (fromDate) {
        filter.createdAt.$gte = new Date(fromDate);
      }

      if (toDate) {
        const end = new Date(toDate);
        end.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = end;
      }
    }

    const [logs, total] = await Promise.all([
      this.logModel
        .find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean<ImportLogEntity[]>(),
      this.logModel.countDocuments(filter),
    ]);

    return new ApiResponse('Import logs fetched', {
      data: logs,
      meta: {
        page,
        limit,
        total,
        hasMore: page * limit < total,
      },
    });
  }
}
