import { Module } from '@nestjs/common';
import { ImportLogsService } from './import-logs.service';
import { ImportLog, ImportLogSchema } from './schemas/import-log.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { ImportLogsController } from './import-logs.controller';
import { JwtModule } from '@nestjs/jwt';
import { ImportLogsGateway } from './import-logs.gateway';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
    }),
    MongooseModule.forFeature([{ name: ImportLog.name, schema: ImportLogSchema }]),
  ],
  providers: [ImportLogsService, ImportLogsGateway],
  controllers: [ImportLogsController],
  exports: [ImportLogsService],
})
export class ImportLogsModule {}
