import Link from "next/link";
import { Masthead } from "@/components/masthead";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { foto } from "@/lib/images";

const saran = [
  {
    href: "/berita",
    judul: "Berita",
    uraian: "Kabar musyawarah, kajian dan PAUD dari seluruh jenjang.",
  },
  {
    href: "/kegiatan",
    judul: "Kegiatan",
    uraian: "Agenda tahsin, halaqoh, pelatihan dan musyawarah.",
  },
  {
    href: "/jenjang",
    judul: "Cari cabang",
    uraian: "Temukan pimpinan daerah dan cabang terdekat dari rumah.",
  },
  {
    href: "/kontak",
    judul: "Kontak",
    uraian: "Alamat, telepon dan WhatsApp sekretariat pusat di Bandung.",
  },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="isi" className="flex-1">
        <Masthead
          judul="Tersesat?"
          pengantar={
            <>
              <p>
                Halaman yang Anda cari tidak ditemukan. Mungkin beritanya sudah
                dipindah atau alamatnya salah ketik.
              </p>
              <p className="mt-5 flex flex-wrap gap-6">
                <Link href="/" className="btn">
                  Ke beranda
                </Link>
                <Link href="/berita" className="link self-center font-semibold">
                  Daftar berita
                </Link>
              </p>
            </>
          }
          gambar={[
            { ...foto.braga, pos: "50% 60%" },
            { ...foto.homann, pos: "50% 50%" },
            { ...foto.gedungSate, pos: "50% 45%" },
            { ...foto.selasar, pos: "50% 50%" },
          ]}
          catatan={<p>Kode galat 404</p>}
        />
        <section
          aria-labelledby="h-saran"
          className="wrap grid12 gap-y-6 py-[var(--section)]"
        >
          <h2 id="h-saran" className="rv side head">
            Mungkin Anda mencari
          </h2>
          <ul className="on-axis grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {saran.map((s, i) => (
              <li
                key={s.href}
                className="rv"
                style={{ "--i": i } as React.CSSProperties}
              >
                <Link href={s.href} className="link text-lead font-medium">
                  {s.judul}
                </Link>
                <p className="mt-2 max-w-[40ch]">{s.uraian}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
