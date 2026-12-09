import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBerita, getBeritaBySlug } from "@/lib/api";
import { tanggal } from "@/lib/format";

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
    <article>
      <div className="shutter relative mx-[var(--gap)] mt-[var(--gap)] h-[48svh] min-h-[300px] overflow-hidden bg-field-grey">
        <Image src={b.gambar} alt="" fill priority sizes="100vw" className="photo object-cover" />
      </div>

      <header className="frame grid12 gap-y-6 pt-10">
        <dl className="rv side self-end max-lg:order-last max-lg:col-span-full space-y-3 text-small max-md:order-last max-md:flex max-md:gap-6 max-md:space-y-0">
          <div>
            <dt className="font-semibold">Kategori</dt>
            <dd>
              <Link className="link" href="/berita">
                {b.kategori}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Terbit</dt>
            <dd>
              <time dateTime={b.tanggal}>{tanggal(b.tanggal)}</time>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Penulis</dt>
            <dd>{b.penulis}</dd>
          </div>
        </dl>
        <div className="on-axis lg:col-start-6 max-lg:col-span-full">
          <h1 className="rv text-head font-medium max-md:text-[1.875rem] leading-[1.06] tracking-[-0.025em]">{b.judul}</h1>
          <p className="rv lead mt-6 max-w-[40ch]" style={{ "--i": 1 } as React.CSSProperties}>
            {b.ringkasan}
          </p>
        </div>
      </header>

      <div className="frame grid12 pb-[var(--section)] pt-12">
        <div className="on-axis max-w-[38rem] space-y-6 text-body leading-[1.7]">
          {b.isi.map((p, i) => (
            <p key={i} className="rv">
              {p}
            </p>
          ))}
          <p className="pt-6 text-body text-muted">Isi berita ini adalah contoh tampilan dan akan diganti data dari server.</p>
        </div>
      </div>

      <section aria-labelledby="h-lain" className="frame bg-surface py-[calc(var(--section)*0.7)]">
        <h2 id="h-lain" className="rv head">
          Berita lainnya
        </h2>
        <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {lainnya.map((x) => (
            <li key={x.slug} className="rv group">
              <Link href={`/berita/${x.slug}`} className="block">
                <span className="zoom relative block aspect-[4/3] overflow-hidden bg-field-grey">
                  <Image src={x.gambar} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="photo object-cover" />
                </span>
                <span className="mt-4 block text-lead font-medium leading-[1.2] decoration-2 underline-offset-4 group-hover:underline">
                  {x.judul}
                </span>
                <span className="mt-2 block text-small">{tanggal(x.tanggal)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
