"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { Jenjang, Kegiatan } from "@/lib/types";

const FILTER: ("Semua" | Jenjang)[] = ["Semua", "Pusat", "Wilayah", "Daerah", "Cabang"];
const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

const noop = () => () => {};
const hariIni = () => new Date().toISOString().slice(0, 10);

/** Daftar agenda ringkas: blok tanggal, judul, tempat, waktu, dan keterangan akses. */
export function AgendaList({
  items,
  rentang,
  mode = "semua",
  batas,
  judul = "Agenda kegiatan",
  headingLevel = "h2",
  tautanSemua = false,
}: {
  items: Kegiatan[];
  /** Rentang tanggal yang sudah diformat di server, sejajar dengan items. */
  rentang: string[];
  mode?: "akan-datang" | "semua";
  batas?: number;
  judul?: string;
  headingLevel?: "h1" | "h2";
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
    return batas ? r.slice(0, batas) : r;
  }, [items, rentang, filter, mode, today, batas]);

  const H = headingLevel;

  return (
    <section aria-labelledby="h-agenda" className="wrap pt-[var(--section)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <H id="h-agenda" className="head">
          {judul}
        </H>
        {tautanSemua && (
          <Link href="/kegiatan" className="link font-semibold">
            Semua kegiatan
          </Link>
        )}
      </div>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Saring menurut jenjang penyelenggara">
        {FILTER.map((f) => (
          <li key={f}>
            <button type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className="chip">
              {f}
            </button>
          </li>
        ))}
      </ul>

      <ol className="mt-6 grid gap-3 lg:grid-cols-2">
        {rows.length === 0 && (
          <li className="rounded-[var(--radius)] bg-surface p-6">Belum ada kegiatan untuk jenjang {filter.toLowerCase()}.</li>
        )}
        {rows.map(({ k, rentang: tgl }, i) => {
          const d = new Date(`${k.tanggalMulai}T00:00:00Z`);
          const terbuka = k.akses === "TERBUKA";
          return (
            <li key={k.slug} className="rv" style={{ "--i": Math.min(i, 5) } as React.CSSProperties}>
              <article className="flex h-full gap-4 rounded-[var(--radius)] bg-surface p-4">
                <div className="on-dark flex w-16 shrink-0 flex-col items-center justify-center rounded-[10px] bg-field-green py-2 text-white">
                  <span className="num text-[1.75rem] font-bold leading-none">{d.getUTCDate()}</span>
                  <span className="small font-semibold">{bulan[d.getUTCMonth()]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold leading-snug">{k.judul}</h3>
                  <p className="mt-1 small text-muted">
                    {tgl} · {k.waktu}
                  </p>
                  <p className="small text-muted">
                    {k.penyelenggara} · {k.tempat}, {k.kota}
                  </p>
                  <p className="mt-2 flex flex-wrap gap-2">
                    <span className={`badge ${terbuka ? "bg-accent" : "bg-field-grey"}`}>
                      {terbuka ? "Terbuka untuk umum" : "Khusus anggota"}
                    </span>
                    <span className="badge bg-white">±{k.peserta} peserta</span>
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
