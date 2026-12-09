import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Literata, Plus_Jakarta_Sans } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Persistri — Persatuan Islam Istri",
    template: "%s · Persistri",
  },
  description:
    "Persatuan Islam Istri (Persistri): gerakan dakwah muslimah Persatuan Islam. Berita, agenda kegiatan, jaringan cabang, dan sistem data anggota.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${literata.variable} ${jakarta.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Animasi masuk hanya aktif bila JavaScript berjalan; tanpa JS konten tetap tampil. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-svh flex-col">
        {children}
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
