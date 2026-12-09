import type { Metadata } from "next";
import { Masthead } from "@/components/masthead";
import { ContactForm } from "@/components/contact-form";
import { kontak } from "@/lib/api";
import { foto } from "@/lib/images";
import { IconChat, IconPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Alamat, telepon dan WhatsApp sekretariat Pimpinan Pusat Persistri di Bandung.",
};

export default function KontakPage() {
  return (
    <>
      <Masthead
        judul="Kontak"
        pengantar={<p>Sekretariat Pimpinan Pusat di Astanaanyar, Bandung, beberapa menit berjalan dari Alun-alun.</p>}
        gambar={[
          { ...foto.masjidRaya, pos: "50% 55%" },
          { ...foto.braga, pos: "50% 60%" },
          { ...foto.gedungSate, pos: "50% 45%" },
          { ...foto.homann, pos: "50% 50%" },
        ]}
        catatan={<p>{kontak.jam}</p>}
      />

      <section aria-labelledby="h-alamat" className="wrap grid12 gap-y-12 py-[var(--section)]">
        <div className="rv side space-y-8">
          <h2 id="h-alamat" className="head">
            Sekretariat
          </h2>
          <address className="not-italic">
            <p className="text-body leading-snug">{kontak.alamat}</p>
            <p className="rv mt-6">
              Telepon{" "}
              <a className="link font-semibold" href={kontak.teleponHref}>
                {kontak.telepon}
              </a>
            </p>
            <p>
              WhatsApp{" "}
              <a className="link font-semibold" href={kontak.whatsappHref}>
                {kontak.whatsapp}
              </a>
            </p>
            <p>
              Email{" "}
              <a className="link font-semibold" href={`mailto:${kontak.email}`}>
                {kontak.email}
              </a>
            </p>
          </address>
          <ul className="rv flex gap-5">
            {kontak.sosial.map((s) => (
              <li key={s.nama}>
                <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
          <a className="btn" href={kontak.whatsappHref}>
            <IconChat className="size-5" /> Chat WhatsApp
          </a>
          <a
            className="btn btn-ghost"
            href="https://www.google.com/maps/search/?api=1&query=Jl.+Kalipah+Apo+No.+145+Bandung"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconPin className="size-5" /> Buka di peta
          </a>
          </div>
        </div>
        <div className="rv on-axis" style={{ "--i": 1 } as React.CSSProperties}>
          <h2 className="head">Kirim pesan</h2>
          <p className="mb-6 mt-2 max-w-[48ch]">Pesan untuk cabang atau wilayah akan kami teruskan ke pimpinan yang bersangkutan.</p>
          <ContactForm email={kontak.email} />
        </div>
      </section>
    </>
  );
}
