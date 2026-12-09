import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { IconArrow, IconChat, IconPin } from "@/components/icons";
import { foto } from "@/lib/images";
import { angka } from "@/lib/format";
import { kontak } from "@/lib/api";
import type { Berita, BidangGarapan, Statistik } from "@/lib/types";

/** Pita hijau: empat angka jaringan. */
export function StatsBand({ stat }: { stat: Statistik }) {
  const rows = [
    { n: angka(stat.anggota), k: "Anggota" },
    { n: stat.wilayah, k: "Pimpinan wilayah" },
    { n: stat.daerah, k: "Pimpinan daerah" },
    { n: stat.cabang, k: "Pimpinan cabang" },
  ];
  return (
    <section aria-labelledby="h-jaringan" className="wrap pt-[var(--section)]">
      <div className="on-dark rounded-[var(--radius)] bg-field-green p-6 text-white sm:p-8">
        <h2 id="h-jaringan" className="head">
          Satu jam&apos;iyyah, empat jenjang
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
          {rows.map((r, i) => (
            <li key={r.k} className="rv" style={{ "--i": i } as React.CSSProperties}>
              <p className="num font-serif text-[clamp(2rem,1.5rem+2vw,2.75rem)] font-semibold leading-none">{r.n}</p>
              <p className="mt-2 font-semibold text-white/90">{r.k}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Tiga kartu berita terbaru. */
export function NewsCards({ items, tanggal }: { items: Berita[]; tanggal: string[] }) {
  return (
    <section aria-labelledby="h-berita" className="wrap pt-[var(--section)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="h-berita" className="head">
          Kabar terbaru
        </h2>
        <Link href="/berita" className="link font-semibold">
          Semua berita
        </Link>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((b, i) => (
          <li key={b.slug} className="rv" style={{ "--i": i } as React.CSSProperties}>
            <Link href={`/berita/${b.slug}`} className="group lift zoom block h-full overflow-hidden rounded-[var(--radius)] bg-surface">
              <span className="relative block aspect-[16/10] overflow-hidden bg-field-grey">
                <Image src={b.gambar} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="photo object-cover" />
              </span>
              <span className="block p-5">
                <span className="small text-muted">
                  {tanggal[i]} · <span className="font-semibold text-field-green">{b.kategori}</span>
                </span>
                <span className="title mt-1 block group-hover:underline">{b.judul}</span>
                <span className="mt-2 line-clamp-2 block text-muted">{b.ringkasan}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Tentang singkat: teks dan foto. */
export function AboutBrief() {
  return (
    <section aria-labelledby="h-tentang" className="wrap grid items-center gap-8 pt-[var(--section)] md:grid-cols-2">
      <div className="rv">
        <h2 id="h-tentang" className="head">
          Tentang Persistri
        </h2>
        <p className="mt-4 max-w-[52ch]">
          Persatuan Islam Istri menghimpun muslimah Persis untuk belajar Al-Qur&apos;an dan Sunnah, lalu membawanya pulang ke
          rumah. Pengajian pekanan, tahsin selepas subuh, PAUD, dan santunan lansia dhuafa berjalan dari sekretariat di Bandung
          sampai ke kabupaten di perbatasan.
        </p>
        <dl className="mt-6 grid grid-cols-3 gap-3">
          {[
            ["Berdiri", "1936, Bandung"],
            ["Kedudukan", "Badan otonom Persis"],
            ["Musyawarah", "Muktamar & muskernas"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[var(--radius)] bg-surface p-3">
              <dt className="small text-muted">{k}</dt>
              <dd className="font-semibold leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
        <Link href="/profil" className="btn btn-ghost mt-6">
          Baca profil lengkap <IconArrow className="size-5" />
        </Link>
      </div>
      <Photo
        src={foto.pelatihan.src}
        alt={foto.pelatihan.alt}
        sizes="(min-width: 768px) 45vw, 100vw"
        className="rv aspect-[4/3] rounded-[var(--radius)]"
        position="70% 40%"
      />
    </section>
  );
}

/** Bidang garapan dalam daftar dua kolom. */
export function BidangField({ bidang }: { bidang: BidangGarapan[] }) {
  return (
    <section aria-labelledby="h-bidang" className="wrap pt-[var(--section)]">
      <h2 id="h-bidang" className="head">
        {bidang.length} bidang garapan
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {bidang.map((b, i) => (
          <li key={b.nama} className="rv rounded-[var(--radius)] bg-surface p-5" style={{ "--i": i % 4 } as React.CSSProperties}>
            <h3 className="font-bold">{b.nama}</h3>
            <p className="mt-1 small text-muted">{b.uraian}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Ajakan bergabung, pita jingga. */
export function JoinStrip() {
  return (
    <section aria-labelledby="h-gabung" className="wrap py-[var(--section)]">
      <div className="grid overflow-hidden rounded-[var(--radius)] bg-field-orange md:grid-cols-[1fr_0.8fr]">
        <div className="p-6 sm:p-10">
          <h2 id="h-gabung" className="head">
            Datang ke pengajian terdekat
          </h2>
          <p className="mt-3 max-w-[46ch]">
            Kegiatan bertanda “terbuka untuk umum” boleh dihadiri siapa saja. Untuk menjadi anggota, daftar melalui pimpinan cabang
            setempat.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/jenjang#cari" className="btn btn-dark">
              <IconPin className="size-5" /> Temukan cabang
            </Link>
            <a href={kontak.whatsappHref} className="btn bg-white hover:bg-surface">
              <IconChat className="size-5" /> Tanya lewat WhatsApp
            </a>
          </div>
        </div>
        <Photo
          src={foto.anakTk.src}
          alt={foto.anakTk.alt}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="min-h-[220px]"
          position="50% 35%"
        />
      </div>
    </section>
  );
}
