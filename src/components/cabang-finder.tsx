"use client";

import { useId, useMemo, useState } from "react";
import type { PimpinanWilayah } from "@/lib/types";

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b(kab|kabupaten|kota)\.?\s*/g, "")
    .trim();

/**
 * Pencari cabang: ketik nama kota/kabupaten atau pilih provinsi,
 * lalu lihat pimpinan daerah dan jumlah cabangnya.
 */
export function CabangFinder({ wilayah }: { wilayah: PimpinanWilayah[] }) {
  const [q, setQ] = useState("");
  const [kode, setKode] = useState(wilayah[0]?.kode);
  const inputId = useId();

  const hasil = useMemo(() => {
    const n = norm(q);
    if (n.length < 2) return null;
    return wilayah.flatMap((w) =>
      w.daerah
        .filter((d) => norm(d.nama).includes(n) || norm(w.provinsi).includes(n))
        .map((d) => ({ ...d, w })),
    );
  }, [q, wilayah]);

  const pilih = wilayah.find((w) => w.kode === kode) ?? wilayah[0];
  const maks = Math.max(...pilih.daerah.map((d) => d.jumlahCabang));
  const totalCabang = pilih.daerah.reduce((n, d) => n + d.jumlahCabang, 0);

  return (
    <section id="cari" aria-labelledby="h-cari" className="frame scroll-mt-4 py-[var(--section)]">
      <div className="grid12 gap-y-6">
        <h2 id="h-cari" className="rv head side">
          Cari cabang
        </h2>
        <div className="rv on-axis" style={{ "--i": 1 } as React.CSSProperties}>
          <label htmlFor={inputId} className="block text-body">
            Ketik nama kota atau kabupaten tempat Anda tinggal
          </label>
          <input
            id={inputId}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="mis. Garut, Bekasi, Makassar"
            autoComplete="address-level2"
            className="mt-3 w-full border-0 border-b-[3px] border-ink bg-surface px-4 py-4 text-lead placeholder:text-muted focus:bg-white focus:outline-none"
          />

          {hasil && (
            <div aria-live="polite" className="mt-6">
              {hasil.length === 0 ? (
                <p className="bg-surface p-6 text-body">
                  Belum ada pimpinan daerah di “{q}”. Hubungi admin pusat, kami bantu sambungkan ke cabang terdekat.
                </p>
              ) : (
                <ul className="space-y-2">
                  {hasil.slice(0, 8).map((d) => (
                    <li key={`${d.w.kode}-${d.nama}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setKode(d.w.kode);
                          setQ("");
                        }}
                        className="flex w-full items-baseline justify-between gap-4 bg-accent px-5 py-4 text-left transition-colors hover:bg-[#8ff281]"
                      >
                        <span>
                          <span className="block text-lead font-medium leading-tight">PD {d.nama}</span>
                          <span className="text-body">PW {d.w.provinsi}</span>
                        </span>
                        <span className="num shrink-0 text-body font-semibold">{d.jumlahCabang} cabang</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid12 mt-20 gap-y-10">
        <nav aria-label="Pilih wilayah" className="rv side">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-body md:columns-2 md:block">
            {wilayah.map((w) => (
              <li key={w.kode} className="md:mb-1 md:break-inside-avoid">
                <button
                  type="button"
                  aria-pressed={w.kode === pilih.kode}
                  onClick={() => setKode(w.kode)}
                  className={`text-left transition-colors hover:text-ink ${
                    w.kode === pilih.kode ? "font-semibold text-ink underline decoration-2 underline-offset-4" : "text-muted"
                  }`}
                >
                  {w.provinsi}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rv on-axis" aria-live="polite" style={{ "--i": 1 } as React.CSSProperties}>
          <h3 className="text-head font-medium leading-[1.05] tracking-[-0.02em]">PW {pilih.provinsi}</h3>
          <p className="mt-3 text-body">
            <span className="num">{pilih.daerah.length}</span> pimpinan daerah · <span className="num">{totalCabang}</span> cabang ·
            sekretariat {pilih.sekretariat}
          </p>
          <table className="mt-8 w-full border-collapse text-body">
            <caption className="sr-only">Pimpinan daerah dan jumlah cabang di {pilih.provinsi}</caption>
            <thead>
              <tr className="border-b-2 border-ink text-left">
                <th scope="col" className="py-2 font-semibold">
                  Pimpinan daerah
                </th>
                <th scope="col" className="w-[45%] py-2 font-semibold max-md:w-[35%]">
                  <span className="sr-only">Sebaran</span>
                </th>
                <th scope="col" className="py-2 text-right font-semibold">
                  Cabang
                </th>
              </tr>
            </thead>
            <tbody>
              {pilih.daerah.map((d) => (
                <tr key={d.nama} className="even:bg-surface">
                  <th scope="row" className="py-3 pl-3 pr-4 text-left font-normal">
                    {d.nama}
                  </th>
                  <td className="py-3 pr-4" aria-hidden>
                    <span
                      className="block h-3 bg-field-green transition-[width] duration-500"
                      style={{ width: `${(d.jumlahCabang / maks) * 100}%` }}
                    />
                  </td>
                  <td className="num py-3 pr-3 text-right">{d.jumlahCabang}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
