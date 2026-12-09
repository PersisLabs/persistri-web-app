import Link from "next/link";
import { Photo } from "@/components/photo";
import { foto } from "@/lib/images";
import { angka } from "@/lib/format";
import type { Statistik } from "@/lib/types";

/** Papan dua-kali-dua: nama, dua foto, dan dua pernyataan. */
export function HeroBoard({ stat }: { stat: Statistik }) {
  return (
    <section
      aria-labelledby="judul"
      className="grid gap-[var(--gap)] p-[var(--gap)] md:h-[calc(100svh-60px-var(--gap))] md:min-h-[620px] md:grid-cols-2 md:grid-rows-2"
    >
      <div className="flex flex-col justify-end bg-surface p-6 max-md:min-h-[34svh]">
        <h1 id="judul" className="display max-md:text-[21vw]">
          Persistri
          <span className="lead mt-4 block tracking-[-0.01em] text-muted">Persatuan Islam Istri</span>
        </h1>
      </div>

      <div className="shutter relative max-md:aspect-[4/3]">
        <Photo
          src={foto.majelisTaklim.src}
          alt={foto.majelisTaklim.alt}
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-full w-full"
          imgClassName="drift"
          position="50% 60%"
        />
      </div>

      <Photo
        src={foto.masjidRaya.src}
        alt={foto.masjidRaya.alt}
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="h-full w-full max-md:hidden"
        position="50% 70%"
      />

      <div className="grid grid-cols-2 gap-[var(--gap)] max-md:grid-cols-1">
        <p className="on-dark bg-field-green p-6 text-[var(--field-green-ink)] lead max-md:p-5">
          Dakwah muslimah Persis sejak 1936, <span className="num">{angka(stat.anggota)}</span> anggota.
        </p>
        <Link
          href="/jenjang#cari"
          className="group flex flex-col justify-between bg-accent p-6 text-accent-ink transition-colors hover:bg-[#8ff281] max-md:min-h-[140px] max-md:gap-6 max-md:p-5"
        >
          <span className="lead">
            <span className="num">{stat.cabang}</span> cabang di <span className="num">{stat.wilayah}</span> provinsi
          </span>
          <span className="font-semibold underline decoration-2 underline-offset-4 transition-[text-underline-offset] group-hover:underline-offset-8">
            Cari yang terdekat
          </span>
        </Link>
      </div>
    </section>
  );
}
