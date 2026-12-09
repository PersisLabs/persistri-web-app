/** Perhitungan SIM yang dipakai bersama oleh server dan klien. Semua angka diturunkan dari baris anggota. */
import type { Anggota, Bulan } from "./types";

/** Tanggal acuan data dummy (nanti: waktu server). */
export const ACUAN = "2026-12-10";

export const BULAN_2026: Bulan[] = Array.from({ length: 12 }, (_, i) => `2026-${String(i + 1).padStart(2, "0")}`);

/** Bulan pertama anggota wajib iuran pada tahun berjalan. */
export function bulanWajibPertama(a: Anggota): Bulan {
  const masuk = a.bergabung.slice(0, 7);
  return masuk > BULAN_2026[0] ? masuk : BULAN_2026[0];
}

/** Bulan-bulan wajib iuran sampai periode, hanya untuk anggota aktif. */
export function bulanWajib(a: Anggota, periode: Bulan): Bulan[] {
  if (a.status !== "Aktif") return [];
  const awal = bulanWajibPertama(a);
  return BULAN_2026.filter((b) => b >= awal && b <= periode);
}

/** Bulan yang belum dibayar sampai periode. */
export function tunggakan(a: Anggota, periode: Bulan): Bulan[] {
  return bulanWajib(a, periode).filter((b) => !a.iuranLunas.includes(b));
}

export function lunasBulan(a: Anggota, b: Bulan) {
  return a.iuranLunas.includes(b);
}

/** Persentase lunas per bulan di antara anggota aktif yang sudah wajib bulan itu. */
export function rekapBulanan(list: Anggota[], periode: Bulan) {
  return BULAN_2026.filter((b) => b <= periode).map((b) => {
    const wajib = list.filter((a) => a.status === "Aktif" && bulanWajibPertama(a) <= b);
    const lunas = wajib.filter((a) => lunasBulan(a, b)).length;
    return { bulan: b, wajib: wajib.length, lunas };
  });
}
