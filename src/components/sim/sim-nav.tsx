"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconHome, IconLogout, IconPlus, IconUsers, IconWallet } from "@/components/icons";

const nav = [
  { href: "/sim", label: "Ringkasan", pendek: "Ringkasan", Icon: IconHome },
  { href: "/sim/anggota", label: "Data anggota", pendek: "Anggota", Icon: IconUsers },
  { href: "/sim/iuran", label: "Iuran bulanan", pendek: "Iuran", Icon: IconWallet },
  { href: "/sim/anggota/baru", label: "Tambah anggota", pendek: "Tambah", Icon: IconPlus },
] as const;

function useAktif() {
  const p = usePathname();
  return (href: string) => {
    if (href === "/sim") return p === "/sim";
    if (href === "/sim/anggota") return p.startsWith("/sim/anggota") && p !== "/sim/anggota/baru";
    return p === href;
  };
}

/** Sidebar (desktop): di atas warna dasar halaman, baris aktif hijau pucat. */
export function SimSidebar({ cakupan, wilayah }: { cakupan: string; wilayah: string }) {
  const aktif = useAktif();
  return (
    <aside className="sticky top-0 hidden h-svh w-[248px] shrink-0 flex-col px-3 py-6 lg:flex">
      <Link href="/sim" className="flex items-center gap-2.5 px-3">
        <span className="grid size-9 place-items-center rounded-full bg-field-green font-serif text-[1.125rem] font-semibold text-white">
          P
        </span>
        <span className="leading-tight">
          <span className="block font-bold">SIM Persistri</span>
          <span className="block text-[0.8125rem] text-muted">
            {cakupan} · {wilayah}
          </span>
        </span>
      </Link>

      <nav aria-label="Menu SIM" className="mt-8">
        <ul className="space-y-1">
          {nav.map(({ href, label, Icon }) => {
            const on = aktif(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-[10px] px-3 font-semibold transition-colors ${
                    on ? "bg-[var(--tint-100)] text-[#0b3d27]" : "text-ink hover:bg-[var(--tint-50)]"
                  }`}
                >
                  <Icon className={`size-5 ${on ? "text-field-green" : "text-muted"}`} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-1 px-0">
        <Link href="/" className="flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-muted hover:bg-[var(--tint-50)]">
          <IconHome className="size-5" /> Ke situs Persistri
        </Link>
        <Link href="/masuk" className="flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-muted hover:bg-[var(--tint-50)]">
          <IconLogout className="size-5" /> Keluar
        </Link>
      </div>
    </aside>
  );
}

/** Ponsel: bilah atas dengan nama layar dan bilah bawah empat tujuan berlabel. */
export function SimTopBar({ cakupan }: { cakupan: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-[var(--sim-border)] bg-[var(--sim-ground)] px-4 lg:hidden">
      <span className="grid size-8 place-items-center rounded-full bg-field-green font-serif font-semibold text-white">P</span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block font-bold">SIM Persistri</span>
        <span className="block truncate text-[0.8125rem] text-muted">{cakupan}</span>
      </span>
      <Link href="/masuk" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold text-muted hover:bg-[var(--tint-50)]">
        <IconLogout className="size-5" /> Keluar
      </Link>
    </header>
  );
}

export function SimBottomNav() {
  const aktif = useAktif();
  return (
    <nav aria-label="Menu SIM" className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--sim-border)] bg-white lg:hidden">
      <ul className="grid grid-cols-4">
        {nav.map(({ href, pendek, Icon }) => {
          const on = aktif(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[0.8125rem] font-semibold ${
                  on ? "text-field-green" : "text-muted"
                }`}
              >
                <span className={`grid h-7 w-12 place-items-center rounded-full ${on ? "bg-[var(--tint-100)]" : ""}`}>
                  <Icon className="size-5" />
                </span>
                {pendek}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
