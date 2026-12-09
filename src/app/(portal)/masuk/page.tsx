import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { IconArrow, IconChat, IconUsers, IconWallet } from "@/components/icons";
import { kontak } from "@/lib/api";
import { foto } from "@/lib/images";

export const metadata: Metadata = {
  title: "Masuk anggota",
  description: "Masuk ke Sistem Informasi Manajemen anggota Persistri untuk pengurus cabang, daerah dan wilayah.",
};

export default function Masuk() {
  return (
    <section aria-labelledby="judul" className="wrap py-6">
      <div className="grid overflow-hidden rounded-[var(--radius)] bg-surface md:grid-cols-[1.1fr_1fr]">
        <div className="p-6 sm:p-10">
          <h1 id="judul" className="head">
            Masuk SIM anggota
          </h1>
          <p className="mt-3 max-w-[46ch]">
            Untuk pengurus cabang, daerah dan wilayah: catat anggota baru, iuran bulanan, dan kehadiran pengajian dari ponsel.
          </p>

          <div className="mt-6 rounded-[var(--radius)] bg-warn-bg p-4">
            <p className="font-semibold">Login belum aktif</p>
            <p className="mt-1 small">
              Akun pengurus akan dibuat setelah server data siap. Sementara ini Anda bisa mencoba SIM dengan data contoh.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/sim" className="btn btn-dark">
              Coba mode contoh <IconArrow className="size-5" />
            </Link>
            <a href={kontak.whatsappHref} className="btn btn-ghost bg-white">
              <IconChat className="size-5" /> Minta akun pengurus
            </a>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li className="flex gap-3">
              <IconUsers className="mt-0.5 size-6 shrink-0 text-field-green" />
              <span>
                <span className="block font-bold">Data anggota</span>
                <span className="small text-muted">Cari nama atau NIA, lihat status dan kartu iuran.</span>
              </span>
            </li>
            <li className="flex gap-3">
              <IconWallet className="mt-0.5 size-6 shrink-0 text-field-green" />
              <span>
                <span className="block font-bold">Iuran bulanan</span>
                <span className="small text-muted">Tandai lunas sekali tekan, tunggakan langsung terlihat.</span>
              </span>
            </li>
          </ul>
        </div>
        <Photo
          src={foto.majelisTaklim.src}
          alt={foto.majelisTaklim.alt}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="min-h-[220px]"
          position="50% 60%"
          priority
        />
      </div>
    </section>
  );
}
