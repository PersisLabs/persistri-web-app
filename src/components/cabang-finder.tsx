"use client";

import { useId, useMemo, useState } from "react";
import type { PimpinanWilayah } from "@/lib/types";
import { IconSearch } from "@/components/icons";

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
    <section id="cari" aria-labelledby="h-cari" className="wrap scroll-mt-20 py-[var(--section)]">
      <h2 id="h-cari" className="head">
        Cari cabang terdekat
      </h2>
      <div className="mt-5 grid gap-4 rounded-[var(--radius)] bg-surface p-5 md:grid-cols-2">
        <div>
          <label htmlFor={inputId} className="font-semibold">
            Ketik nama kota atau kabupaten
          </label>
          <div className="relative mt-2">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id={inputId}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="mis. Garut, Bekasi, Makassar"
              autoComplete="address-level2"
              className="field pl-10"
            />
          </div>
        </div>
        <div>
          <label htmlFor={`${inputId}-prov`} className="font-semibold">
            Atau pilih provinsi
          </label>
          <select
            id={`${inputId}-prov`}
            value={pilih.kode}
            onChange={(e) => {
              setKode(e.target.value);
              setQ("");
            }}
            className="field mt-2"
          >
            {wilayah.map((w) => (
              <option key={w.kode} value={w.kode}>
                {w.provinsi}
              </option>
            ))}
          </select>
        </div>

        {hasil && (
          <div aria-live="polite" className="md:col-span-2">
            {hasil.length === 0 ? (
              <p className="rounded-[10px] bg-white p-4">
                Belum ada pimpinan daerah di “{q}”. Hubungi admin pusat, kami bantu sambungkan ke cabang terdekat.
              </p>
            ) : (
              <ul className="grid gap-2 sm:grid-cols-2">
                {hasil.slice(0, 8).map((d) => (
                  <li key={`${d.w.kode}-${d.nama}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setKode(d.w.kode);
                        setQ("");
                      }}
                      className="flex min-h-14 w-full items-center justify-between gap-4 rounded-[10px] bg-accent px-4 py-3 text-left transition-colors hover:bg-[#8ff281]"
                    >
                      <span>
                        <span className="block font-bold leading-tight">PD {d.nama}</span>
                        <span className="small">PW {d.w.provinsi}</span>
                      </span>
                      <span className="num shrink-0 font-semibold">{d.jumlahCabang} cabang</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mt-8" aria-live="polite">
        <h3 className="title">PW {pilih.provinsi}</h3>
        <p className="mt-1 text-muted">
          <span className="num">{pilih.daerah.length}</span> pimpinan daerah · <span className="num">{totalCabang}</span> cabang ·
          sekretariat {pilih.sekretariat}
        </p>
        <table className="mt-4 w-full border-collapse">
          <caption className="sr-only">Pimpinan daerah dan jumlah cabang di {pilih.provinsi}</caption>
          <thead>
            <tr className="border-b-2 border-ink text-left">
              <th scope="col" className="py-2 pl-3 font-semibold">
                Pimpinan daerah
              </th>
              <th scope="col" className="w-[40%] py-2 font-semibold max-md:hidden">
                <span className="sr-only">Sebaran</span>
              </th>
              <th scope="col" className="py-2 pr-3 text-right font-semibold">
                Jumlah cabang
              </th>
            </tr>
          </thead>
          <tbody>
            {pilih.daerah.map((d) => (
              <tr key={d.nama} className="even:bg-surface">
                <th scope="row" className="py-3 pl-3 pr-4 text-left font-medium">
                  {d.nama}
                </th>
                <td className="py-3 pr-4 max-md:hidden" aria-hidden>
                  <span
                    className="block h-2.5 rounded-full bg-field-green transition-[width] duration-500"
                    style={{ width: `${(d.jumlahCabang / maks) * 100}%` }}
                  />
                </td>
                <td className="num py-3 pr-3 text-right font-semibold">{d.jumlahCabang}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
