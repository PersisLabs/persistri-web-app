/**
 * DATA DUMMY — hanya untuk tampilan. Semua nama pengurus, jumlah, alamat
 * wilayah dan isi berita adalah contoh dan harus diganti data resmi dari
 * backend Spring Boot.
 */
import type {
  Berita,
  BidangGarapan,
  Kegiatan,
  Pengurus,
  PimpinanWilayah,
} from "./types";

const img = (name: string) => `/img/${name}.jpg`;

export const berita: Berita[] = [
  {
    slug: "pw-jabar-matangkan-muswil-viii",
    judul: "Muswil VIII Jabar digelar bersama expo UMKM",
    ringkasan:
      "Musyawarah Wilayah VIII digelar bersama expo UMKM anggota dan penghargaan untuk 27 pimpinan daerah di Jawa Barat.",
    isi: [
      "Pimpinan Wilayah Persistri Jawa Barat menuntaskan persiapan Musyawarah Wilayah (Muswil) VIII yang dirangkai dengan Persistri Jabar Expo 2026. Kegiatan berlangsung sehari penuh, pukul 08.00 sampai 16.30 WIB.",
      "Muswil mengusung tema “Persistri hebat bertransformasi, berkarakter, dan berkemajuan dalam membangun peradaban umat”. Selain memilih pimpinan wilayah periode baru, forum ini menyerahkan penghargaan kepada 27 pimpinan daerah atas capaian program selama satu periode.",
      "Expo menghadirkan produk kuliner, busana muslimah dan kerajinan karya anggota dari berbagai cabang. Panitia berharap expo menjadi ruang temu antara pelaku usaha anggota dan jamaah yang lebih luas.",
    ],
    kategori: "Event",
    tanggal: "2026-12-05",
    penulis: "Tim Kominfo PP",
    gambar: img("gedung-sate"),
    dibaca: 1840,
  },
  {
    slug: "persistri-soroti-maraknya-bullying",
    judul: "Persistri ajak keluarga lawan perundungan",
    ringkasan:
      "PP Persistri menilai perundungan terhadap anak sebagai ancaman serius, bukan sekadar kenakalan remaja.",
    isi: [
      "Pimpinan Pusat Persistri menyampaikan keprihatinan atas maraknya kasus perundungan yang menimpa anak dan remaja. Menurut PP Persistri, perundungan bukan kenakalan biasa melainkan ancaman serius bagi tumbuh kembang anak.",
      "Persistri mengajak orang tua, sekolah dan lingkungan untuk memperkuat ketahanan keluarga: membangun komunikasi yang hangat di rumah, peka terhadap perubahan perilaku anak, dan berani melapor ketika menemukan kekerasan.",
      "Bidang Ketahanan Keluarga akan menyusun materi kajian tentang pencegahan perundungan untuk dipakai di pengajian cabang mulai awal 2027.",
    ],
    kategori: "News",
    tanggal: "2026-11-30",
    penulis: "Tim Kominfo PP",
    gambar: img("pelatihan-perempuan"),
    dibaca: 2310,
  },
  {
    slug: "tk-persis-496-al-maraghi-resmi-berdiri",
    judul: "TK Persis 496 Al Maraghi resmi berdiri",
    ringkasan:
      "Bidang Tarbiyah melantik kepala TK baru, menambah satu lagi PAUD Persis di Kabupaten Bandung Barat.",
    isi: [
      "Bidang Tarbiyah PP Persistri melantik kepala TK Persis 496 Al Maraghi di Desa Puteran, Kecamatan Cikalong Wetan, Kabupaten Bandung Barat.",
      "Kehadiran TK ini menambah jumlah satuan PAUD Persis yang dibina Persistri. Pengurus berharap lembaga baru ini menjadi tempat anak-anak mengenal Al-Qur'an sejak dini dengan cara yang menyenangkan.",
    ],
    kategori: "PAUD",
    tanggal: "2026-11-29",
    penulis: "Bidang Tarbiyah",
    gambar: img("anak-tk"),
    dibaca: 1205,
  },
  {
    slug: "pembukaan-muskernas-v-persistri",
    judul: "Muskernas V dibuka: dakwah dan keluarga",
    ringkasan:
      "Musyawarah Kerja Nasional V dibuka di Bandung dengan tema aktualisasi nilai Sirah Jihad Persistri.",
    isi: [
      "Musyawarah Kerja Nasional (Muskernas) V Persistri resmi dibuka di Bandung dan diikuti utusan pimpinan wilayah dan daerah dari seluruh Indonesia.",
      "Tema yang diangkat adalah “Aktualisasi nilai Sirah Jihad Persistri dalam dakwah jam'iyyah untuk mengokohkan ketahanan keluarga”. Ketua Umum mengingatkan bahwa dakwah di luar rumah dan ketahanan di dalam rumah harus berjalan seimbang.",
      "Selama tiga hari, peserta membahas evaluasi program kerja, rencana tahun 2027, serta peluncuran buku Sirah Jihad Persistri.",
    ],
    kategori: "Jamiyyah",
    tanggal: "2026-11-14",
    penulis: "Tim Kominfo PP",
    gambar: img("selasar-masjid"),
    dibaca: 3120,
  },
  {
    slug: "delegasi-pelatihan-diplomasi-islam-wasatiyah",
    judul: "Dua delegasi ikuti pelatihan diplomasi MUI",
    ringkasan:
      "Pelatihan lanjutan berlangsung dua hari di sebuah pondok pesantren di Jakarta Selatan.",
    isi: [
      "PP Persistri mengutus dua delegasi untuk mengikuti pelatihan diplomasi Islam wasatiyah tingkat lanjut yang diselenggarakan Majelis Ulama Indonesia.",
      "Materi pelatihan meliputi komunikasi lintas budaya, isu muslimah di forum internasional dan praktik dakwah yang moderat. Delegasi akan membagikan hasil pelatihan kepada pengurus wilayah.",
    ],
    kategori: "News",
    tanggal: "2026-11-09",
    penulis: "Tim Kominfo PP",
    gambar: img("homann-bandoeng"),
    dibaca: 860,
  },
  {
    slug: "pd-persis-dan-persistri-belu-dibentuk",
    judul: "PD Persistri Belu dibentuk di perbatasan",
    ringkasan:
      "Pimpinan daerah baru di Nusa Tenggara Timur menjadi salah satu titik dakwah paling timur Persistri.",
    isi: [
      "Pimpinan Daerah Persistri Kabupaten Belu resmi dibentuk bersamaan dengan PD Persis setempat. Kabupaten Belu berbatasan langsung dengan Timor Leste.",
      "Pembentukan pimpinan daerah ini diharapkan memperkuat pembinaan muslimah di wilayah perbatasan, terutama melalui pengajian rutin dan tahsin Al-Qur'an.",
    ],
    kategori: "Jamiyyah",
    tanggal: "2026-10-18",
    penulis: "Tim Kominfo PP",
    gambar: img("majelis-taklim"),
    dibaca: 1490,
  },
  {
    slug: "umrah-bersama-2026-menapaki-jejak-shahabiyah",
    judul: "300 jamaah ikuti Umrah Bersama 2026",
    ringkasan:
      "Program umrah bersama PP Persistri diikuti 300 jamaah dari berbagai wilayah.",
    isi: [
      "PP Persistri menuntaskan program Umrah Bersama 2026 bertema “Menapaki Jejak Shahabiyah”. Sebanyak 300 jamaah dari berbagai wilayah berangkat dalam beberapa kelompok.",
      "Selain manasik dan ibadah, jamaah mengikuti kajian sirah tentang para sahabat perempuan Rasulullah ﷺ di sela perjalanan.",
    ],
    kategori: "Event",
    tanggal: "2026-09-21",
    penulis: "Tim Kominfo PP",
    gambar: img("masjidil-haram"),
    dibaca: 4025,
  },
  {
    slug: "manasik-umrah-bersama-persistri",
    judul: "Manasik umrah “Menapaki Jejak Shahabiyah”",
    ringkasan: "Calon jamaah mengikuti manasik sebelum keberangkatan program umrah bersama.",
    isi: [
      "Calon jamaah Umrah Bersama 2026 mengikuti manasik di Bandung. Materi meliputi tata cara umrah, kesehatan selama perjalanan dan adab di Tanah Suci.",
    ],
    kategori: "Event",
    tanggal: "2026-09-06",
    penulis: "Tim Kominfo PP",
    gambar: img("dalail-khayrat"),
    dibaca: 1130,
  },
  {
    slug: "upgrading-tim-maruf",
    judul: "Tim Ma'ruf segarkan strategi dakwah",
    ringkasan: "Tim dakwah pusat menyegarkan metode dan materi untuk jamaah lintas usia.",
    isi: [
      "Bidang Dakwah PP Persistri menggelar upgrading bagi Tim Ma'ruf. Peserta berlatih menyusun materi kajian yang relevan bagi jamaah muda maupun lansia.",
      "Upgrading juga membahas pemanfaatan media sosial untuk dakwah tanpa meninggalkan pengajian tatap muka di cabang.",
    ],
    kategori: "Jamiyyah",
    tanggal: "2026-07-30",
    penulis: "Bidang Dakwah",
    gambar: img("pelatihan-perempuan"),
    dibaca: 770,
  },
  {
    slug: "pembinaan-hingga-kepulauan-sapeken",
    judul: "Pembinaan PAUD sampai Kepulauan Sapeken",
    ringkasan: "Tim PAUD menyeberang ke Sapeken, Sumenep, untuk membina guru dan lembaga PAUD Persis.",
    isi: [
      "Tim Bidang PAUD PP Persistri melakukan perjalanan ke Kepulauan Sapeken di Kabupaten Sumenep untuk membina lembaga PAUD Persis setempat.",
      "Pembinaan meliputi administrasi lembaga, kurikulum berbasis Al-Qur'an dan pelatihan guru.",
    ],
    kategori: "PAUD",
    tanggal: "2026-07-01",
    penulis: "Bidang PAUD",
    gambar: img("anak-tk"),
    dibaca: 980,
  },
  {
    slug: "paud-persis-amanah-jamiyah",
    judul: "PAUD Persis adalah amanah jam'iyyah",
    ringkasan: "Rapat koordinasi PAUD membahas integrasi kelembagaan dan standar mutu.",
    isi: [
      "Dalam rapat koordinasi, PP Persistri menegaskan bahwa PAUD Persis adalah amanah jam'iyyah yang harus dikelola dengan regulasi yang jelas.",
      "Rapat menyepakati penyusunan pedoman kelembagaan yang berlaku untuk seluruh PAUD Persis.",
    ],
    kategori: "PAUD",
    tanggal: "2026-06-16",
    penulis: "Bidang PAUD",
    gambar: img("jalan-braga"),
    dibaca: 640,
  },
  {
    slug: "pd-persistri-mukomuko-musda-pertama",
    judul: "PD Mukomuko gelar musda pertama",
    ringkasan: "Musyawarah daerah pertama memilih pimpinan daerah definitif di Bengkulu.",
    isi: [
      "PD Persistri Kabupaten Mukomuko, Bengkulu, menggelar musyawarah daerah pertama sejak dibentuk.",
      "Musda memilih pimpinan daerah definitif dan menetapkan program kerja dua tahun ke depan.",
    ],
    kategori: "Jamiyyah",
    tanggal: "2026-06-03",
    penulis: "PW Bengkulu",
    gambar: img("masjid-raya-bandung"),
    dibaca: 520,
  },
  {
    slug: "pelatihan-p3k-keluarga-tangguh-bencana",
    judul: "Pelatihan P3K “Keluarga Tangguh Bencana”",
    ringkasan: "Anggota berlatih pertolongan pertama dan kesiapsiagaan bencana di tingkat rumah tangga.",
    isi: [
      "Bidang Sosial PP Persistri menggelar sosialisasi dan pelatihan pertolongan pertama pada kecelakaan (P3K) bertema “Keluarga Tangguh Bencana”.",
      "Peserta mempraktikkan penanganan luka, patah tulang dan evakuasi sederhana yang dapat dilakukan di rumah.",
    ],
    kategori: "Event",
    tanggal: "2026-05-20",
    penulis: "Bidang Sosial",
    gambar: img("selasar-masjid"),
    dibaca: 910,
  },
  {
    slug: "merajut-kerajinan-di-cabang",
    judul: "Merajut di sela pengajian cabang",
    ringkasan: "Kelompok kriya anggota menjual karya lewat Lapak APP dan expo wilayah.",
    isi: [
      "Di sejumlah cabang, anggota membentuk kelompok hobi merajut dan menjahit yang bertemu selepas pengajian pekanan.",
      "Hasil karya dipasarkan melalui Lapak APP dan pameran tingkat wilayah.",
    ],
    kategori: "Hobi",
    tanggal: "2026-04-22",
    penulis: "Bidang Ekonomi",
    gambar: img("jalan-braga"),
    dibaca: 430,
  },
];

