import Link from "next/link";
import { Photo } from "@/components/photo";
import { IconArrow, IconCalendar, IconNews, IconPin, IconUser } from "@/components/icons";
import { foto } from "@/lib/images";
import { angka } from "@/lib/format";
import type { Statistik } from "@/lib/types";

/** Hero ringkas: nama, satu kalimat, dua tombol, satu foto; lalu empat pintasan. */
export function HeroBoard({ stat }: { stat: Statistik }) {
  const pintasan = [
    { href: "/berita", label: "Baca berita", uraian: "Kabar terbaru jam'iyyah", Icon: IconNews, cls: "bg-surface" },
    { href: "/kegiatan", label: "Agenda kegiatan", uraian: "Kajian, tahsin, pelatihan", Icon: IconCalendar, cls: "bg-surface" },
    { href: "/jenjang#cari", label: "Cari cabang", uraian: `${stat.cabang} cabang di Indonesia`, Icon: IconPin, cls: "bg-accent" },
    { href: "/masuk", label: "Masuk anggota", uraian: "Data & iuran anggota", Icon: IconUser, cls: "on-dark bg-field-green text-white" },
  ];

  return (
    <section aria-labelledby="judul" className="wrap pt-4">
      <div className="grid overflow-hidden rounded-[var(--radius)] bg-surface md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
          <h1 id="judul" className="display">
            Persistri
            <span className="mt-2 block text-lead tracking-normal text-field-green">
              Persatuan Islam Istri
            </span>
          </h1>
          <p className="max-w-[44ch]">
            Gerakan dakwah muslimah Persatuan Islam sejak 1936. Kami membina{" "}
            <strong className="num">{angka(stat.anggota)}</strong> anggota lewat pengajian, tahsin, PAUD, dan kegiatan sosial di{" "}
            <strong className="num">{stat.wilayah}</strong> provinsi.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/jenjang#cari" className="btn">
              <IconPin className="size-5" /> Cari cabang terdekat
            </Link>
            <Link href="/kegiatan" className="btn btn-ghost bg-white">
              Lihat kegiatan <IconArrow className="size-5" />
            </Link>
          </div>
        </div>
        <div className="shutter relative min-h-[240px] md:min-h-[380px]">
          <Photo
            src={foto.majelisTaklim.src}
            alt={foto.majelisTaklim.alt}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="absolute! inset-0"
            position="50% 60%"
          />
        </div>
      </div>

      <nav aria-label="Pintasan" className="mt-3">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {pintasan.map(({ href, label, uraian, Icon, cls }, i) => (
            <li key={href} className="rv" style={{ "--i": i } as React.CSSProperties}>
              <Link href={href} className={`lift flex h-full gap-3 rounded-[var(--radius)] p-4 max-sm:flex-col sm:items-center sm:p-5 ${cls}`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/70 text-ink">
                  <Icon />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold leading-tight">{label}</span>
                  <span className="mt-0.5 block small opacity-85">{uraian}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
