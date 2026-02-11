import { Module } from '@nestjs/common';
import { AnalyticService } from './analytic.service';
import { AnalyticController } from './analytic.controller';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { Job, JobSchema } from '../jobs/schemas/job.schema';
import { ImportLog, ImportLogSchema } from '../import-logs/schemas/import-log.schema';
import { AnalyticsGateway } from './analytic.gateway';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
    }),
    MongooseModule.forFeature([
      { name: Job.name, schema: JobSchema },
      { name: ImportLog.name, schema: ImportLogSchema },
    ]),
  ],
  providers: [AnalyticsGateway, AnalyticService],
  controllers: [AnalyticController],
})
export class AnalyticModule {}
