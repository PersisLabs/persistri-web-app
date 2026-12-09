"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { Jenjang, Kegiatan } from "@/lib/types";

const FILTER: ("Semua" | Jenjang)[] = ["Semua", "Pusat", "Wilayah", "Daerah", "Cabang"];

const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

const noop = () => () => {};
const hariIni = () => new Date().toISOString().slice(0, 10);

/**
 * Satu jalur per kegiatan: blok tanggal, foto, keterangan, potongan foto kedua,
 * dan akses. Jalur terpotong di tepi kanan layar.
 */
export function AgendaStrips({
  items,
  rentang,
  mode = "semua",
  headingLevel = "h2",
  judul = "Agenda",
  tautanSemua = false,
}: {
  items: Kegiatan[];
  /** Rentang tanggal yang sudah diformat di server, sejajar dengan items. */
  rentang: string[];
  mode?: "akan-datang" | "semua";
  headingLevel?: "h1" | "h2";
  judul?: string;
  tautanSemua?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof FILTER)[number]>("Semua");
  // Tanggal hari ini hanya di browser; saat render server semua kegiatan tampil.
  const today = useSyncExternalStore(noop, hariIni, () => null);

  const rows = useMemo(() => {
    let r = items.map((k, i) => ({ k, rentang: rentang[i] }));
    if (filter !== "Semua") r = r.filter((x) => x.k.jenjang === filter);
    if (mode === "akan-datang" && today) {
      const upcoming = r.filter((x) => (x.k.tanggalSelesai ?? x.k.tanggalMulai) >= today);
      if (upcoming.length) r = upcoming;
    }
    return r;
  }, [items, rentang, filter, mode, today]);

  const H = headingLevel;

  return (
    <section aria-labelledby="h-agenda" className="frame flex gap-8 py-[var(--section)] max-md:flex-col">
      <div className="md:w-[13%] md:shrink-0">
        <div className="md:sticky md:top-8 max-md:flex max-md:items-baseline max-md:justify-between max-md:gap-4">
          <H id="h-agenda" className="text-lead font-medium leading-tight tracking-[-0.015em]">
            {judul}
          </H>
          <ul className="mt-4 flex flex-col gap-1 small max-md:mt-0 max-md:flex-row max-md:flex-wrap max-md:justify-end max-md:gap-x-3" aria-label="Saring jenjang">
            {FILTER.map((f) => (
              <li key={f}>
                <button
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`transition-colors hover:text-ink ${
                    filter === f ? "font-semibold text-ink underline decoration-2 underline-offset-4" : "text-muted"
                  }`}
                >
                  {f}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="min-w-0 flex-1 space-y-14">
        {rows.length === 0 && (
          <li className="bg-surface p-8">Belum ada kegiatan untuk jenjang {filter.toLowerCase()}.</li>
        )}
        {rows.map(({ k, rentang: tgl }, i) => {
          const d = new Date(`${k.tanggalMulai}T00:00:00Z`);
          const terbuka = k.akses === "TERBUKA";
          return (
            <li key={k.slug} className="rv" style={{ "--i": Math.min(i, 4) } as React.CSSProperties}>
              <article className="grid h-[190px] grid-cols-[150px_285px_440px_230px_260px] gap-2 overflow-hidden max-[1399px]:grid-cols-[150px_220px_minmax(0,1fr)_200px] max-[1199px]:h-auto max-[1199px]:grid-cols-[110px_minmax(0,1fr)] max-[1199px]:grid-rows-[auto_140px]">
                <div className="on-dark flex flex-col justify-between bg-field-green p-4 text-white">
                  <span className="num text-head font-medium leading-none tracking-[-0.04em]">
                    {d.getUTCDate()}
                    <span className="block text-lead tracking-[-0.01em]">{bulan[d.getUTCMonth()]}</span>
                  </span>
                </div>
                <div className="relative overflow-hidden max-[1199px]:order-3">
                  <Image src={k.gambar} alt="" fill sizes="(min-width: 1024px) 285px, 50vw" className="photo object-cover" />
                </div>
                <div className="flex min-w-0 flex-col bg-surface p-5 max-[1199px]:order-2">
                  <h3 className="text-lead font-medium leading-[1.12] tracking-[-0.01em]">{k.judul}</h3>
                  <p className="mt-2 line-clamp-2 leading-snug">{k.deskripsi}</p>
                  <p className="mt-auto pt-2 small">
                    <span className="font-semibold">{k.penyelenggara}</span> · {k.tempat}, {k.kota}
                  </p>
                </div>
                <div className={`flex flex-col justify-between p-5 max-[1199px]:order-4 ${terbuka ? "bg-accent" : "bg-field-grey"}`}>
                  <span className="font-semibold leading-tight">{terbuka ? "Terbuka untuk umum" : "Khusus anggota"}</span>
                  <span className="small">
                    {tgl}
                    <br />
                    {k.waktu} · ±{k.peserta} peserta
                  </span>
                </div>
                <div className="relative overflow-hidden max-[1399px]:hidden">
                  <Image src={k.gambar} alt="" fill sizes="260px" className="photo object-cover scale-150" style={{ objectPosition: "80% 30%" }} />
                </div>
              </article>
            </li>
          );
        })}
        {tautanSemua && (
          <li>
            {items.length} kegiatan tercatat dari empat jenjang.{" "}
            <Link href="/kegiatan" className="link font-semibold">
              Semua kegiatan
            </Link>
          </li>
        )}
      </ol>
    </section>
  );
}
