import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { foto } from "@/lib/images";
import { kontak } from "@/lib/api";
import type { BidangGarapan } from "@/lib/types";

/** Paragraf besar dengan foto persegi sebagai huruf awal. */
export function AboutDropCap() {
  return (
    <section aria-labelledby="h-tentang" className="frame grid12 gap-y-8 py-[var(--section)]">
      <dl className="rv col-span-2 flex flex-col gap-4 text-small max-md:order-last max-md:flex-row max-md:gap-6">
        <div>
          <dt className="font-semibold">Berdiri</dt>
          <dd>1936, Bandung</dd>
        </div>
        <div>
          <dt className="font-semibold">Kedudukan</dt>
          <dd>Badan otonom Persatuan Islam</dd>
        </div>
        <div>
          <dt className="font-semibold">Sekretariat</dt>
          <dd>Jl. Kalipah Apo 145, Bandung</dd>
        </div>
      </dl>
      <div className="col-span-10 col-start-3 max-md:col-span-full max-md:col-start-1">
        <h2 id="h-tentang" className="rv mb-8 text-lead font-medium tracking-[-0.015em]">
          Tentang Persistri
        </h2>
        <p className="rv lead max-w-[46ch] max-md:text-body" style={{ "--i": 1 } as React.CSSProperties}>
          <span className="relative float-left mr-[0.5em] mt-[0.2em] block size-[3.6em] overflow-hidden max-md:size-[4.4em]">
            <Image src={foto.pelatihan.src} alt={foto.pelatihan.alt} fill sizes="160px" className="photo object-cover" style={{ objectPosition: "70% 40%" }} />
          </span>
          <strong className="font-medium">Persatuan Islam Istri</strong>{" "}
          <span className="text-muted">
            menghimpun muslimah Persis untuk belajar Al-Qur&apos;an dan Sunnah, lalu membawanya pulang ke rumah.
          </span>
        </p>
        <div className="rv mt-10 grid gap-8 md:grid-cols-2" style={{ "--i": 2 } as React.CSSProperties}>
          <p className="max-w-[44ch]">
            Pengajian pekanan di cabang, tahsin selepas subuh, PAUD untuk anak-anak, dan santunan bagi lansia dhuafa berjalan
            dari satu sekretariat di Bandung sampai ke kabupaten di perbatasan.
          </p>
          <p className="max-w-[44ch]">
            Keputusan diambil bersama lewat musyawarah: muktamar, muskernas, muswil dan musda.{" "}
            <Link href="/profil" className="link font-semibold">
              Baca profil lengkap
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Halaman penuh warna abu: delapan bidang garapan. */
export function BidangField({ bidang }: { bidang: BidangGarapan[] }) {
  return (
    <section aria-labelledby="h-bidang" className="frame grid12 gap-y-10 bg-field-grey py-[var(--section)]">
      <div className="side rv">
        <Photo src={foto.dalail.src} alt={foto.dalail.alt} sizes="(min-width: 768px) 35vw, 100vw" className="aspect-[4/5] w-full" position="50% 50%" />
        <p className="mt-3 text-small">Naskah Dala&apos;il al-Khayrat, 1801. Peta Makkah dan Madinah.</p>
      </div>
      <div className="on-axis">
        <h2 id="h-bidang" className="head rv">
          {bidang.length} bidang garapan
        </h2>
        <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {bidang.map((b, i) => (
            <div key={b.nama} className="rv" style={{ "--i": i % 4 } as React.CSSProperties}>
              <dt className="text-lead font-medium leading-tight tracking-[-0.01em]">{b.nama}</dt>
              <dd className="mt-2 text-body leading-normal">{b.uraian}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Tiga foto berjajar, lalu bidang warna jingga dengan ajakan. */
export function JoinStrip() {
  const strip = [
    { ...foto.anakTk, pos: "50% 35%" },
    { ...foto.selasar, pos: "50% 50%" },
    { ...foto.masjidilHaram, pos: "50% 60%" },
  ];
  return (
    <section aria-labelledby="h-gabung">
      <div className="grid grid-cols-3 max-md:grid-cols-2">
        {strip.map((p, i) => (
          <Photo
            key={p.src}
            src={p.src}
            alt={p.alt}
            sizes="(min-width: 768px) 33vw, 50vw"
            position={p.pos}
            className={`h-[40svh] max-md:h-auto ${i === 0 ? "max-md:col-span-2 max-md:aspect-[4/3]" : "max-md:aspect-square"}`}
          />
        ))}
      </div>
      <div className="frame grid12 min-h-[44svh] bg-field-orange py-16 text-ink">
        <div className="col-span-7 max-md:col-span-full">
          <h2 id="h-gabung" className="head rv">
            Datang ke pengajian terdekat
          </h2>
          <p className="rv lead mt-6 max-w-[34ch]" style={{ "--i": 1 } as React.CSSProperties}>
            Mungkin hanya satu gang dari rumah.{" "}
            <Link href="/jenjang#cari" className="bar-link">
              Temukan cabang Persistri
            </Link>
          </p>
          <p className="rv mt-8 max-w-[52ch]" style={{ "--i": 2 } as React.CSSProperties}>
            Kegiatan bertanda “terbuka untuk umum” boleh dihadiri siapa saja. Untuk menjadi anggota, daftar melalui pimpinan
            cabang setempat.
          </p>
        </div>
        <div className="col-span-3 col-start-10 self-end max-md:col-span-full max-md:col-start-1 max-md:mt-10">
          <p className="text-body">Belum ada cabang di kota Anda?</p>
          <a href={kontak.whatsappHref} className="link text-body font-semibold">
            Tanya admin pusat lewat WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/** Kalimat penutup, foto tempat, dan dua tautan. */
export function ContactBand() {
  return (
    <section aria-labelledby="h-kontak" className="frame grid12 gap-y-8 pb-[120px] pt-[160px]">
      <p className="rv lead col-span-6 max-w-[30ch] max-xl:col-span-full">
        Pertanyaan keanggotaan, undangan kajian dan liputan kegiatan: sekretariat siap membantu.
      </p>
      <div className="rv col-span-2 col-start-8 aspect-square w-full max-w-[170px] overflow-hidden bg-field-grey max-xl:col-span-3 max-xl:col-start-1 max-md:w-24">
        <video
          className="photo h-full w-full object-cover"
          src="/img/braga-street.webm"
          poster="/img/braga-street-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Lampu jalan di Jalan Braga, Bandung"
        />
      </div>
      <div className="rv col-span-3 col-start-10 max-xl:col-span-9 max-xl:col-start-4 max-md:col-span-full max-md:col-start-1" style={{ "--i": 1 } as React.CSSProperties}>
        <h2 id="h-kontak" className="text-body font-semibold">
          Ingin bertanya langsung?
        </h2>
        <ul className="mt-5 space-y-2 text-body">
          <li>
            <a className="link" href={`mailto:${kontak.email}`}>
              {kontak.email}
            </a>
          </li>
          <li>
            <a className="link" href={kontak.whatsappHref}>
              WhatsApp {kontak.whatsapp}
            </a>
          </li>
        </ul>
        <p className="mt-5 text-small text-muted">Kota Bandung · dibalas pada hari kerja</p>
      </div>
    </section>
  );
}
