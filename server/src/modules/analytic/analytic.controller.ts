import { Controller, Get, UseGuards } from '@nestjs/common';
import { AnalyticService } from './analytic.service';
import { AuthAdminGuard } from 'src/common/guards/AuthAdmin.guard';

@Controller('analytic')
export class AnalyticController {
  constructor(private readonly analyticService: AnalyticService) {}

  // ============= get analytics =============
  @UseGuards(AuthAdminGuard)
  @Get('get-dashboard-analytics')
  async getAnalytics() {
    return await this.analyticService.getDashboardAnalytics();
  }
}
