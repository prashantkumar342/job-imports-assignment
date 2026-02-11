import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JobsService } from './jobs.service';
import { AuthAdminGuard } from 'src/common/guards/AuthAdmin.guard';
import { GetJobByIdDto, SearchJobsDto } from './dto/job.dto';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  // test single feed run
  @UseGuards(AuthAdminGuard)
  @Post('fetch')
  async testSingleFeed() {
    const feed = 'https://jobicy.com/?feed=job_feed';
    return await this.jobsService.fetchAndQueue(feed);
  }

  // ============= get jobs (admin) =============
  @UseGuards(AuthAdminGuard)
  @Get()
  async getJobs(@Query() query: SearchJobsDto) {
    return this.jobsService.getJobs(query);
  }

  // ============= get job =============
  @UseGuards(AuthAdminGuard)
  @Get(':id')
  async getJobById(@Param() param: GetJobByIdDto) {
    if (!param.id) {
      throw new BadRequestException('Invalid job id');
    }
    return this.jobsService.getJobById(param.id);
  }
}
