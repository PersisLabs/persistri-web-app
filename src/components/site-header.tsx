"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/berita", label: "Berita" },
  { href: "/kegiatan", label: "Kegiatan" },
  { href: "/jenjang", label: "Jenjang" },
  { href: "/profil", label: "Profil" },
  { href: "/kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const aktif = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="p-[var(--gap)] pb-0">
      <div className="flex h-[60px] gap-[var(--gap)]">
        <Link
          href="/"
          className="flex w-[9.5rem] shrink-0 items-center bg-ink px-5 max-lg:w-auto text-body font-semibold tracking-[-0.02em] text-white transition-colors hover:bg-field-green"
          aria-label="Persistri, ke beranda"
        >
          Persistri
        </Link>

        <nav aria-label="Menu utama" className="hidden flex-1 items-center bg-surface lg:flex">
          <ul className="flex w-full justify-end gap-6 pr-6 xl:justify-start xl:pl-[calc(50vw-var(--gap)*2-9.5rem)] xl:pr-0">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={aktif(n.href) ? "page" : undefined}
                  className={`underline-offset-[6px] transition-[text-decoration-thickness] hover:underline hover:decoration-2 ${
                    aktif(n.href) ? "font-semibold underline decoration-[3px]" : ""
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/jenjang#cari"
          className="hidden shrink-0 items-center bg-accent px-6 font-semibold text-accent-ink transition-colors hover:bg-[#8ff281] lg:flex"
        >
          Cari cabang terdekat
        </Link>

        <button
          type="button"
          className="flex flex-1 items-center justify-end bg-surface px-5 font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="menu-ponsel"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="menu-ponsel" aria-label="Menu utama" className="mt-[var(--gap)] bg-ink text-white lg:hidden">
          <ul className="flex flex-col p-5 text-lead">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={aktif(n.href) ? "page" : undefined}
                  className="block py-2"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="mt-4">
              <Link href="/jenjang#cari" onClick={() => setOpen(false)} className="btn">
                Cari cabang terdekat
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
