import type { Metadata } from "next";
import { Literata } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealObserver } from "@/components/reveal-observer";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Persistri — Persatuan Islam Istri",
    template: "%s · Persistri",
  },
  description:
    "Persatuan Islam Istri (Persistri): gerakan dakwah muslimah Persatuan Islam. Berita, agenda kegiatan, dan jaringan pimpinan wilayah, daerah dan cabang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${literata.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Animasi masuk hanya aktif bila JavaScript berjalan; tanpa JS konten tetap tampil. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-svh flex flex-col">
        <a
          href="#isi"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2"
        >
          Lompat ke isi
        </a>
        <SiteHeader />
        <main id="isi" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