export const kegiatan: Kegiatan[] = [
  {
    slug: "tahsin-sabtu-subuh-12-des",
    judul: "Tahsin Sabtu subuh",
    deskripsi: "Belajar tajwid bersama: hukum mim sukun. Bawa mushaf masing-masing.",
    jenjang: "Cabang",
    penyelenggara: "PC. Citamiang",
    tempat: "Masjid As-Sunnah",
    kota: "Kota Sukabumi",
    tanggalMulai: "2026-12-12",
    waktu: "05.00–06.30 WIB",
    akses: "TERBUKA",
    peserta: 30,
    gambar: img("selasar-masjid"),
  },
  {
    slug: "kajian-ketahanan-keluarga-pw-banten",
    judul: "Kajian pencegahan perundungan",
    deskripsi: "Kajian terbuka untuk orang tua dan guru tentang tanda-tanda perundungan pada anak.",
    jenjang: "Wilayah",
    penyelenggara: "PW. Banten",
    tempat: "Aula Masjid Agung",
    kota: "Kota Serang",
    tanggalMulai: "2026-12-19",
    waktu: "08.30–11.30 WIB",
    akses: "TERBUKA",
    peserta: 150,
    gambar: img("pelatihan-perempuan"),
  },
  {
    slug: "halaqoh-pimpinan-20-des",
    judul: "Halaqoh pimpinan",
    deskripsi: "Membahas petunjuk pelaksanaan program kerja 2027 bersama pengurus cabang.",
    jenjang: "Cabang",
    penyelenggara: "PC. Citamiang",
    tempat: "Masjid As-Sunnah",
    kota: "Kota Sukabumi",
    tanggalMulai: "2026-12-20",
    waktu: "09.00–11.00 WIB",
    akses: "ANGGOTA",
    peserta: 15,
    gambar: img("majelis-taklim"),
  },
  {
    slug: "pelatihan-guru-paud-pd-garut",
    judul: "Pelatihan guru PAUD Persis",
    deskripsi: "Metode mengajar Al-Qur'an untuk anak usia dini dan administrasi lembaga.",
    jenjang: "Daerah",
    penyelenggara: "PD. Kab. Garut",
    tempat: "Gedung Dakwah Persis Garut",
    kota: "Kab. Garut",
    tanggalMulai: "2026-12-27",
    tanggalSelesai: "2026-12-28",
    waktu: "08.00–15.00 WIB",
    akses: "ANGGOTA",
    peserta: 60,
    gambar: img("anak-tk"),
  },
  {
    slug: "rapat-kerja-pp-2027",
    judul: "Rapat kerja PP Persistri 2027",
    deskripsi: "Penjabaran hasil Muskernas V ke dalam program bidang tahun 2027.",
    jenjang: "Pusat",
    penyelenggara: "PP. Persistri",
    tempat: "Sekretariat PP, Jl. Kalipah Apo",
    kota: "Kota Bandung",
    tanggalMulai: "2027-01-09",
    tanggalSelesai: "2027-01-10",
    waktu: "08.00–16.00 WIB",
    akses: "ANGGOTA",
    peserta: 34,
    gambar: img("homann-bandoeng"),
  },
  {
    slug: "sosialisasi-umrah-bersama-2027",
    judul: "Sosialisasi Umrah Bersama 2027",
    deskripsi: "Penjelasan jadwal, biaya dan syarat pendaftaran program umrah bersama.",
    jenjang: "Pusat",
    penyelenggara: "PP. Persistri",
    tempat: "Masjid Raya Bandung",
    kota: "Kota Bandung",
    tanggalMulai: "2027-01-17",
    waktu: "09.00–12.00 WIB",
    akses: "TERBUKA",
    peserta: 400,
    gambar: img("masjidil-haram"),
  },
  {
    slug: "muskernas-v-persistri",
    judul: "Muskernas V Persistri",
    deskripsi:
      "Musyawarah kerja nasional dengan talk show literasi keuangan keluarga dan UMKM serta peluncuran buku Sirah Jihad Persistri.",
    jenjang: "Pusat",
    penyelenggara: "PP. Persistri",
    tempat: "Hotel & Convention",
    kota: "Kota Bandung",
    tanggalMulai: "2026-11-13",
    tanggalSelesai: "2026-11-15",
    waktu: "Sepanjang hari",
    akses: "ANGGOTA",
    peserta: 250,
    gambar: img("gedung-sate"),
  },
  {
    slug: "musda-pd-kab-subang",
    judul: "Pelantikan pimpinan daerah",
    deskripsi: "Pelantikan pengurus PD masa jihad 2026–2030.",
    jenjang: "Daerah",
    penyelenggara: "PD. Kab. Subang",
    tempat: "Kantor PD Persis Subang",
    kota: "Kab. Subang",
    tanggalMulai: "2026-10-31",
    waktu: "08.00–12.00 WIB",
    akses: "ANGGOTA",
    peserta: 25,
    gambar: img("jalan-braga"),
  },
];

