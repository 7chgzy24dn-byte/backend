import { Test, TestingModule } from '@nestjs/testing';
import { JadwalDosenController } from './jadwal-dosen.controller';
import { JadwalDosenService } from './jadwal-dosen.service';

describe('JadwalDosenController', () => {
  let controller: JadwalDosenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JadwalDosenController],
      providers: [JadwalDosenService],
    }).compile();

    controller = module.get<JadwalDosenController>(JadwalDosenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
