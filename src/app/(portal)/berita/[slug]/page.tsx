import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBerita, getBeritaBySlug } from "@/lib/api";
import { tanggal } from "@/lib/format";
import { IconBack } from "@/components/icons";

export async function generateStaticParams() {
  const berita = await getBerita();
  return berita.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/berita/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const b = await getBeritaBySlug(slug);
  return b ? { title: b.judul, description: b.ringkasan } : { title: "Berita tidak ditemukan" };
}

export default async function DetailBerita({ params }: PageProps<"/berita/[slug]">) {
  const { slug } = await params;
  const [b, semua] = await Promise.all([getBeritaBySlug(slug), getBerita()]);
  if (!b) notFound();

  const lain = semua.filter((x) => x.slug !== b.slug && x.kategori === b.kategori).slice(0, 3);
  const lainnya = lain.length ? lain : semua.filter((x) => x.slug !== b.slug).slice(0, 3);

  return (
    <>
      <article className="wrap max-w-[800px] pt-6">
        <h1 className="head rv mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">{b.judul}</h1>
        <p className="rv mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted" style={{ "--i": 1 } as React.CSSProperties}>
          <span className="badge bg-surface text-field-green">{b.kategori}</span>
          <time dateTime={b.tanggal}>{tanggal(b.tanggal)}</time> · {b.penulis}
        </p>
        <p className="rv lead mt-3" style={{ "--i": 2 } as React.CSSProperties}>
          {b.ringkasan}
        </p>
        <div className="shutter relative mt-6 aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-field-grey">
          <Image src={b.gambar} alt="" fill priority sizes="(min-width: 800px) 760px, 100vw" className="photo object-cover" />
        </div>
        <div className="mt-8 space-y-5 text-[1.125rem] leading-[1.75]">
          {b.isi.map((p, i) => (
            <p key={i} className="rv">
              {p}
            </p>
          ))}
          <p className="rounded-[var(--radius)] bg-warn-bg p-4 small">
            Isi berita ini adalah contoh tampilan dan akan diganti data dari server.
          </p>
        </div>
        <Link href="/berita" className="btn btn-ghost mt-8">
          <IconBack className="size-5" /> Kembali ke semua berita
        </Link>
      </article>

      <section aria-labelledby="h-lain" className="wrap py-[var(--section)]">
        <h2 id="h-lain" className="rv head">
          Berita lainnya
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {lainnya.map((x) => (
            <li key={x.slug} className="rv">
              <Link href={`/berita/${x.slug}`} className="group lift zoom block h-full overflow-hidden rounded-[var(--radius)] bg-surface">
                <span className="relative block aspect-[16/10] overflow-hidden bg-field-grey">
                  <Image src={x.gambar} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="photo object-cover" />
                </span>
                <span className="block p-5">
                  <span className="small text-muted">{tanggal(x.tanggal)}</span>
                  <span className="title mt-1 block group-hover:underline">{x.judul}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
