import type { Metadata } from "next";
import Link from "next/link";
import { IconArrow, IconWallet } from "@/components/icons";
import { getAnggota, getCakupanSim } from "@/lib/api";
import { namaBulan, rupiah, tanggal } from "@/lib/format";
import { ACUAN, lunasBulan, rekapBulanan, tunggakan } from "@/lib/sim";

export const metadata: Metadata = { title: "Ringkasan" };

export default async function SimRingkasan() {
  const [semua, c] = await Promise.all([getAnggota(), getCakupanSim()]);
  const p = c.periode;
  const aktif = semua.filter((a) => a.status === "Aktif");
  const calon = semua.filter((a) => a.status === "Calon");
  const nonaktif = semua.filter((a) => a.status === "Tidak aktif");
  const lunas = aktif.filter((a) => lunasBulan(a, p));
  const belum = aktif
    .filter((a) => !lunasBulan(a, p))
    .map((a) => ({ a, bulan: tunggakan(a, p) }))
    .sort((x, y) => y.bulan.length - x.bulan.length || x.a.nama.localeCompare(y.a.nama));
  const hadir = aktif.reduce((n, a) => n + a.hadir, 0);
  const pertemuan = aktif.reduce((n, a) => n + a.pertemuan, 0);
  const rekap = rekapBulanan(semua, p);
  const perCabang = c.cabang.map((nama) => {
    const ak = aktif.filter((a) => a.cabang === nama);
    const l = ak.filter((a) => lunasBulan(a, p)).length;
    return { nama, aktif: ak.length, lunas: l, belum: ak.length - l };
  });
  console.assert(perCabang.reduce((n, x) => n + x.lunas, 0) === lunas.length, "rekap cabang tidak cocok");
  console.assert(lunas.length + belum.length === aktif.length, "lunas + belum ≠ aktif");

  const kpi = [
    { k: "Anggota aktif", v: String(aktif.length), s: `dari ${semua.length} terdaftar · ${calon.length} calon, ${nonaktif.length} tidak aktif` },
    { k: `Iuran ${namaBulan(p)}`, v: rupiah(lunas.length * c.iuranBulanan), s: `${lunas.length} dari ${aktif.length} anggota aktif sudah bayar` },
    { k: "Belum bayar bulan ini", v: String(belum.length), s: `kurang ${rupiah(belum.length * c.iuranBulanan)}`, warn: belum.length > 0 },
    { k: "Kehadiran pengajian", v: `${Math.round((hadir / pertemuan) * 100)}%`, s: "anggota aktif, 8 pertemuan terakhir" },
  ];

  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="sim-h1">Ringkasan {c.nama}</h1>
          <p className="mt-1 text-muted">
            <strong className="text-[#8a2c06]">{belum.length} anggota aktif belum membayar iuran {namaBulan(p)}.</strong> Data per{" "}
            {tanggal(ACUAN)}.
          </p>
        </div>
        <Link href="/sim/iuran" className="btn btn-dark">
          <IconWallet className="size-5" /> Catat iuran
        </Link>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_384px]">
        <div className="min-w-0 space-y-4">
          <section aria-label="Angka utama" className="panel grid grid-cols-2 md:grid-cols-4">
            {kpi.map((x, i) => (
              <div
                key={x.k}
                className={`p-4 ${i > 0 ? "md:border-l" : ""} ${i % 2 === 1 ? "max-md:border-l" : ""} ${i > 1 ? "max-md:border-t" : ""} border-[var(--sim-rule)]`}
              >
                <p className="text-[0.875rem] text-muted">{x.k}</p>
                <p className={`num mt-1 text-[1.625rem] font-semibold leading-tight ${x.warn ? "text-[#8a2c06]" : ""}`}>{x.v}</p>
                <p className="mt-1 text-[0.8125rem] text-muted">{x.s}</p>
              </div>
            ))}
          </section>

          <section aria-labelledby="h-grafik" className="panel p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="h-grafik" className="sim-h2">
                Anggota aktif yang lunas iuran, per bulan 2026
              </h2>
              <p className="text-[0.875rem] text-muted">{namaBulan(p)} masih berjalan · arahkan ke batang untuk angka</p>
            </div>
            <ol className="mt-5 grid h-[220px] grid-cols-12 items-end gap-1.5 sm:gap-3" aria-label="Persentase lunas per bulan">
              {rekap.map((r) => {
                const pct = r.wajib ? Math.round((r.lunas / r.wajib) * 100) : 0;
                const kini = r.bulan === p;
                return (
                  <li key={r.bulan} className="flex h-full flex-col items-center justify-end gap-1.5">
                    <span className={`num text-[0.8125rem] font-semibold ${kini ? "text-[#8a2c06]" : "text-muted max-sm:invisible"}`}>{pct}%</span>
                    <span className="flex w-full flex-1 items-end rounded-[6px] bg-[var(--tint-50)]">
                      <span
                        className={`block w-full rounded-[6px] ${kini ? "bg-field-orange" : "bg-field-green"}`}
                        style={{ height: `${pct}%` }}
                        title={`${namaBulan(r.bulan)}: ${r.lunas} dari ${r.wajib} lunas`}
                      />
                    </span>
                    <span className="text-[0.75rem] text-muted sm:text-[0.8125rem]">{namaBulan(r.bulan, true)}</span>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="h-cabang" className="panel overflow-hidden">
            <h2 id="h-cabang" className="sim-h2 px-5 pt-5">
              Iuran {namaBulan(p)} per cabang
            </h2>
            <table className="mt-3 w-full border-collapse">
              <thead>
                <tr className="text-left text-[0.8125rem] text-muted">
                  <th scope="col" className="px-5 py-2 font-medium">Cabang</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Aktif</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Lunas</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Belum</th>
                  <th scope="col" className="w-[30%] px-5 py-2 font-medium max-sm:hidden">
                    <span className="sr-only">Kemajuan</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {perCabang.map((x) => (
                  <tr key={x.nama} className="border-t border-[var(--sim-rule)]">
                    <th scope="row" className="px-5 py-3 text-left font-semibold">
                      <Link href={`/sim/anggota?cabang=${encodeURIComponent(x.nama)}`} className="hover:underline">
                        {x.nama}
                      </Link>
                    </th>
                    <td className="num px-3 py-3 text-right">{x.aktif}</td>
                    <td className="num px-3 py-3 text-right">{x.lunas}</td>
                    <td className={`num px-3 py-3 text-right ${x.belum ? "font-semibold text-[#8a2c06]" : "text-muted"}`}>{x.belum}</td>
                    <td className="px-5 py-3 max-sm:hidden" aria-hidden>
                      <span className="block h-2 rounded-full bg-[var(--tint-100)]">
                        <span className="block h-2 rounded-full bg-field-green" style={{ width: `${(x.lunas / x.aktif) * 100}%` }} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <aside className="space-y-6">
          <section aria-labelledby="h-belum">
            <h2 id="h-belum" className="sim-h2 mb-2">
              Belum bayar {namaBulan(p)}
            </h2>
            <div className="panel">
              <ul className="rule-rows">
                {belum.slice(0, 5).map(({ a, bulan }) => (
                  <li key={a.nia}>
                    <Link href={`/sim/anggota/${a.nia}`} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--tint-50)]">
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{a.nama}</span>
                        <span className="block text-[0.8125rem] text-muted">{a.cabang}</span>
                      </span>
                      <span className={`badge shrink-0 ${bulan.length > 1 ? "pill-warn" : "pill-mute"}`}>
                        {bulan.length > 1 ? `${bulan.length} bulan` : "1 bulan"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-[var(--sim-rule)] p-3">
                <Link href="/sim/iuran" className="btn btn-ghost min-h-11 w-full">
                  Lihat semua {belum.length} <IconArrow className="size-5" />
                </Link>
              </div>
            </div>
          </section>

          <section aria-labelledby="h-calon">
            <h2 id="h-calon" className="sim-h2 mb-2">
              Calon anggota menunggu pengesahan
            </h2>
            <div className="panel">
              <ul className="rule-rows">
                {calon.map((a) => (
                  <li key={a.nia}>
                    <Link href={`/sim/anggota/${a.nia}`} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--tint-50)]">
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{a.nama}</span>
                        <span className="block text-[0.8125rem] text-muted">
                          {a.cabang} · daftar {tanggal(a.bergabung)}
                        </span>
                      </span>
                      <IconArrow className="size-5 shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
