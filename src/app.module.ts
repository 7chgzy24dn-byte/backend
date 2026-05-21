import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { JadwalDosenModule } from './jadwal-dosen/jadwal-dosen.module';

@Module({
  imports: [MahasiswaModule, MatakuliahModule, JadwalDosenModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
