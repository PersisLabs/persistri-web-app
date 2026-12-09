import type { Metadata } from "next";
import Image from "next/image";
import credits from "../../../public/img/credits.json";

export const metadata: Metadata = {
  title: "Kredit foto",
  description: "Sumber dan lisensi foto yang dipakai di situs ini.",
};

export default function KreditPage() {
  return (
    <section aria-labelledby="judul" className="frame grid12 gap-y-10 pb-[var(--section)] pt-[calc(var(--section)*0.6)]">
      <h1 id="judul" className="display rv col-span-full max-md:text-[16vw]">
        Kredit
      </h1>
      <div className="side">
        <p className="rv lead">Foto dan video</p>
        <p className="rv mt-6 max-w-[34ch]" style={{ "--i": 1 } as React.CSSProperties}>
          Foto suasana di situs ini berasal dari koleksi berlisensi terbuka dan ditampilkan hitam-putih. Foto-foto ini bukan
          dokumentasi kegiatan Persistri.
        </p>
      </div>
      <ul className="on-axis grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {credits.map((c, i) => (
          <li key={c.file} className="rv" style={{ "--i": i % 4 } as React.CSSProperties}>
            <span className="relative block aspect-[4/3] overflow-hidden bg-field-grey">
              <Image
                src={c.file.replace(/^public/, "").replace(/\.webm$/, "-poster.jpg")}
                alt=""
                fill
                sizes="(min-width: 640px) 28vw, 100vw"
                className="photo object-cover"
              />
            </span>
            <p className="mt-3 text-body font-medium leading-snug">{c.title}</p>
            <p className="text-body">
              {c.creator}, {c.license} ·{" "}
              <a className="link" href={c.page} target="_blank" rel="noopener noreferrer">
                {c.via}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
