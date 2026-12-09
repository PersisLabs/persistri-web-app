"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Berita, KategoriBerita } from "@/lib/types";

const KATEGORI: KategoriBerita[] = ["Jamiyyah", "Event", "News", "PAUD", "Hobi"];

/** Daftar berita dengan saringan kategori. */
export function BeritaIndex({ items, tanggal }: { items: Berita[]; tanggal: Record<string, string> }) {
  const [kat, setKat] = useState<KategoriBerita | "Semua">("Semua");
  const list = kat === "Semua" ? items : items.filter((b) => b.kategori === kat);
  const hitung = (k: KategoriBerita) => items.filter((b) => b.kategori === k).length;

  return (
    <section aria-labelledby="h-daftar" className="frame pb-[var(--section)]">
      <div className="grid12 gap-y-4">
        <h2 id="h-daftar" className="side text-lead font-medium tracking-[-0.015em]">
          Semua kabar
        </h2>
        <ul className="on-axis flex flex-wrap gap-2" aria-label="Saring kategori">
          {(["Semua", ...KATEGORI] as const).map((k) => {
            const aktif = kat === k;
            return (
              <li key={k}>
                <button
                  type="button"
                  aria-pressed={aktif}
                  onClick={() => setKat(k)}
                  className={`px-4 py-2 text-body transition-colors ${
                    aktif ? "bg-ink font-semibold text-white" : "bg-surface hover:bg-field-grey"
                  }`}
                >
                  {k} <span className="num">{k === "Semua" ? items.length : hitung(k)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <ol className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:block lg:space-y-16">
        {list.map((b) => (
          <li key={b.slug} className="rv grid12 group gap-y-4">
            <Link href={`/berita/${b.slug}`} className="zoom side relative block aspect-[4/3] overflow-hidden bg-field-grey" tabIndex={-1} aria-hidden>
              <Image src={b.gambar} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="photo object-cover" />
            </Link>
            <article className="on-axis">
              <h3 className="max-w-[26ch] text-lead font-medium leading-[1.12] tracking-[-0.015em]">
                <Link href={`/berita/${b.slug}`} className="decoration-2 underline-offset-4 group-hover:underline">
                  {b.judul}
                </Link>
              </h3>
              <p className="mt-4 max-w-[60ch]">{b.ringkasan}</p>
              <p className="mt-4 text-small">
                <span className="font-semibold">{b.kategori}</span> · <time dateTime={b.tanggal}>{tanggal[b.slug]}</time> · {b.penulis}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
