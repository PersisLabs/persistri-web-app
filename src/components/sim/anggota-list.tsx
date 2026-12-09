"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { IconArrow, IconSearch } from "@/components/icons";
import { lunasBulan, tunggakan } from "@/lib/sim";
import type { Anggota, Bulan, StatusAnggota } from "@/lib/types";

type Saring = "Semua" | StatusAnggota | "Belum bayar";
const LANGKAH = 20;

export function StatusPill({ s }: { s: StatusAnggota }) {
  const cls = s === "Aktif" ? "pill-ok" : s === "Calon" ? "bg-warn-bg text-[#5c4300]" : "pill-mute";
  return <span className={`badge ${cls}`}>{s}</span>;
}

export function IuranPill({ a, periode }: { a: Anggota; periode: Bulan }) {
  if (a.status !== "Aktif") return <span className="text-muted">–</span>;
  if (lunasBulan(a, periode)) return <span className="badge pill-ok">Lunas</span>;
  const n = tunggakan(a, periode).length;
  return <span className="badge pill-warn">Belum{n > 1 ? ` · ${n} bln` : ""}</span>;
}

/** Daftar anggota: kartu hitungan sebagai saringan, cari nama/NIA, pilih cabang. */
export function AnggotaList({ items, cabang, periode, namaPeriode }: { items: Anggota[]; cabang: string[]; periode: Bulan; namaPeriode: string }) {
  const sp = useSearchParams();
  const awalCabang = sp.get("cabang");
  const [q, setQ] = useState("");
  const [pc, setPc] = useState(awalCabang && cabang.includes(awalCabang) ? awalCabang : "Semua");
  const [saring, setSaring] = useState<Saring>("Semua");
  const [batas, setBatas] = useState(LANGKAH);
  const id = useId();

  const dalamCabang = useMemo(() => (pc === "Semua" ? items : items.filter((a) => a.cabang === pc)), [items, pc]);
  const cocok = (a: Anggota, s: Saring) =>
    s === "Semua" ? true : s === "Belum bayar" ? a.status === "Aktif" && !lunasBulan(a, periode) : a.status === s;

  const hitung: { s: Saring; n: number }[] = (["Semua", "Aktif", "Belum bayar", "Calon", "Tidak aktif"] as Saring[]).map((s) => ({
    s,
    n: dalamCabang.filter((a) => cocok(a, s)).length,
  }));

  const kata = q.trim().toLowerCase();
  const hasil = dalamCabang
    .filter((a) => cocok(a, saring))
    .filter((a) => !kata || a.nama.toLowerCase().includes(kata) || a.nia.includes(kata));
  const tampil = hasil.slice(0, batas);

  const ganti = (fn: () => void) => {
    fn();
    setBatas(LANGKAH);
  };

  return (
    <>
      <ul className="mt-5 flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-5" aria-label="Saring menurut status">
        {hitung.map(({ s, n }) => {
          const on = saring === s;
          return (
            <li key={s} className="shrink-0">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => ganti(() => setSaring(s))}
                className={`flex w-full min-w-[8.5rem] flex-col items-start rounded-[var(--radius)] border px-3 py-2.5 text-left transition-colors ${
                  on ? "border-field-green bg-[var(--tint-50)] [border-width:1.5px]" : "border-[var(--sim-border)] bg-white hover:bg-[var(--tint-50)]"
                }`}
              >
                <span className="text-[0.8125rem] text-muted">{s === "Belum bayar" ? `Belum bayar ${namaPeriode}` : s === "Semua" ? "Semua anggota" : s}</span>
                <span className="num text-[1.125rem] font-semibold">{n}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_16rem]">
        <div>
          <label htmlFor={`${id}-q`} className="sr-only">
            Cari nama atau NIA
          </label>
          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id={`${id}-q`}
              type="search"
              value={q}
              onChange={(e) => ganti(() => setQ(e.target.value))}
              placeholder="Cari nama atau NIA"
              className="field pl-10"
            />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-pc`} className="sr-only">
            Cabang
          </label>
          <select id={`${id}-pc`} value={pc} onChange={(e) => ganti(() => setPc(e.target.value))} className="field">
            <option value="Semua">Semua cabang</option>
            {cabang.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-[0.875rem] text-muted" aria-live="polite">
        Menampilkan {tampil.length} dari {hasil.length} anggota
      </p>

      {hasil.length === 0 ? (
        <div className="panel mt-2 p-6">
          <p className="font-semibold">Tidak ada anggota yang cocok.</p>
          <p className="mt-1 text-muted">Coba kata lain, atau pilih “Semua cabang”.</p>
        </div>
      ) : (
        <div className="panel mt-2 overflow-hidden">
          {/* Desktop: tabel */}
          <table className="w-full border-collapse max-md:hidden">
            <thead>
              <tr className="text-left text-[0.8125rem] text-muted">
                <th scope="col" className="px-4 py-2.5 font-medium">Nama</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Cabang</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Status</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Iuran {namaPeriode}</th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">Hadir pengajian</th>
              </tr>
            </thead>
            <tbody>
              {tampil.map((a) => (
                <tr key={a.nia} className="group border-t border-[var(--sim-rule)] hover:bg-[var(--tint-50)]">
                  <th scope="row" className="px-4 py-2.5 text-left font-normal">
                    <Link href={`/sim/anggota/${a.nia}`} className="font-semibold group-hover:underline">
                      {a.nama}
                    </Link>
                    <span className="num block text-[0.8125rem] text-muted">
                      {a.nia}
                      {a.jabatan ? ` · ${a.jabatan}` : ""}
                    </span>
                  </th>
                  <td className="px-3 py-2.5">{a.cabang}</td>
                  <td className="px-3 py-2.5">
                    <StatusPill s={a.status} />
                  </td>
                  <td className="px-3 py-2.5">
                    <IuranPill a={a} periode={periode} />
                  </td>
                  <td className="num px-4 py-2.5 text-right">
                    {a.hadir}
                    <span className="text-muted">/{a.pertemuan}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Ponsel: baris dua lapis */}
          <ul className="rule-rows md:hidden">
            {tampil.map((a) => (
              <li key={a.nia}>
                <Link href={`/sim/anggota/${a.nia}`} className="flex items-center gap-3 px-4 py-3 active:bg-[var(--tint-50)]">
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate font-semibold">{a.nama}</span>
                      <IuranPill a={a} periode={periode} />
                    </span>
                    <span className="mt-0.5 block text-[0.8125rem] text-muted">
                      {a.cabang} · {a.status} · hadir {a.hadir}/{a.pertemuan}
                    </span>
                  </span>
                  <IconArrow className="size-5 shrink-0 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasil.length > tampil.length && (
        <button type="button" onClick={() => setBatas((b) => b + LANGKAH)} className="btn btn-ghost mt-4 w-full bg-white sm:w-auto">
          Tampilkan {Math.min(LANGKAH, hasil.length - tampil.length)} lagi
        </button>
      )}
    </>
  );
}
