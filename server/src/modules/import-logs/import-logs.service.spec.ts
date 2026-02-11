import { Test, TestingModule } from '@nestjs/testing';
import { ImportLogsService } from './import-logs.service';

describe('ImportLogsService', () => {
  let service: ImportLogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ImportLogsService],
    }).compile();

    service = module.get<ImportLogsService>(ImportLogsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
