import type { Metadata } from "next";
import { SimBottomNav, SimSidebar, SimTopBar } from "@/components/sim/sim-nav";
import { getCakupanSim } from "@/lib/api";

export const metadata: Metadata = {
  title: { default: "SIM Anggota", template: "%s · SIM Persistri" },
  robots: { index: false, follow: false },
};

export default async function SimLayout({ children }: LayoutProps<"/sim">) {
  const c = await getCakupanSim();
  return (
    <div className="sim flex min-h-svh flex-1">
      <SimSidebar cakupan={c.nama} wilayah={c.wilayah} />
      <div className="flex min-w-0 flex-1 flex-col">
        <SimTopBar cakupan={`${c.nama} · ${c.wilayah}`} />
        <div role="note" className="bg-warn-bg px-4 py-2 text-[0.875rem] lg:px-8">
          Mode contoh: data anggota fiktif dan belum tersimpan ke server.
        </div>
        <main id="isi" className="flex-1 px-4 pb-28 pt-6 lg:px-8 lg:pb-12 lg:pt-8">
          {children}
        </main>
      </div>
      <SimBottomNav />
    </div>
  );
}
