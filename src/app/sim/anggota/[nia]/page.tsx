import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconBack, IconCheck, IconPhone } from "@/components/icons";
import { IuranPill, StatusPill } from "@/components/sim/anggota-list";
import { getAnggota, getAnggotaByNia, getCakupanSim } from "@/lib/api";
import { namaBulan, rupiah, tanggal, umur } from "@/lib/format";
import { ACUAN, BULAN_2026, bulanWajib, bulanWajibPertama, lunasBulan, tunggakan } from "@/lib/sim";

export async function generateStaticParams() {
  const semua = await getAnggota();
  return semua.map((a) => ({ nia: a.nia }));
}

export async function generateMetadata({ params }: PageProps<"/sim/anggota/[nia]">): Promise<Metadata> {
  const { nia } = await params;
  const a = await getAnggotaByNia(nia);
  return { title: a ? a.nama : "Anggota tidak ditemukan" };
}

const inisial = (nama: string) =>
  nama
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0])
    .join("");

export default async function DetailAnggota({ params }: PageProps<"/sim/anggota/[nia]">) {
  const { nia } = await params;
  const [a, c] = await Promise.all([getAnggotaByNia(nia), getCakupanSim()]);
  if (!a) notFound();

  const p = c.periode;
  const wajib = bulanWajib(a, p);
  const kurang = tunggakan(a, p);
  const lunasTahunIni = a.iuranLunas.length;
  const pctHadir = Math.round((a.hadir / a.pertemuan) * 100);

  const identitas: [string, React.ReactNode][] = [
    ["Nomor induk (NIA)", <span key="n" className="num">{a.nia}</span>],
    ["Tanggal lahir", `${tanggal(a.tanggalLahir)} (${umur(a.tanggalLahir, ACUAN)} tahun)`],
    ["Telepon", <span key="t" className="num">{a.telepon}</span>],
    ["Kelurahan", a.kelurahan],
    ["Cabang", a.cabang],
    ["Daerah · wilayah", `${a.daerah} · ${a.wilayah}`],
    [a.status === "Calon" ? "Mendaftar" : "Anggota sejak", tanggal(a.bergabung)],
  ];

  return (
    <div className="mx-auto max-w-[1040px]">
      <Link href="/sim/anggota" className="inline-flex min-h-11 items-center gap-2 font-semibold text-field-green hover:underline">
        <IconBack className="size-5" /> Data anggota
      </Link>

      <section className="panel mt-2 flex flex-wrap items-center gap-4 p-4 sm:p-5">
        <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--tint-100)] text-[1.25rem] font-bold text-[#0b3d27]">
          {inisial(a.nama)}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="sim-h1">{a.nama}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-muted">
            <StatusPill s={a.status} />
            {a.jabatan && <span className="font-semibold text-ink">{a.jabatan}</span>}
            <span>
              {a.cabang} · NIA <span className="num">{a.nia}</span>
            </span>
          </p>
        </div>
        <a href={`tel:${a.telepon.replaceAll("-", "")}`} className="btn btn-ghost max-sm:w-full">
          <IconPhone className="size-5" /> Telepon
        </a>
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-6">
        <section aria-labelledby="h-iuran" className="panel p-5 md:col-span-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="h-iuran" className="sim-h2">
              Kartu iuran 2026
            </h2>
            <p className="text-muted">
              {a.status !== "Aktif" ? (
                a.status === "Calon" ? (
                  "Calon anggota belum wajib iuran."
                ) : (
                  `Tidak aktif. Terakhir membayar ${a.iuranLunas.length ? namaBulan(a.iuranLunas.at(-1)!) : "–"}.`
                )
              ) : kurang.length ? (
                <strong className="text-[#8a2c06]">
                  Tunggakan {kurang.length} bulan, {rupiah(kurang.length * c.iuranBulanan)}
                </strong>
              ) : (
                <strong className="text-field-green">Lunas sampai {namaBulan(p)}</strong>
              )}
            </p>
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
            {BULAN_2026.map((b) => {
              const lunas = lunasBulan(a, b);
              const wajibIni = a.status === "Aktif" ? wajib.includes(b) : b >= bulanWajibPertama(a) && b <= p && a.status !== "Calon";
              const nanti = b > p;
              const cls = lunas
                ? "bg-field-green text-white"
                : nanti || !wajibIni
                  ? "bg-[#f1f3f1] text-muted"
                  : "bg-[#fde7d9] text-[#8a2c06]";
              const ket = lunas ? "lunas" : nanti ? "belum jatuh tempo" : wajibIni ? "belum dibayar" : "tidak wajib";
              return (
                <li key={b} className={`flex min-h-16 flex-col items-center justify-center rounded-[10px] ${cls}`} title={`${namaBulan(b)}: ${ket}`}>
                  <span className="text-[0.875rem] font-semibold">{namaBulan(b, true)}</span>
                  {lunas ? <IconCheck className="size-5" /> : <span className="text-[0.75rem]">{nanti || !wajibIni ? "–" : "belum"}</span>}
                  <span className="sr-only">{ket}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-[0.875rem] text-muted">
            {lunasTahunIni} bulan lunas tahun ini · iuran {rupiah(c.iuranBulanan)} per bulan · bulan {namaBulan(p, true)}:{" "}
            <IuranPill a={a} periode={p} />
          </p>
        </section>

        <section aria-labelledby="h-hadir" className="panel grid items-center gap-x-6 gap-y-2 p-5 sm:grid-cols-[auto_1fr] md:col-span-6">
          <div>
            <h2 id="h-hadir" className="sim-h2">
              Kehadiran pengajian
            </h2>
            <p className="num mt-1 text-[1.625rem] font-semibold leading-tight">
              {a.hadir}
              <span className="text-[1rem] font-normal text-muted"> dari {a.pertemuan} pertemuan</span>
            </p>
          </div>
          <div>
            <span className="block h-2.5 rounded-full bg-[var(--tint-100)]" aria-hidden>
              <span className="block h-2.5 rounded-full bg-field-green" style={{ width: `${pctHadir}%` }} />
            </span>
            <p className="mt-2 text-[0.875rem] text-muted">Pengajian pekanan {a.cabang}, delapan pekan terakhir ({pctHadir}%).</p>
          </div>
        </section>

        <section aria-labelledby="h-identitas" className="panel p-5 md:col-span-6">
          <h2 id="h-identitas" className="sim-h2">
            Identitas
          </h2>
          <dl className="mt-3 grid gap-x-8 md:grid-cols-2">
            {identitas.map(([k, v]) => (
              <div key={k} className="grid gap-0.5 border-t border-[var(--sim-rule)] py-2.5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-[0.875rem] text-muted">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

      </div>
    </div>
  );
}
