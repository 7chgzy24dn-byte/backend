import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJadwalDosenDto } from './dto/create-jadwal-dosen.dto';
import { UpdateJadwalDosenDto } from './dto/update-jadwal-dosen.dto';

@Injectable()
export class JadwalDosenService {
  // Simulasi database pake array dulu bro biar cepet & aman pas demo UTS
  private jadwalList = [];
  private idCounter = 1;

  create(createJadwalDosenDto: CreateJadwalDosenDto) {
    const newJadwal = {
      id: this.idCounter++,
      ...createJadwalDosenDto,
    };
    this.jadwalList.push(newJadwal);
    return newJadwal;
  }

  findAll() {
    return this.jadwalList;
  }

  findOne(id: number) {
    const jadwal = this.jadwalList.find((item) => item.id === id);
    if (!jadwal) throw new NotFoundException(`Jadwal dengan ID ${id} tidak ditemukan`);
    return jadwal;
  }

  update(id: number, updateJadwalDosenDto: UpdateJadwalDosenDto) {
    const index = this.jadwalList.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`Jadwal dengan ID ${id} tidak ditemukan`);
    
    this.jadwalList[index] = {
      ...this.jadwalList[index],
      ...updateJadwalDosenDto,
    };
    return this.jadwalList[index];
  }

  remove(id: number) {
    const index = this.jadwalList.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`Jadwal dengan ID ${id} tidak ditemukan`);
    
    const deleted = this.jadwalList[index];
    this.jadwalList = this.jadwalList.filter((item) => item.id !== id);
    return { message: `Jadwal milik ID ${id} berhasil dihapus`, data: deleted };
  }
}