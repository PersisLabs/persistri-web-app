import type { Metadata } from "next";
import Link from "next/link";
import { Masthead } from "@/components/masthead";
import { BeritaIndex } from "@/components/berita-index";
import { getBerita } from "@/lib/api";
import { angka, tanggal } from "@/lib/format";
import { foto } from "@/lib/images";

export const metadata: Metadata = {
  title: "Berita",
  description: "Kabar Persistri dari pimpinan pusat, wilayah, daerah dan cabang.",
};

export default async function BeritaPage() {
  const berita = await getBerita();
  const tgl = Object.fromEntries(berita.map((b) => [b.slug, tanggal(b.tanggal)]));
  const populer = [...berita].sort((a, b) => b.dibaca - a.dibaca).slice(0, 5);

  return (
    <>
      <Masthead
        judul="Berita"
        pengantar={
          <p>Kabar musyawarah, kajian, PAUD dan kegiatan sosial dari seluruh jenjang. Ditulis oleh tim Kominfo dan kontributor wilayah.</p>
        }
        gambar={[
          { ...foto.selasar, pos: "50% 50%" },
          { ...foto.majelisTaklim, pos: "50% 55%" },
          { ...foto.gedungSate, pos: "50% 40%" },
          { ...foto.anakTk, pos: "50% 35%" },
        ]}
        catatan={<p>Terbit terakhir {tgl[berita[0].slug]}</p>}
      />

      <BeritaIndex items={berita} tanggal={tgl} />

      <section aria-labelledby="h-populer" className="wrap pb-[var(--section)]">
        <div className="rounded-[var(--radius)] bg-field-green p-6 text-white on-dark sm:p-8">
          <h2 id="h-populer" className="head">
            Paling banyak dibaca
          </h2>
          <ol className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {populer.map((b, i) => (
              <li key={b.slug} className="rv flex gap-4" style={{ "--i": i } as React.CSSProperties}>
                <span className="num w-16 shrink-0 font-serif text-[1.5rem] font-semibold leading-tight">{angka(b.dibaca)}</span>
                <span>
                  <Link href={`/berita/${b.slug}`} className="font-semibold underline-offset-4 hover:underline">
                    {b.judul}
                  </Link>
                  <span className="block small text-white/80">kali dibaca · {tgl[b.slug]}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
