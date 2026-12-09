/**
 * Foto suasana dari koleksi berlisensi terbuka (Wikimedia Commons / Openverse).
 * Kredit lengkap ada di public/img/credits.json dan ditampilkan di /kredit.
 * Ganti dengan dokumentasi resmi Persistri sebelum rilis.
 */
export interface Foto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const f = (src: string, width: number, height: number, alt: string): Foto => ({
  src: `/img/${src}`,
  width,
  height,
  alt,
});

export const foto = {
  masjidRaya: f("masjid-raya-bandung.jpg", 1920, 1440, "Menara kembar Masjid Raya Bandung di atas rumput Alun-alun Bandung"),
  selasar: f("selasar-masjid.jpg", 1920, 885, "Selasar Masjid Al Ukhuwwah, Bandung"),
  gedungSate: f("gedung-sate.jpg", 1920, 1135, "Gedung Sate, Bandung"),
  homann: f("homann-bandoeng.jpg", 1920, 1240, "Foto lama Hotel Homann di Bandoeng, koleksi KITLV"),
  masjidilHaram: f("masjidil-haram.jpg", 1280, 960, "Jamaah umrah di pelataran Masjidil Haram pada malam hari"),
  majelisTaklim: f("majelis-taklim.jpg", 1920, 1440, "Jamaah majelis taklim berkerudung hijau duduk di serambi masjid"),
  pelatihan: f("pelatihan-perempuan.jpg", 1920, 1280, "Seorang muslimah berkerudung hitam menyimak pelatihan"),
  anakTk: f("anak-tk.jpg", 1920, 1039, "Anak-anak taman kanak-kanak berseragam hijau putih"),
  braga: f("jalan-braga.jpg", 1920, 1440, "Deretan bangunan lama di Jalan Braga, Bandung"),
  dalail: f("dalail-khayrat.jpg", 1920, 1298, "Naskah Dala'il al-Khayrat abad ke-19 dengan ilustrasi Makkah dan Madinah"),
} satisfies Record<string, Foto>;

export type FotoKey = keyof typeof foto;
