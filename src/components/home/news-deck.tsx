"use client";

import Link from "next/link";
import { useState } from "react";
import type { Berita } from "@/lib/types";

const tones = ["var(--deck-1)", "var(--deck-2)", "var(--deck-3)"];

/**
 * Deret kartu berita yang terlipat menjadi punggung buku.
 * Kartu aktif terbuka lebar; yang lain menyempit menjadi punggung 120px.
 * Di ponsel kartu ditumpuk penuh.
 */
export function NewsDeck({
  items,
  total,
  tanggal,
}: {
  items: Berita[];
  total: number;
  /** Tanggal yang sudah diformat di server, sejajar dengan items. */
  tanggal: string[];
}) {
  const [aktif, setAktif] = useState(0);

  return (
    <section aria-labelledby="h-berita" className="frame py-[var(--section)]">
      <div className="flex items-end justify-between gap-6">
        <h2 id="h-berita" className="head rv">
          Kabar terbaru
        </h2>
        <p className="rv hidden gap-2 lg:flex" style={{ "--i": 1 } as React.CSSProperties}>
          <button
            type="button"
            className="bg-surface px-4 py-2 font-semibold transition-colors hover:bg-field-grey disabled:text-muted disabled:hover:bg-surface"
            onClick={() => setAktif((a) => Math.max(0, a - 1))}
            disabled={aktif === 0}
            aria-label="Berita sebelumnya"
          >
            ←
          </button>
          <button
            type="button"
            className="bg-surface px-4 py-2 font-semibold transition-colors hover:bg-field-grey disabled:text-muted disabled:hover:bg-surface"
            onClick={() => setAktif((a) => Math.min(items.length - 1, a + 1))}
            disabled={aktif === items.length - 1}
            aria-label="Berita berikutnya"
          >
            →
          </button>
        </p>
      </div>

      {/* Desktop: punggung buku */}
      <ol className="rv mt-12 hidden h-[380px] gap-0 lg:flex" style={{ "--i": 2 } as React.CSSProperties}>
        {items.map((b, i) => {
          const open = i === aktif;
          return (
            <li
              key={b.slug}
              className="relative overflow-hidden transition-[flex-basis] duration-700 ease-[var(--ease-out)]"
              style={{
                background: tones[i % 3],
                flex: open ? "1 1 620px" : "0 0 120px",
              }}
            >
              {open ? (
                <article className="flex h-full min-w-[520px] flex-col p-8">
                  <h3 className="max-w-[24ch] text-lead font-medium leading-[1.1] tracking-[-0.015em]">
                    <Link href={`/berita/${b.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
                      {b.judul}
                    </Link>
                  </h3>
                  <p className="mt-4 line-clamp-3 max-w-[52ch] leading-normal">{b.ringkasan}</p>
                  <p className="mt-auto flex justify-between">
                    <span>
                      <time dateTime={b.tanggal}>{tanggal[i]}</time> · {b.kategori}
                    </span>
                    <Link href={`/berita/${b.slug}`} className="link font-semibold">
                      Baca berita
                    </Link>
                  </p>
                </article>
              ) : (
                <button
                  type="button"
                  onClick={() => setAktif(i)}
                  className="group flex h-full w-full flex-col items-start p-5 text-left transition-colors hover:bg-black/5"
                  aria-label={`Buka berita: ${b.judul}`}
                >
                  <span className="small">{tanggal[i].split(" ").slice(0, 2).join(" ")}</span>
                  <span
                    aria-hidden
                    className="mt-4 whitespace-nowrap text-lead font-medium leading-[1.1] tracking-[-0.015em] [writing-mode:vertical-rl] self-start"
                  >
                    {b.judul.split(" ").slice(0, 4).join(" ")}
                  </span>
                </button>
              )}
            </li>
          );
        })}
      </ol>

      {/* Ponsel: tumpukan */}
      <ol className="mt-8 grid gap-3 md:grid-cols-2 lg:hidden">
        {items.map((b, i) => (
          <li key={b.slug} className="p-6" style={{ background: tones[i % 3] }}>
            <h3 className="text-lead font-medium leading-[1.15]">
              <Link href={`/berita/${b.slug}`}>{b.judul}</Link>
            </h3>
            <p className="mt-3 leading-normal">{b.ringkasan}</p>
            <p className="mt-5 flex justify-between small">
              <span>
                <time dateTime={b.tanggal}>{tanggal[i]}</time> · {b.kategori}
              </span>
              <Link href={`/berita/${b.slug}`} className="link font-semibold">
                Baca
              </Link>
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-12">
        {total} berita dari pusat sampai cabang.{" "}
        <Link href="/berita" className="link font-semibold">
          Semua berita
        </Link>
      </p>
    </section>
  );
}
