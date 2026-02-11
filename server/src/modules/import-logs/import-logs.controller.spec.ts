import { Test, TestingModule } from '@nestjs/testing';
import { ImportLogsController } from './import-logs.controller';

describe('ImportLogsController', () => {
  let controller: ImportLogsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImportLogsController],
    }).compile();

    controller = module.get<ImportLogsController>(ImportLogsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
