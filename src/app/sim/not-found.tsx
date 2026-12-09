import Link from "next/link";

export default function AnggotaTidakAda() {
  return (
    <div className="panel mx-auto max-w-[640px] p-6">
      <h1 className="sim-h1">Data tidak ditemukan</h1>
      <p className="mt-2 text-muted">Nomor induk itu tidak ada di cakupan Anda. Periksa lagi NIA-nya, atau cari lewat daftar anggota.</p>
      <Link href="/sim/anggota" className="btn btn-dark mt-5">
        Ke data anggota
      </Link>
    </div>
  );
}
