import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconPlus } from "@/components/icons";
import { AnggotaList } from "@/components/sim/anggota-list";
import { getAnggota, getCakupanSim } from "@/lib/api";
import { namaBulan } from "@/lib/format";

export const metadata: Metadata = { title: "Data anggota" };

export default async function DataAnggota() {
  const [semua, c] = await Promise.all([getAnggota(), getCakupanSim()]);
  const urut = [...semua].sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="sim-h1">Data anggota</h1>
          <p className="mt-1 text-muted">
            {semua.length} anggota terdaftar di {c.cabang.length} cabang {c.nama}.
          </p>
        </div>
        <Link href="/sim/anggota/baru" className="btn btn-dark">
          <IconPlus className="size-5" /> Tambah anggota
        </Link>
      </div>
      <Suspense fallback={<p className="mt-6 text-muted">Memuat daftar anggota…</p>}>
        <AnggotaList items={urut} cabang={c.cabang} periode={c.periode} namaPeriode={namaBulan(c.periode, true)} />
      </Suspense>
    </div>
  );
}
