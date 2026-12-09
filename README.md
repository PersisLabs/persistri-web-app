# Persistri Web App

Frontend portal **Persatuan Islam Istri (Persistri)**, dibangun dengan Next.js 16 (App Router, Cache Components) dan Tailwind CSS 4.
Saat ini semua data masih **dummy**; backend Spring Boot menyusul.

## Menjalankan

Project ini memakai [Bun](https://bun.sh) sebagai package manager.

```bash
bun install
bun dev          # http://localhost:3000
bun run build    # build produksi
bun run lint
```

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Beranda: papan hero, statistik jenjang, kabar terbaru, agenda, tentang, bidang garapan, ajakan bergabung, kontak |
| `/berita` | Daftar berita + saring kategori (Event, Jamiyyah, News, PAUD, Hobi) + terpopuler |
| `/berita/[slug]` | Detail berita + berita lainnya |
| `/kegiatan` | Agenda kegiatan + saring jenjang (Pusat, Wilayah, Daerah, Cabang) |
| `/jenjang` | Empat tingkat pimpinan + pencari cabang per kota/provinsi |
| `/profil` | Visi-misi, pengurus pusat, bidang garapan, legalitas |
| `/kontak` | Alamat sekretariat + formulir (sementara membuka email) |
| `/kredit` | Sumber dan lisensi foto/video |

## Struktur data

```
src/lib/types.ts   # DTO: Berita, Kegiatan, PimpinanWilayah, Pengurus, BidangGarapan, Statistik
src/lib/dummy.ts   # data dummy (nama pengurus fiktif)
src/lib/api.ts     # lapisan akses data ("use cache"), pindah ke REST bila API_BASE_URL di-set
```

## Kontrak API (untuk backend Spring Boot)

Set `API_BASE_URL` di `.env.local` (mis. `API_BASE_URL=http://localhost:8080`). Frontend lalu memanggil endpoint berikut
dan mengharapkan JSON dengan bentuk persis seperti tipe di `src/lib/types.ts`:

| Method | Endpoint | Respons |
| --- | --- | --- |
| GET | `/api/v1/berita` | `Berita[]`, urut tanggal terbaru |
| GET | `/api/v1/berita/{slug}` | `Berita` atau `404` |
| GET | `/api/v1/kegiatan` | `Kegiatan[]` |
| GET | `/api/v1/wilayah` | `PimpinanWilayah[]` (berisi `daerah[]` dengan `jumlahCabang`) |
| GET | `/api/v1/pengurus-pusat` | `Pengurus[]` |
| GET | `/api/v1/bidang-garapan` | `BidangGarapan[]` |
| GET | `/api/v1/statistik` | `Statistik` |

Catatan:
- Tanggal memakai format ISO `yyyy-MM-dd` (`LocalDate` di Java).
- `Kegiatan.akses` bernilai `"TERBUKA"` atau `"ANGGOTA"`; `Kegiatan.jenjang` dan `Berita.kategori` mengikuti union type di `types.ts`.
- Data di-cache (`cacheLife("hours")` / `"days"`) dengan tag `berita`, `kegiatan`, `wilayah`, `pengurus`, `statistik`,
  sehingga nanti bisa di-revalidate lewat `revalidateTag` dari webhook backend.
- Formulir kontak sementara membuka `mailto:`; ganti dengan `POST /api/v1/pesan` setelah backend siap.

## Yang harus diganti sebelum rilis

- Semua isi di `src/lib/dummy.ts`: nama pengurus (fiktif), sebaran daerah/cabang, isi berita, agenda.
- Email `sekretariat@persistri.or.id` (dummy), visi-misi dan teks legalitas di `/profil`, tahun berdiri 1936 (mohon dikonfirmasi).
- Foto di `public/img/` adalah foto suasana berlisensi terbuka (Wikimedia Commons), bukan dokumentasi Persistri. Ganti dengan
  dokumentasi resmi; kredit tercatat di `public/img/credits.json` dan tampil di `/kredit`.
