import Link from "next/link";
import { kontak } from "@/lib/api";
import { IconChat, IconPhone } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="on-dark mt-auto bg-field-green text-[var(--field-green-ink)]">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-serif text-[1.5rem] font-semibold">Persistri</p>
          <p className="mt-1">Persatuan Islam Istri, badan otonom Persatuan Islam.</p>
          <p className="mt-4 text-white/85">
            Sekretariat Pimpinan Pusat
            <br />
            {kontak.alamat}
          </p>
        </div>

        <div>
          <h2 className="font-bold">Hubungi kami</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" href={kontak.teleponHref}>
                <IconPhone className="size-5" /> {kontak.telepon}
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" href={kontak.whatsappHref}>
                <IconChat className="size-5" /> WhatsApp {kontak.whatsapp}
              </a>
            </li>
          </ul>
          <p className="mt-2 small text-white/85">{kontak.jam}</p>
        </div>

        <div>
          <h2 className="font-bold">Tautan</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
            {[
              ["/berita", "Berita"],
              ["/kegiatan", "Kegiatan"],
              ["/jenjang", "Cari Cabang"],
              ["/profil", "Profil"],
              ["/kontak", "Kontak"],
              ["/masuk", "Masuk Anggota"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link className="inline-flex min-h-10 items-center hover:underline" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-x-4">
            {kontak.sosial.map((s) => (
              <li key={s.nama}>
                <a className="inline-flex min-h-10 items-center underline" href={s.href} rel="noopener noreferrer" target="_blank">
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 py-5 small text-white/85">
        <p>© 2026 PP Persistri, Bandung</p>
        <p>
          Foto suasana: Wikimedia Commons ·{" "}
          <Link className="underline" href="/kredit">
            Kredit foto
          </Link>
        </p>
      </div>
    </footer>
  );
}
