/**
 * Kontrak data (DTO) antara frontend dan backend.
 * Backend Spring Boot nanti cukup mengembalikan JSON dengan bentuk yang sama
 * (lihat README bagian "Kontrak API").
 */

export type KategoriBerita = "Event" | "Jamiyyah" | "News" | "PAUD" | "Hobi";

export type Jenjang = "Pusat" | "Wilayah" | "Daerah" | "Cabang";

export interface Berita {
  slug: string;
  judul: string;
  ringkasan: string;
  /** Paragraf isi berita, berurutan. */
  isi: string[];
  kategori: KategoriBerita;
  /** ISO date, mis. "2026-12-05". */
  tanggal: string;
  penulis: string;
  /** Path gambar sampul, relatif ke /public atau URL absolut dari backend. */
  gambar: string;
  /** Jumlah dibaca, untuk "Terpopuler". */
  dibaca: number;
}

export interface Kegiatan {
  slug: string;
  judul: string;
  deskripsi: string;
  jenjang: Jenjang;
  /** Nama penyelenggara, mis. "PC. Citamiang". */
  penyelenggara: string;
  tempat: string;
  kota: string;
  /** ISO date. */
  tanggalMulai: string;
  tanggalSelesai?: string;
  /** Jam, mis. "05.00–06.30 WIB". */
  waktu: string;
  akses: "TERBUKA" | "ANGGOTA";
  /** Perkiraan jumlah peserta. */
  peserta: number;
  gambar: string;
}

export interface PimpinanDaerah {
  nama: string;
  jumlahCabang: number;
}

export interface PimpinanWilayah {
  kode: string;
  provinsi: string;
  sekretariat: string;
  daerah: PimpinanDaerah[];
}

export interface Pengurus {
  nama: string;
  jabatan: string;
}

export interface BidangGarapan {
  nama: string;
  uraian: string;
}

export interface Statistik {
  anggota: number;
  pengurusPusat: number;
  wilayah: number;
  daerah: number;
  cabang: number;
  paud: number;
}
