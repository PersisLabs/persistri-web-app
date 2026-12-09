/**
 * Lapisan akses data.
 *
 * Selama `API_BASE_URL` belum di-set, semua fungsi mengembalikan data dummy
 * dari ./dummy.ts. Setelah backend Spring Boot siap, set misalnya
 * `API_BASE_URL=http://localhost:8080` di .env.local dan endpoint di bawah
 * akan dipanggil apa adanya (lihat README bagian "Kontrak API").
 */
import { cacheLife, cacheTag } from "next/cache";
import * as dummy from "./dummy";
import * as dummyAnggota from "./dummy-anggota";
import type {
  Anggota,
  Berita,
  CakupanSim,
  BidangGarapan,
  Kegiatan,
  Pengurus,
  PimpinanWilayah,
  Statistik,
} from "./types";

const BASE = process.env.API_BASE_URL;

async function get<T>(path: string, fallback: () => T): Promise<T> {
  if (!BASE) return fallback();
  const res = await fetch(`${BASE}/api/v1${path}`, {
    headers: { Accept: "application/json" },
  });
  if (res.status === 404) return null as T;
  if (!res.ok) throw new Error(`API ${path} gagal: ${res.status}`);
  return (await res.json()) as T;
}

const byTanggalDesc = (a: Berita, b: Berita) => b.tanggal.localeCompare(a.tanggal);

export async function getBerita(): Promise<Berita[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("berita");
  return get("/berita", () => [...dummy.berita].sort(byTanggalDesc));
}

export async function getBeritaBySlug(slug: string): Promise<Berita | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("berita", `berita:${slug}`);
  return get(`/berita/${encodeURIComponent(slug)}`, () =>
    dummy.berita.find((b) => b.slug === slug) ?? null,
  );
}

export async function getKegiatan(): Promise<Kegiatan[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("kegiatan");
  return get("/kegiatan", () =>
    [...dummy.kegiatan].sort((a, b) => a.tanggalMulai.localeCompare(b.tanggalMulai)),
  );
}

export async function getWilayah(): Promise<PimpinanWilayah[]> {
  "use cache";
  cacheLife("days");
  cacheTag("wilayah");
  return get("/wilayah", () => dummy.wilayah);
}

export async function getPengurusPusat(): Promise<Pengurus[]> {
  "use cache";
  cacheLife("days");
  cacheTag("pengurus");
  return get("/pengurus-pusat", () => dummy.pengurusPusat);
}

export async function getBidangGarapan(): Promise<BidangGarapan[]> {
  "use cache";
  cacheLife("days");
  return get("/bidang-garapan", () => dummy.bidangGarapan);
}

export async function getStatistik(): Promise<Statistik> {
  "use cache";
  cacheLife("hours");
  cacheTag("statistik");
  return get("/statistik", () => {
    const daerah = dummy.wilayah.flatMap((w) => w.daerah);
    return {
      ...dummy.statistikDasar,
      wilayah: dummy.wilayah.length,
      daerah: daerah.length,
      cabang: daerah.reduce((n, d) => n + d.jumlahCabang, 0),
    };
  });
}

export const kontak = dummy.kontak;

/* ───────────── SIM anggota ─────────────
   Nanti dilindungi login: backend mengembalikan hanya anggota dalam cakupan
   pengurus yang masuk (pusat, wilayah, daerah, atau cabang). */

export async function getCakupanSim(): Promise<CakupanSim> {
  "use cache";
  cacheLife("hours");
  cacheTag("anggota");
  return get("/sim/cakupan", () => dummyAnggota.cakupan);
}

export async function getAnggota(): Promise<Anggota[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("anggota");
  return get("/anggota", () => dummyAnggota.anggota);
}

export async function getAnggotaByNia(nia: string): Promise<Anggota | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("anggota", `anggota-${nia}`);
  return get(`/anggota/${encodeURIComponent(nia)}`, () => dummyAnggota.anggota.find((a) => a.nia === nia) ?? null);
}
