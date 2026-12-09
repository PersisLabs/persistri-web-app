"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { IconCheck } from "@/components/icons";
import { rupiah } from "@/lib/format";
import type { Bulan } from "@/lib/types";

export interface BarisIuran {
  nia: string;
  nama: string;
  cabang: string;
  /** Bulan tertunggak sampai periode, termasuk periode. */
  tunggakan: Bulan[];
  /** Label pendek bulan tunggakan, mis. "Okt, Des". */
  labelBulan: string;
}

/** Catat iuran bulan berjalan: satu tombol per anggota, bisa dibatalkan. */
export function IuranBoard({
  baris,
  cabang,
  iuranBulanan,
  namaPeriode,
  sudahAwal,
  totalAktif,
}: {
  baris: BarisIuran[];
  cabang: string[];
  iuranBulanan: number;
  namaPeriode: string;
  sudahAwal: number;
  totalAktif: number;
}) {
  const [pc, setPc] = useState("Semua");
  const [dicatat, setDicatat] = useState<Set<string>>(new Set());
  const id = useId();

  const toggle = (nia: string) =>
    setDicatat((s) => {
      const n = new Set(s);
      if (n.has(nia)) n.delete(nia);
      else n.add(nia);
      return n;
    });

  const daftar = pc === "Semua" ? baris : baris.filter((b) => b.cabang === pc);
  const sudah = sudahAwal + dicatat.size;
  const terimaBaru = baris.filter((b) => dicatat.has(b.nia)).reduce((n, b) => n + b.tunggakan.length * iuranBulanan, 0);

  return (
    <>
      <section aria-label="Kemajuan iuran" className="panel mt-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p>
            <span className="num text-[1.625rem] font-semibold">{sudah}</span>
            <span className="text-muted"> dari {totalAktif} anggota aktif sudah bayar {namaPeriode}</span>
          </p>
          {dicatat.size > 0 && (
            <p className="font-semibold text-field-green" aria-live="polite">
              +{rupiah(terimaBaru)} dicatat sesi ini
            </p>
          )}
        </div>
        <span className="mt-3 block h-3 rounded-full bg-[var(--tint-100)]" aria-hidden>
          <span className="block h-3 rounded-full bg-field-green transition-[width] duration-500" style={{ width: `${(sudah / totalAktif) * 100}%` }} />
        </span>
      </section>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="sim-h2">Belum bayar ({baris.length - dicatat.size})</h2>
        <div className="w-full sm:w-64">
          <label htmlFor={`${id}-pc`} className="sr-only">
            Cabang
          </label>
          <select id={`${id}-pc`} value={pc} onChange={(e) => setPc(e.target.value)} className="field">
            <option value="Semua">Semua cabang</option>
            {cabang.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {daftar.length === 0 ? (
        <div className="panel mt-3 p-6">
          <p className="font-semibold">Semua anggota aktif di {pc} sudah membayar {namaPeriode}.</p>
        </div>
      ) : (
        <ul className="panel rule-rows mt-3 overflow-hidden">
          {daftar.map((b) => {
            const on = dicatat.has(b.nia);
            const jumlah = b.tunggakan.length * iuranBulanan;
            return (
              <li key={b.nia} className={`flex flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap ${on ? "bg-[var(--tint-50)]" : ""}`}>
                <div className="min-w-0 flex-1">
                  <Link href={`/sim/anggota/${b.nia}`} className="font-semibold hover:underline">
                    {b.nama}
                  </Link>
                  <p className="text-[0.875rem] text-muted">
                    {b.cabang} · {b.tunggakan.length > 1 ? `${b.tunggakan.length} bulan (${b.labelBulan})` : b.labelBulan}
                  </p>
                </div>
                <p className={`num w-24 text-right font-semibold ${on ? "text-field-green" : ""}`}>{rupiah(jumlah)}</p>
                <button
                  type="button"
                  onClick={() => toggle(b.nia)}
                  aria-pressed={on}
                  className={`btn min-h-11 py-2 max-sm:flex-1 ${on ? "btn-ghost bg-white" : "btn-dark"}`}
                >
                  {on ? (
                    <>
                      <IconCheck className="size-5 text-field-green" /> Lunas · batalkan
                    </>
                  ) : (
                    "Tandai lunas"
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
