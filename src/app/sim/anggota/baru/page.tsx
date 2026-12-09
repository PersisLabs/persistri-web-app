import type { Metadata } from "next";
import { FormAnggota } from "@/components/sim/form-anggota";
import { getAnggota, getCakupanSim } from "@/lib/api";

export const metadata: Metadata = { title: "Tambah anggota" };

export default async function TambahAnggota() {
  const [semua, c] = await Promise.all([getAnggota(), getCakupanSim()]);
  const jumlahPerCabang = Object.fromEntries(c.cabang.map((pc) => [pc, semua.filter((a) => a.cabang === pc).length]));
  // Kode cabang diambil dari NIA anggota yang sudah ada, mis. "3273-01".
  const kodeCabang = Object.fromEntries(
    c.cabang.map((pc) => [pc, semua.find((a) => a.cabang === pc)?.nia.slice(0, 7) ?? "3273-00"]),
  );
  return (
    <div className="mx-auto max-w-[720px]">
      <h1 className="sim-h1">Tambah anggota</h1>
      <p className="mt-1 text-muted">Isi sesuai KTP. Kolom yang salah akan diberi tanda merah.</p>
      <FormAnggota cabang={c.cabang} kodeCabang={kodeCabang} jumlahPerCabang={jumlahPerCabang} />
    </div>
  );
}
