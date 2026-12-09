"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconClose, IconMenu, IconUser } from "@/components/icons";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/berita", label: "Berita" },
  { href: "/kegiatan", label: "Kegiatan" },
  { href: "/jenjang", label: "Cari Cabang" },
  { href: "/profil", label: "Profil" },
  { href: "/kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const aktif = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="wrap flex h-16 items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Persistri, ke beranda">
          <span className="grid size-10 place-items-center rounded-full bg-field-green font-serif text-[1.25rem] font-semibold text-white">
            P
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[1.25rem] font-semibold">Persistri</span>
            <span className="block text-[0.8125rem] text-muted max-sm:hidden">Persatuan Islam Istri</span>
          </span>
        </Link>

        <nav aria-label="Menu utama" className="ml-auto hidden lg:block">
          <ul className="flex gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={aktif(n.href) ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-3.5 font-semibold transition-colors hover:bg-surface ${
                    aktif(n.href) ? "bg-surface text-field-green" : ""
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/masuk" className="btn btn-dark ml-auto min-h-11 py-2 max-sm:px-4 lg:ml-0">
          <IconUser className="size-5" />
          <span>
            Masuk<span className="max-sm:hidden"> Anggota</span>
          </span>
        </Link>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full bg-surface lg:hidden"
          aria-expanded={open}
          aria-controls="menu-ponsel"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {open && (
        <nav id="menu-ponsel" aria-label="Menu utama" className="wrap pb-4 lg:hidden">
          <ul className="grid gap-1 rounded-[var(--radius)] bg-surface p-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={aktif(n.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-[10px] px-4 text-lead font-semibold ${
                    aktif(n.href) ? "bg-white text-field-green" : ""
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
