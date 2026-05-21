import { Test, TestingModule } from '@nestjs/testing';
import { JadwalDosenService } from './jadwal-dosen.service';

describe('JadwalDosenService', () => {
  let service: JadwalDosenService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JadwalDosenService],
    }).compile();

    service = module.get<JadwalDosenService>(JadwalDosenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
