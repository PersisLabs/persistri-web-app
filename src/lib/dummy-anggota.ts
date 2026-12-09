/**
 * Data dummy SIM anggota: satu pimpinan daerah (PD Kota Bandung), enam cabang,
 * 60 anggota fiktif. Dibangkitkan dengan pembangkit acak berbenih tetap supaya
 * hasilnya sama di setiap build. Nama, NIA dan nomor telepon tidak nyata.
 */
import type { Anggota, CakupanSim, StatusAnggota } from "./types";

export const cakupan: CakupanSim = {
  jenjang: "Daerah",
  nama: "PD Kota Bandung",
  wilayah: "Jawa Barat",
  periode: "2026-12",
  iuranBulanan: 10000,
  cabang: ["PC Cibiru", "PC Sukajadi", "PC Astanaanyar", "PC Bojongloa", "PC Coblong", "PC Arcamanik"],
};

const kelurahan: Record<string, string[]> = {
  "PC Cibiru": ["Cisurupan", "Palasari", "Pasirbiru", "Cipadung"],
  "PC Sukajadi": ["Sukawarna", "Sukagalih", "Cipedes", "Pasteur"],
  "PC Astanaanyar": ["Karanganyar", "Nyengseret", "Pelindunghewan", "Cibadak"],
  "PC Bojongloa": ["Babakan Ciparay", "Situsaeur", "Kebon Lega", "Mekarwangi"],
  "PC Coblong": ["Dago", "Sekeloa", "Lebak Siliwangi", "Cipaganti"],
  "PC Arcamanik": ["Sukamiskin", "Cisaranten Kulon", "Cisaranten Bina Harapan", "Cisaranten Endah"],
};

const depan = [
  "Siti", "Euis", "Imas", "Nining", "Yanti", "Iis", "Dedeh", "Tati", "Lilis", "Rina",
  "Nurul", "Fitri", "Neneng", "Popon", "Enok", "Cucu", "Elis", "Ida", "Yuyun", "Wiwin",
];
const belakang = [
  "Rohmah", "Nurhayati", "Maryam", "Halimah", "Kurniasih", "Komalasari", "Sumiati", "Rahayu",
  "Aisyah", "Zakiyah", "Mulyani", "Salamah", "Fatimah", "Hasanah", "Jubaedah", "Khodijah",
];

/** mulberry32: pembangkit acak kecil berbenih tetap. */
function acak(benih: number) {
  let a = benih;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pad = (n: number, w = 2) => String(n).padStart(w, "0");
const BULAN_TAHUN_INI = Array.from({ length: 12 }, (_, i) => `2026-${pad(i + 1)}`);

function bangkit(): Anggota[] {
  const r = acak(1936);
  const pilih = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)];
  const dipakai = new Set<string>();
  const hasil: Anggota[] = [];

  cakupan.cabang.forEach((cabang, ci) => {
    for (let n = 1; n <= 10; n++) {
      let nama = "";
      do nama = `${pilih(depan)} ${pilih(belakang)}`;
      while (dipakai.has(nama));
      dipakai.add(nama);

      // Empat cabang punya satu calon anggota, empat cabang punya satu anggota tidak aktif.
      const status: StatusAnggota =
        n === 10 && [0, 2, 3, 4].includes(ci) ? "Calon" : n === 9 && [0, 1, 3, 4].includes(ci) ? "Tidak aktif" : "Aktif";

      const tahunMasuk = status === "Calon" ? 2026 : 1998 + Math.floor(r() * 28);
      const bulanMasuk = status === "Calon" ? 8 + Math.floor(r() * 4) : 1 + Math.floor(r() * 12);
      const bergabung = `${tahunMasuk}-${pad(bulanMasuk)}-${pad(1 + Math.floor(r() * 27))}`;

      // Iuran: anggota aktif hampir selalu lunas; Desember baru sebagian.
      // Anggota tidak aktif berhenti membayar pada suatu bulan. Calon belum wajib iuran.
      const berhenti = 3 + Math.floor(r() * 6);
      const iuranLunas = BULAN_TAHUN_INI.filter((b, i) => {
        if (status === "Calon") return false;
        if (tahunMasuk === 2026 && i + 1 < bulanMasuk) return false;
        if (status === "Tidak aktif") return i < berhenti;
        if (b === cakupan.periode) return r() < 0.72;
        return r() < 0.94;
      });

      const pertemuan = 8;
      const hadir = status === "Tidak aktif" ? Math.floor(r() * 2) : status === "Calon" ? 3 + Math.floor(r() * 4) : 4 + Math.floor(r() * 5);

      hasil.push({
        nia: `3273-${pad(ci + 1)}-${pad(n, 4)}`,
        nama,
        jabatan: n === 1 ? "Ketua PC" : n === 2 ? "Bendahara PC" : n === 3 ? "Sekretaris PC" : undefined,
        status,
        cabang,
        daerah: cakupan.nama,
        wilayah: cakupan.wilayah,
        kelurahan: pilih(kelurahan[cabang]),
        tanggalLahir: `${1952 + Math.floor(r() * 44)}-${pad(1 + Math.floor(r() * 12))}-${pad(1 + Math.floor(r() * 28))}`,
        telepon: `0800-${pad(1000 + ci * 10 + n, 4)}-${pad(Math.floor(r() * 10000), 4)}`,
        bergabung,
        iuranLunas,
        hadir,
        pertemuan,
      });
    }
  });
  return hasil;
}

export const anggota: Anggota[] = bangkit();
