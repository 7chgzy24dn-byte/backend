export class CreateJadwalDosenDto {
  nidn: string; // ✨ Tambahin ini bro
  namaDosen: string;
  mataKuliah: string;
  kelas: string;
  gedung: string;
  lantai: number;
  hari: string;
  tanggal: string;
  jam: string;
  metode: 'Online' | 'Offline';
}