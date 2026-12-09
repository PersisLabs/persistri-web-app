"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { IconCheck } from "@/components/icons";
import type { AnggotaBaru } from "@/lib/types";

type Galat = Partial<Record<keyof AnggotaBaru, string>>;

const kosong: AnggotaBaru = { nama: "", tanggalLahir: "", telepon: "", cabang: "", kelurahan: "", status: "Calon" };

function periksa(d: AnggotaBaru): Galat {
  const g: Galat = {};
  if (d.nama.trim().length < 3) g.nama = "Tulis nama lengkap, minimal 3 huruf.";
  if (!d.tanggalLahir) g.tanggalLahir = "Pilih tanggal lahir.";
  else if (d.tanggalLahir > "2010-12-31") g.tanggalLahir = "Anggota minimal berusia 16 tahun.";
  const hp = d.telepon.replace(/\D/g, "");
  if (hp.length < 10 || hp.length > 13) g.telepon = "Nomor HP 10–13 angka, mis. 0812 3456 7890.";
  if (!d.cabang) g.cabang = "Pilih cabang.";
  if (!d.kelurahan.trim()) g.kelurahan = "Tulis kelurahan tempat tinggal.";
  return g;
}

/** Formulir anggota baru. Validasi di browser; nanti dikirim ke POST /api/v1/anggota. */
export function FormAnggota({ cabang, kodeCabang, jumlahPerCabang }: { cabang: string[]; kodeCabang: Record<string, string>; jumlahPerCabang: Record<string, number> }) {
  const [d, setD] = useState<AnggotaBaru>(kosong);
  const [galat, setGalat] = useState<Galat>({});
  const [tersimpan, setTersimpan] = useState<{ nama: string; nia: string } | null>(null);
  const id = useId();

  const set = <K extends keyof AnggotaBaru>(k: K, v: AnggotaBaru[K]) => {
    setD((x) => ({ ...x, [k]: v }));
    if (galat[k]) setGalat((g) => ({ ...g, [k]: undefined }));
  };

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    const g = periksa(d);
    setGalat(g);
    const pertama = Object.keys(g)[0];
    if (pertama) {
      document.getElementById(`${id}-${pertama}`)?.focus();
      return;
    }
    const urut = (jumlahPerCabang[d.cabang] ?? 0) + 1;
    setTersimpan({ nama: d.nama.trim(), nia: `${kodeCabang[d.cabang]}-${String(urut).padStart(4, "0")}` });
  };

  if (tersimpan) {
    return (
      <div className="panel mt-5 p-6" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-[var(--tint-100)] text-field-green">
          <IconCheck />
        </span>
        <p className="sim-h2 mt-4">Data {tersimpan.nama} sudah dicatat.</p>
        <p className="mt-1 text-muted">
          Nomor induk sementara <strong className="num text-ink">{tersimpan.nia}</strong>. Ini mode contoh, jadi data belum tersimpan ke server.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => {
              setD(kosong);
              setTersimpan(null);
            }}
          >
            Tambah anggota lagi
          </button>
          <Link href="/sim/anggota" className="btn btn-ghost">
            Ke data anggota
          </Link>
        </div>
      </div>
    );
  }

  const label = "block font-semibold";
  const bantu = "mt-1 text-[0.875rem] text-muted";
  const err = (k: keyof AnggotaBaru) =>
    galat[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-[0.9375rem] font-semibold text-danger">
        {galat[k]}
      </p>
    ) : null;
  const aria = (k: keyof AnggotaBaru) => ({
    id: `${id}-${k}`,
    "aria-invalid": galat[k] ? true : undefined,
    "aria-describedby": galat[k] ? `${id}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={kirim} noValidate className="panel mt-5 space-y-5 p-5 sm:p-6">
      <div>
        <label htmlFor={`${id}-nama`} className={label}>
          Nama lengkap
        </label>
        <input {...aria("nama")} className="field mt-2" value={d.nama} onChange={(e) => set("nama", e.target.value)} autoComplete="name" />
        {err("nama")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-tanggalLahir`} className={label}>
            Tanggal lahir
          </label>
          <input {...aria("tanggalLahir")} type="date" className="field mt-2" value={d.tanggalLahir} onChange={(e) => set("tanggalLahir", e.target.value)} />
          {err("tanggalLahir")}
        </div>
        <div>
          <label htmlFor={`${id}-telepon`} className={label}>
            Nomor HP / WhatsApp
          </label>
          <input
            {...aria("telepon")}
            type="tel"
            inputMode="numeric"
            className="field mt-2"
            value={d.telepon}
            onChange={(e) => set("telepon", e.target.value)}
            autoComplete="tel"
            placeholder="0812 3456 7890"
          />
          {err("telepon")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-cabang`} className={label}>
            Cabang
          </label>
          <select {...aria("cabang")} className="field mt-2" value={d.cabang} onChange={(e) => set("cabang", e.target.value)}>
            <option value="">Pilih cabang</option>
            {cabang.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {err("cabang")}
        </div>
        <div>
          <label htmlFor={`${id}-kelurahan`} className={label}>
            Kelurahan
          </label>
          <input {...aria("kelurahan")} className="field mt-2" value={d.kelurahan} onChange={(e) => set("kelurahan", e.target.value)} />
          {err("kelurahan")}
        </div>
      </div>

      <fieldset>
        <legend className={label}>Status</legend>
        <p className={bantu}>Anggota baru biasanya berstatus calon sampai disahkan pimpinan cabang.</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {(["Calon", "Aktif"] as const).map((s) => (
            <label
              key={s}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius)] border px-4 ${
                d.status === s ? "border-field-green bg-[var(--tint-50)] [border-width:1.5px]" : "border-[var(--sim-border)]"
              }`}
            >
              <input type="radio" name="status" value={s} checked={d.status === s} onChange={() => set("status", s)} className="size-5 accent-[#0d4a30]" />
              <span className="font-semibold">{s === "Calon" ? "Calon anggota" : "Anggota aktif"}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-3 pt-1">
        <button type="submit" className="btn btn-dark max-sm:w-full">
          Simpan data anggota
        </button>
        <Link href="/sim/anggota" className="btn btn-ghost max-sm:w-full">
          Batal
        </Link>
      </div>
    </form>
  );
}
