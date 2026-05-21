import { Module } from '@nestjs/common';
import { JadwalDosenService } from './jadwal-dosen.service';
import { JadwalDosenController } from './jadwal-dosen.controller';

@Module({
  controllers: [JadwalDosenController],
  providers: [JadwalDosenService],
})
export class JadwalDosenModule {}
