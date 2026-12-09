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

      <section aria-labelledby="h-populer" className="on-dark frame grid12 gap-y-10 bg-ink py-[var(--section)] text-white">
        <h2 id="h-populer" className="head side">
          Terpopuler
        </h2>
        <ol className="on-axis space-y-14">
          {populer.map((b, i) => (
            <li key={b.slug} className="rv grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] items-baseline gap-6 max-md:grid-cols-1 max-md:gap-1" style={{ "--i": i } as React.CSSProperties}>
              <p className="num text-right text-head font-medium leading-none tracking-[-0.03em] max-md:text-left">
                {angka(b.dibaca)}
              </p>
              <p className="text-body leading-snug">
                <Link href={`/berita/${b.slug}`} className="link">
                  {b.judul}
                </Link>
                <span className="mt-1 block text-small text-[#c9ccc8]">kali dibaca · {tgl[b.slug]}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