/**
 * 24 pimpinan wilayah, 76 pimpinan daerah, 421 pimpinan cabang.
 * Sebaran per daerah adalah contoh.
 */
export const wilayah: PimpinanWilayah[] = [
  w("JB", "Jawa Barat", "Jl. Kalipah Apo, Kota Bandung", [
    ["Kota Bandung", 36], ["Kab. Bandung", 33], ["Kab. Bandung Barat", 17], ["Kota Cimahi", 6],
    ["Kab. Garut", 24], ["Kab. Tasikmalaya", 16], ["Kota Tasikmalaya", 9], ["Kab. Ciamis", 11],
    ["Kota Banjar", 3], ["Kab. Pangandaran", 5], ["Kab. Sumedang", 10], ["Kab. Majalengka", 7],
    ["Kab. Cirebon", 8], ["Kota Cirebon", 3], ["Kab. Indramayu", 5], ["Kab. Kuningan", 4],
    ["Kab. Subang", 9], ["Kab. Purwakarta", 7], ["Kab. Karawang", 6], ["Kab. Bekasi", 8],
    ["Kota Bekasi", 7], ["Kab. Bogor", 9], ["Kota Bogor", 4], ["Kota Depok", 5],
    ["Kab. Sukabumi", 7], ["Kota Sukabumi", 4], ["Kab. Cianjur", 6],
  ]),
  w("BT", "Banten", "Kota Serang", [
    ["Kota Serang", 7], ["Kab. Serang", 8], ["Kab. Pandeglang", 6], ["Kab. Lebak", 5], ["Kota Tangerang", 7], ["Kota Cilegon", 5],
  ]),
  w("JK", "DKI Jakarta", "Jakarta Timur", [
    ["Jakarta Timur", 6], ["Jakarta Selatan", 5], ["Jakarta Barat", 4], ["Jakarta Utara", 4], ["Jakarta Pusat", 3],
  ]),
  w("JT", "Jawa Tengah", "Kota Semarang", [
    ["Kota Semarang", 4], ["Kab. Cilacap", 3], ["Kab. Banyumas", 3], ["Kab. Brebes", 2], ["Kota Surakarta", 2],
  ]),
  w("JI", "Jawa Timur", "Kota Surabaya", [
    ["Kota Surabaya", 5], ["Kab. Sumenep", 4], ["Kab. Pasuruan", 4], ["Kab. Sidoarjo", 3], ["Kota Malang", 2],
  ]),
  w("YO", "DI Yogyakarta", "Kota Yogyakarta", [["Kota Yogyakarta", 4]]),
  w("LA", "Lampung", "Bandar Lampung", [
    ["Kota Bandar Lampung", 3], ["Kab. Lampung Selatan", 2], ["Kab. Pringsewu", 2], ["Kab. Tanggamus", 2],
  ]),
  w("SS", "Sumatera Selatan", "Kota Palembang", [["Kota Palembang", 3], ["Kab. Ogan Komering Ulu", 2]]),
  w("BE", "Bengkulu", "Kota Bengkulu", [["Kota Bengkulu", 2], ["Kab. Mukomuko", 2]]),
  w("JA", "Jambi", "Kota Jambi", [["Kota Jambi", 2]]),
  w("RI", "Riau", "Kota Pekanbaru", [["Kota Pekanbaru", 3], ["Kab. Kampar", 2]]),
  w("KR", "Kepulauan Riau", "Kota Batam", [["Kota Batam", 2]]),
  w("SU", "Sumatera Utara", "Kota Medan", [["Kota Medan", 3]]),
  w("SB", "Sumatera Barat", "Kota Padang", [["Kota Padang", 2]]),
  w("AC", "Aceh", "Banda Aceh", [["Kota Banda Aceh", 2]]),
  w("KB", "Kalimantan Barat", "Kota Pontianak", [["Kota Pontianak", 2]]),
  w("KI", "Kalimantan Timur", "Kota Samarinda", [["Kota Samarinda", 2], ["Kota Balikpapan", 2]]),
  w("KS", "Kalimantan Selatan", "Kota Banjarmasin", [["Kota Banjarmasin", 2]]),
  w("SN", "Sulawesi Selatan", "Kota Makassar", [["Kota Makassar", 3], ["Kab. Gowa", 1]]),
  w("ST", "Sulawesi Tengah", "Kota Palu", [["Kota Palu", 2]]),
  w("GO", "Gorontalo", "Kota Gorontalo", [["Kota Gorontalo", 1]]),
  w("NB", "Nusa Tenggara Barat", "Kota Mataram", [["Kota Mataram", 2], ["Kab. Bima", 2]]),
  w("NT", "Nusa Tenggara Timur", "Atambua", [["Kab. Belu", 1]]),
  w("BA", "Bali", "Kota Denpasar", [["Kota Denpasar", 2]]),
];

