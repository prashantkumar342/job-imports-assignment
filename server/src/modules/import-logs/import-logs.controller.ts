import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ImportLogsService } from './import-logs.service';
import { GetImportLogsDto } from './dto/logs.dto';
import { AuthAdminGuard } from 'src/common/guards/AuthAdmin.guard';

@Controller('import-logs')
export class ImportLogsController {
  constructor(private readonly service: ImportLogsService) {}

  @UseGuards(AuthAdminGuard)
  @Get()
  async getLogs(@Query() query: GetImportLogsDto) {
    return this.service.getImportLogs(query);
  }
}
