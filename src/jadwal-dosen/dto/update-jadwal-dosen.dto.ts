import { PartialType } from '@nestjs/mapped-types';
import { CreateJadwalDosenDto } from './create-jadwal-dosen.dto';

export class UpdateJadwalDosenDto extends PartialType(CreateJadwalDosenDto) {}