function w(
  kode: string,
  provinsi: string,
  sekretariat: string,
  daerah: [string, number][],
): PimpinanWilayah {
  return {
    kode,
    provinsi,
    sekretariat,
    daerah: daerah.map(([nama, jumlahCabang]) => ({ nama, jumlahCabang })),
  };
}

/** Nama-nama fiktif. */
export const pengurusPusat: Pengurus[] = [
  { jabatan: "Ketua Umum", nama: "Dra. Hj. Siti Aminah Rahmawati, M.Ag." },
  { jabatan: "Wakil Ketua Umum", nama: "Dr. Hj. Nurul Hidayah, M.Pd." },
  { jabatan: "Sekretaris Umum", nama: "Hj. Rina Kartika, S.Sos." },
  { jabatan: "Bendahara Umum", nama: "Dra. Euis Mulyati" },
  { jabatan: "Ketua Bidang Jam'iyyah", nama: "Dr. Hj. Lilis Sulastri, M.Hum." },
  { jabatan: "Ketua Bidang Tarbiyah", nama: "Dra. Neneng Fauziah" },
  { jabatan: "Ketua Bidang Dakwah", nama: "Dra. Hj. Aisyah Nurjanah, M.Ag." },
  { jabatan: "Ketua Bidang PAUD", nama: "Ummu Salamah, S.Pd.I." },
  { jabatan: "Ketua Bidang Ketahanan Keluarga", nama: "Dr. Yuyun Yuningsih, M.Psi." },
  { jabatan: "Ketua Bidang Kominfo", nama: "Dewi Sartika Ramdhani, S.I.Kom." },
];

