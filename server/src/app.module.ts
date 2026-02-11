import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './app.service';
import { JobsModule } from './modules/jobs/jobs.module';
import { MongooseModule } from '@nestjs/mongoose';
import { QueueModule } from './modules/queue/queue.module';
import { ImportLogsModule } from './modules/import-logs/import-logs.module';
import { CronModule } from './modules/cron/cron.module';
import { BullModule } from '@nestjs/bullmq';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { AnalyticModule } from './modules/analytic/analytic.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
      },
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
    ScheduleModule.forRoot(),
    JobsModule,
    QueueModule,
    ImportLogsModule,
    CronModule,
    AuthModule,
    UserModule,
    AnalyticModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
