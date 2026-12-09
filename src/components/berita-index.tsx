"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Berita, KategoriBerita } from "@/lib/types";

const KATEGORI: KategoriBerita[] = ["Jamiyyah", "Event", "News", "PAUD", "Hobi"];

/** Daftar berita ringkas dengan saringan kategori. */
export function BeritaIndex({ items, tanggal }: { items: Berita[]; tanggal: Record<string, string> }) {
  const [kat, setKat] = useState<KategoriBerita | "Semua">("Semua");
  const list = kat === "Semua" ? items : items.filter((b) => b.kategori === kat);
  const hitung = (k: KategoriBerita) => items.filter((b) => b.kategori === k).length;

  return (
    <section aria-labelledby="h-daftar" className="wrap py-[var(--section)]">
      <h2 id="h-daftar" className="head">
        Semua kabar
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Saring kategori">
        {(["Semua", ...KATEGORI] as const).map((k) => (
          <li key={k}>
            <button type="button" aria-pressed={kat === k} onClick={() => setKat(k)} className="chip">
              {k} <span className="num ml-1.5 opacity-75">{k === "Semua" ? items.length : hitung(k)}</span>
            </button>
          </li>
        ))}
      </ul>

      <ol className="mt-6 grid gap-3 md:grid-cols-2">
        {list.map((b, i) => (
          <li key={b.slug} className="rv" style={{ "--i": Math.min(i, 5) } as React.CSSProperties}>
            <Link
              href={`/berita/${b.slug}`}
              className="group zoom flex h-full gap-4 overflow-hidden rounded-[var(--radius)] bg-surface p-3"
            >
              <span className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-[10px] bg-field-grey sm:w-32">
                <Image src={b.gambar} alt="" fill sizes="128px" className="photo object-cover" />
              </span>
              <span className="min-w-0 py-1">
                <span className="small text-muted">
                  <time dateTime={b.tanggal}>{tanggal[b.slug]}</time> ·{" "}
                  <span className="font-semibold text-field-green">{b.kategori}</span>
                </span>
                <span className="mt-0.5 block font-bold leading-snug group-hover:underline">{b.judul}</span>
                <span className="mt-1 line-clamp-2 block text-muted">{b.ringkasan}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