export const bidangGarapan: BidangGarapan[] = [
  { nama: "Jam'iyyah", uraian: "Pembinaan organisasi dari pusat sampai cabang, musyawarah dan kaderisasi pimpinan." },
  { nama: "Tarbiyah", uraian: "Pendidikan anggota: tahsin, kajian tafsir dan hadis, serta Tamhiedul Muballighat." },
  { nama: "Dakwah", uraian: "Pengajian pekanan, Tim Ma'ruf dan dakwah di daerah perbatasan." },
  { nama: "PAUD", uraian: "Pembinaan PAUD dan TK Persis: kurikulum Al-Qur'an, guru dan kelembagaan." },
  { nama: "Ketahanan Keluarga", uraian: "Kajian keluarga sakinah, pengasuhan anak dan pencegahan perundungan." },
  { nama: "ZIS dan Sosial", uraian: "Zakat, infak, sedekah, santunan lansia dhuafa dan tanggap bencana." },
  { nama: "Ekonomi", uraian: "UMKM anggota, literasi keuangan keluarga dan Lapak APP." },
  { nama: "Kominfo", uraian: "Kabar organisasi, media sosial dan dokumentasi kegiatan." },
];

export const kontak = {
  alamat: "Jl. Kalipah Apo No. 145/22, Karanganyar, Kec. Astanaanyar, Kota Bandung 40241",
  telepon: "022-4212436",
  teleponHref: "tel:+62224212436",
  whatsapp: "+62 821-1711-2113",
  whatsappHref: "https://wa.me/6282117112113",
  /** Dummy — alamat email resmi belum diketahui. */
  email: "sekretariat@persistri.or.id",
  jam: "Senin–Jumat, 08.00–15.00 WIB",
  sosial: [
    { nama: "Instagram", href: "https://instagram.com/pp.persistri" },
    { nama: "Facebook", href: "https://facebook.com/pp.persistri" },
    { nama: "YouTube", href: "https://youtube.com/@PimpinanPusatPersistri" },
  ],
};

export const statistikDasar = {
  anggota: 15751,
  pengurusPusat: 34,
  paud: 496,
};
