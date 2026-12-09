import type { Metadata } from "next";
import { IuranBoard, type BarisIuran } from "@/components/sim/iuran-board";
import { getAnggota, getCakupanSim } from "@/lib/api";
import { namaBulan, rupiah } from "@/lib/format";
import { lunasBulan, tunggakan } from "@/lib/sim";

export const metadata: Metadata = { title: "Iuran bulanan" };

export default async function IuranPage() {
  const [semua, c] = await Promise.all([getAnggota(), getCakupanSim()]);
  const p = c.periode;
  const aktif = semua.filter((a) => a.status === "Aktif");
  const baris: BarisIuran[] = aktif
    .filter((a) => !lunasBulan(a, p))
    .map((a) => {
      const t = tunggakan(a, p);
      return { nia: a.nia, nama: a.nama, cabang: a.cabang, tunggakan: t, labelBulan: t.map((b) => namaBulan(b, true)).join(", ") };
    })
    .sort((x, y) => x.cabang.localeCompare(y.cabang) || x.nama.localeCompare(y.nama));

  return (
    <div className="mx-auto max-w-[880px]">
      <h1 className="sim-h1">Iuran {namaBulan(p)}</h1>
      <p className="mt-1 text-muted">
        Iuran {rupiah(c.iuranBulanan)} per anggota per bulan. Tekan “Tandai lunas” setelah menerima uangnya; tunggakan bulan sebelumnya
        ikut dilunasi.
      </p>
      <IuranBoard
        baris={baris}
        cabang={c.cabang}
        iuranBulanan={c.iuranBulanan}
        namaPeriode={namaBulan(p)}
        sudahAwal={aktif.length - baris.length}
        totalAktif={aktif.length}
      />
    </div>
  );
}
