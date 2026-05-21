import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { JadwalDosenService } from './jadwal-dosen.service';
import { CreateJadwalDosenDto } from './dto/create-jadwal-dosen.dto';
import { UpdateJadwalDosenDto } from './dto/update-jadwal-dosen.dto';

@Controller('jadwal-dosen')
export class JadwalDosenController {
  constructor(private readonly jadwalDosenService: JadwalDosenService) {}

  @Post()
  create(@Body() createJadwalDosenDto: CreateJadwalDosenDto) {
    return this.jadwalDosenService.create(createJadwalDosenDto);
  }

  @Get()
  findAll() {
    return this.jadwalDosenService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.jadwalDosenService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateJadwalDosenDto: UpdateJadwalDosenDto) {
    return this.jadwalDosenService.update(+id, updateJadwalDosenDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.jadwalDosenService.remove(+id);
  }
}