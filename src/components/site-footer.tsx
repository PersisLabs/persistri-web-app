import Link from "next/link";
import { kontak } from "@/lib/api";

export function SiteFooter() {
  return (
    <footer className="on-dark frame flex flex-col lg:min-h-[85svh] bg-field-green pb-6 pt-10 text-[var(--field-green-ink)]">
      <div className="grid12 gap-y-4">
        <p className="col-span-3 max-lg:col-span-full">
          <span className="block font-semibold">Persistri</span>
          Persatuan Islam Istri, badan otonom Persatuan Islam.
        </p>
        <p className="col-span-4 max-lg:col-span-full">
          Sekretariat Pimpinan Pusat
          <br />
          {kontak.alamat}
        </p>
        <p className="col-span-3 max-lg:col-span-full">
          {kontak.jam}
          <br />
          WhatsApp{" "}
          <a className="link" href={kontak.whatsappHref}>
            {kontak.whatsapp}
          </a>
        </p>
        <p className="col-span-2 text-right max-lg:col-span-full max-lg:text-left">
          <a className="link" href="#isi">
            Kembali ke atas
          </a>
        </p>
      </div>

      <div className="mt-auto pt-20">
        <h2 className="sr-only">Telepon sekretariat</h2>
        <a
          href={kontak.teleponHref}
          className="num block font-medium leading-[0.95] tracking-[-0.045em] transition-colors hover:text-accent text-[clamp(3rem,11.5vw,12.5rem)] max-md:text-[12vw]"
        >
          {kontak.telepon}
        </a>

        <div className="mt-8 grid gap-3 small md:grid-cols-3">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {kontak.sosial.map((s) => (
              <li key={s.nama}>
                <a className="link" href={s.href} rel="noopener noreferrer" target="_blank">
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
          <p className="md:text-center">
            Foto suasana: Wikimedia Commons ·{" "}
            <Link className="link" href="/kredit">
              Kredit foto
            </Link>
          </p>
          <p className="md:text-right">Bandung, 2026</p>
        </div>
      </div>
    </footer>
  );
}
